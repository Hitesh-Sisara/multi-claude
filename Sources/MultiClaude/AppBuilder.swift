import AppKit
import CoreServices
import CryptoKit
import Foundation
import MultiClaudeCore

enum BuildError: LocalizedError {
    case launcherMissing, appMissing(InstanceApp), iconFailed
    case nameTaken(String)

    var errorDescription: String? {
        switch self {
        case .launcherMissing: return "The launcher is missing from Multi Claude.app. Rebuild Multi Claude with scripts/build.sh."
        case .appMissing(let app):
            return app == .claude
                ? "Claude.app was not found. Install Claude Desktop from claude.ai/download first."
                : "ChatGPT.app was not found. Install ChatGPT Desktop first."
        case .iconFailed: return "Could not read the app's icon."
        case .nameTaken(let path): return "Something else already exists at \(path). Pick a different name."
        }
    }
}

/// Generates the small per-instance app bundle:
///
///     ~/Applications/<Name>.app
///       Contents/Info.plist          own name + bundle id + icon; MCDataDir/MCTargetApp keys
///       Contents/MacOS/launcher      mc-launcher (starts a private clone with --user-data-dir)
///       Contents/Resources/AppIcon.icns
///
/// The installed app itself is never touched. While an instance runs, its clone lives in
/// ~/Library/Application Support/MultiClaude/Runtime.noindex/<instance id>/ (see the launcher).
enum AppBuilder {
    static var embeddedLauncherURL: URL? {
        Bundle.main.url(forResource: "mc-launcher", withExtension: nil)
    }

    /// Finds an installed app by bundle id, falling back to its standard /Applications path.
    static func appURL(_ app: InstanceApp) -> URL? {
        if let found = NSWorkspace.shared.urlForApplication(withBundleIdentifier: app.bundleIdentifier) {
            return found
        }
        let standard = URL(fileURLWithPath: app.defaultAppPath)
        return FileManager.default.fileExists(atPath: standard.path) ? standard : nil
    }

    static var claudeAppURL: URL? { appURL(.claude) }

    static var embeddedLauncherHash: String? {
        guard let url = embeddedLauncherURL, let data = try? Data(contentsOf: url) else { return nil }
        return SHA256.hash(data: data).map { String(format: "%02x", $0) }.joined()
    }

    /// True when `appURL` is an instance app made by Multi Claude (optionally: for this instance id).
    static func isInstanceApp(_ appURL: URL, id: UUID? = nil) -> Bool {
        let plistURL = appURL.appendingPathComponent("Contents/Info.plist")
        guard let info = NSDictionary(contentsOf: plistURL),
              let stored = (info[MC.infoKeyInstanceID] ?? info[MC.legacyInfoKeyInstanceID]) as? String else {
            return false
        }
        return id.map { $0.uuidString == stored } ?? true
    }

    /// Whether the app exists and was built with the launcher currently shipped inside Multi Claude.
    static func isUpToDate(_ instance: Instance) -> Bool {
        let plistURL = instance.appURL.appendingPathComponent("Contents/Info.plist")
        guard let info = NSDictionary(contentsOf: plistURL) else { return false }
        return (info["MCLauncherHash"] as? String) == embeddedLauncherHash
            && (info[MC.infoKeyDataDir] as? String) == instance.dataDir
            && (info[MC.infoKeyApp] as? String) == instance.app.rawValue
            && (info[MC.infoKeyCodexHome] as? String) == instance.codexHomeDir?.path
            && FileManager.default.isExecutableFile(atPath: instance.appURL.appendingPathComponent("Contents/MacOS/launcher").path)
    }

    static func build(_ instance: Instance, baseIcon: CGImage) throws {
        guard let launcher = embeddedLauncherURL else { throw BuildError.launcherMissing }
        guard let installed = appURL(instance.app) else { throw BuildError.appMissing(instance.app) }
        let fm = FileManager.default
        let app = instance.appURL
        if fm.fileExists(atPath: app.path), !isInstanceApp(app, id: instance.id) {
            throw BuildError.nameTaken(app.path)
        }

        let contents = app.appendingPathComponent("Contents", isDirectory: true)
        let macOS = contents.appendingPathComponent("MacOS", isDirectory: true)
        let resources = contents.appendingPathComponent("Resources", isDirectory: true)
        try fm.createDirectory(at: macOS, withIntermediateDirectories: true)
        try fm.createDirectory(at: resources, withIntermediateDirectories: true)

        let launcherDest = macOS.appendingPathComponent("launcher")
        if fm.fileExists(atPath: launcherDest.path) { try fm.removeItem(at: launcherDest) }
        try fm.copyItem(at: launcher, to: launcherDest)

        let icon = IconRenderer.render(base: baseIcon, color: instance.color, number: instance.number,
                                       style: instance.style, label: instance.label, api: instance.usesAPI)
        try IconRenderer.writeICNS(icon, to: resources.appendingPathComponent("AppIcon.icns"))

        var plist: [String: Any] = [
            "CFBundleExecutable": "launcher",
            "CFBundleIdentifier": instance.bundleIdentifier,
            "CFBundleName": instance.name,
            "CFBundleDisplayName": instance.name,
            "CFBundleIconFile": "AppIcon",
            "CFBundlePackageType": "APPL",
            "CFBundleInfoDictionaryVersion": "6.0",
            "CFBundleShortVersionString": "1.0",
            "CFBundleVersion": "1",
            "LSMinimumSystemVersion": "13.0",
            "LSApplicationCategoryType": "public.app-category.productivity",
            "NSHighResolutionCapable": true,
            "NSAppleEventsUsageDescription": "Brings this \(instance.app.displayName) instance's window to the front when you open it again.",
            MC.infoKeyInstanceID: instance.id.uuidString,
            MC.infoKeyApp: instance.app.rawValue,
            MC.infoKeyDataDir: instance.dataDir,
            MC.infoKeyTargetApp: installed.path,
            MC.infoKeyCodexHome: instance.codexHomeDir?.path ?? "",
            "MCLauncherHash": embeddedLauncherHash ?? "",
            "MCInstanceNumber": instance.number,
        ]
        // The app sets a few environment variables through its own Info.plist; LaunchServices applies
        // them to whatever app it launches, which is now our bundle, so carry them over.
        if let appInfo = NSDictionary(contentsOf: installed.appendingPathComponent("Contents/Info.plist")),
           let env = appInfo["LSEnvironment"] {
            plist["LSEnvironment"] = env
        }
        plist = plist.compactMapValues { $0 }
        let data = try PropertyListSerialization.data(fromPropertyList: plist, format: .xml, options: 0)
        try data.write(to: contents.appendingPathComponent("Info.plist"), options: .atomic)
        try Data("APPL????".utf8).write(to: contents.appendingPathComponent("PkgInfo"))

        // Bundles we generate locally are not downloads; make sure no quarantine flag rides along.
        run("/usr/bin/xattr", ["-dr", "com.apple.quarantine", app.path])
        // Ad-hoc sign the bundle so its Info.plist and icon are sealed together with the launcher.
        run("/usr/bin/codesign", ["--force", "--sign", "-", app.path])

        // Tell LaunchServices / Finder / Dock the bundle (and its icon) changed.
        try? fm.setAttributes([.modificationDate: Date()], ofItemAtPath: app.path)
        LSRegisterURL(app as CFURL, true)
        NSWorkspace.shared.noteFileSystemChanged(app.path)
    }

    @discardableResult
    static func run(_ tool: String, _ arguments: [String]) -> Int32 {
        let proc = Process()
        proc.executableURL = URL(fileURLWithPath: tool)
        proc.arguments = arguments
        proc.standardOutput = FileHandle.nullDevice
        proc.standardError = FileHandle.nullDevice
        do { try proc.run() } catch { return -1 }
        proc.waitUntilExit()
        return proc.terminationStatus
    }
}
