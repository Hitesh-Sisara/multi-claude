import AppKit
import Foundation
import MultiClaudeCore
import SwiftUI

/// One extra Claude: its own app bundle in ~/Applications, its own data folder, its own icon.
struct Instance: Codable, Identifiable, Hashable {
    var id: UUID
    var name: String
    var number: Int
    var colorName: String
    var style: IconStyle
    var label: String
    var dataDir: String
    var createdAt: Date
    /// Excluded from "Sleep idle instances".
    var neverSleep: Bool?
    /// Claude unless this instance was made for ChatGPT.
    var app: InstanceApp

    init(id: UUID, name: String, number: Int, colorName: String, style: IconStyle, label: String,
         dataDir: String, createdAt: Date, neverSleep: Bool? = nil, app: InstanceApp = .claude) {
        self.id = id
        self.name = name
        self.number = number
        self.colorName = colorName
        self.style = style
        self.label = label
        self.dataDir = dataDir
        self.createdAt = createdAt
        self.neverSleep = neverSleep
        self.app = app
    }

    var appURL: URL { MC.userApplicationsDir.appendingPathComponent("\(Self.fileSafe(name)).app", isDirectory: true) }

    /// ChatGPT keeps Codex's sign-in, sessions and settings in CODEX_HOME, not its Electron data
    /// folder. Putting that inside the instance's data folder keeps both backed up and separate.
    var codexHomeDir: URL? {
        app.hasSeparateCodexHome ? URL(fileURLWithPath: dataDir, isDirectory: true).appendingPathComponent(".codex-home", isDirectory: true) : nil
    }

    /// An API instance (API key or gateway instead of a Claude account) keeps its data in a folder whose
    /// name ends in "-3p", the folder Claude itself uses for that mode (see APIConnection).
    var usesAPI: Bool { app == .claude && dataDir.hasSuffix(APIConfigFile.folderSuffix) }
    /// The folder used with a Claude account sign-in.
    var accountDataDir: String { usesAPI ? String(dataDir.dropLast(APIConfigFile.folderSuffix.count)) : dataDir }
    /// The folder used with an API key or a gateway.
    var apiDataDir: String { accountDataDir + APIConfigFile.folderSuffix }
    var color: NSColor { Palette.color(named: colorName) }
    var bundleIdentifier: String { "\(MC.instanceBundleIDPrefix)\(app.rawValue).\(id.uuidString.lowercased().prefix(8))" }

    /// A name pasted twice, with line breaks between, made an app path that the app can't start from.
    static func nameProblem(_ name: String) -> String? {
        let trimmed = name.trimmingCharacters(in: .whitespacesAndNewlines)
        if trimmed.isEmpty { return "Give this instance a name." }
        if trimmed.caseInsensitiveCompare("Claude") == .orderedSame { return "“Claude” is the main app's name. Try “Claude Work”." }
        if trimmed.caseInsensitiveCompare("ChatGPT") == .orderedSame { return "“ChatGPT” is the main app's name. Try “ChatGPT Work”." }
        if trimmed.count > 60 { return "Use a name of up to 60 characters." }
        if trimmed.unicodeScalars.contains(where: breaksLine) { return "Put the name on one line, without line breaks or tabs." }
        return nil
    }

    /// Line breaks, tabs and other control characters. An app can't start from an app path with a line
    /// break in it. (`CharacterSet.controlCharacters` also has the joiners inside emoji, which are fine.)
    private static func breaksLine(_ scalar: Unicode.Scalar) -> Bool {
        switch scalar.properties.generalCategory {
        case .control, .lineSeparator, .paragraphSeparator: return true
        default: return false
        }
    }

    static func fileSafe(_ name: String) -> String {
        let oneLine = name.unicodeScalars.split(whereSeparator: breaksLine).map { String($0) }.joined(separator: " ")
        let cleaned = oneLine.replacingOccurrences(of: "/", with: "-").replacingOccurrences(of: ":", with: "-")
            .trimmingCharacters(in: .whitespacesAndNewlines)
        return cleaned.isEmpty ? "Claude Instance" : cleaned
    }
}

extension Instance {
    private enum CodingKeys: String, CodingKey {
        case id, name, number, colorName, style, label, dataDir, createdAt, neverSleep, app
    }

    /// Older instances.json files have no `app`; they are all Claude instances.
    init(from decoder: Decoder) throws {
        let c = try decoder.container(keyedBy: CodingKeys.self)
        id = try c.decode(UUID.self, forKey: .id)
        name = try c.decode(String.self, forKey: .name)
        number = try c.decode(Int.self, forKey: .number)
        colorName = try c.decode(String.self, forKey: .colorName)
        style = try c.decode(IconStyle.self, forKey: .style)
        label = try c.decode(String.self, forKey: .label)
        dataDir = try c.decode(String.self, forKey: .dataDir)
        createdAt = try c.decode(Date.self, forKey: .createdAt)
        neverSleep = try c.decodeIfPresent(Bool.self, forKey: .neverSleep)
        app = try c.decodeIfPresent(InstanceApp.self, forKey: .app) ?? .claude
    }
}

/// Something Multi Claude can back up, restore, update or watch: the main app or one instance.
struct AppTarget: Identifiable, Hashable {
    static let mainID = "main"
    static let chatGPTMainID = "chatgpt-main"

    let id: String
    let name: String
    let number: Int
    let colorName: String?
    let dataDir: URL
    let instance: Instance?
    let app: InstanceApp

    var isMain: Bool { instance == nil }
    var isChatGPTMain: Bool { app == .chatgpt && isMain }
    /// Runs on an API key or a gateway instead of a Claude account.
    var usesAPI: Bool { app == .claude && (instance?.usesAPI ?? MC.mainClaudeUsesAPIKey) }

    static var main: AppTarget {
        AppTarget(id: mainID, name: "Claude (main)", number: 1, colorName: "Orange",
                  dataDir: MC.mainClaudeDataDir, instance: nil, app: .claude)
    }

    static var mainChatGPT: AppTarget {
        let base = FileManager.default.homeDirectoryForCurrentUser.appendingPathComponent(".codex", isDirectory: true)
        return AppTarget(id: chatGPTMainID, name: "ChatGPT (main)", number: 1, colorName: "Black",
                         dataDir: base, instance: nil, app: .chatgpt)
    }

    init(id: String, name: String, number: Int, colorName: String?, dataDir: URL, instance: Instance?,
         app: InstanceApp = .claude) {
        self.id = id
        self.name = name
        self.number = number
        self.colorName = colorName
        self.dataDir = dataDir
        self.instance = instance
        self.app = app
    }

    init(_ instance: Instance) {
        self.init(id: instance.id.uuidString, name: instance.name, number: instance.number,
                  colorName: instance.colorName,
                  dataDir: URL(fileURLWithPath: instance.dataDir, isDirectory: true), instance: instance,
                  app: instance.app)
    }

    /// The folder that holds this app's sign-in and sessions. For a ChatGPT instance that is the
    /// per-instance CODEX_HOME, not the Electron data folder.
    var backupDataDir: URL {
        if let instance, instance.app == .chatgpt, let codex = instance.codexHomeDir { return codex }
        return dataDir
    }

    /// Where a backup should be restored. The main Claude has two folders (a Claude account in "Claude",
    /// an API key or cloud provider in "Claude-3p"); a backup goes back to the kind it was taken from.
    func forRestore(of info: SnapshotInfo) -> AppTarget {
        guard app == .claude, isMain, let usesAPI = info.usesAPI else { return self }
        let folder = dataDir.deletingLastPathComponent().appendingPathComponent(usesAPI ? "Claude-3p" : "Claude", isDirectory: true)
        return AppTarget(id: id, name: name, number: number, colorName: colorName, dataDir: folder,
                         instance: nil, app: app)
    }

    /// The running main process for this target, if any.
    func runningPID() -> pid_t? {
        guard let executable = AppBuilder.appURL(app).flatMap({ Bundle(url: $0)?.executableURL?.path }) else { return nil }
        return runningPID(executable: executable)
    }

    func runningPID(executable: String) -> pid_t? {
        let dir = isMain ? nil : MC.normalize(dataDir.path)
        return ProcessInspector.appProcesses(executablePath: executable)
            .first { $0.dataDir == dir && !(isMain && $0.runsFromClone) }?.pid
    }

    /// Kept for the Claude update coordinator, which passes Claude's executable explicitly.
    func runningPID(claudeExecutable: String) -> pid_t? {
        guard app == .claude else { return runningPID() }
        return runningPID(executable: claudeExecutable)
    }
}

/// Kept so existing code and tests keep compiling while the UI moves to app-neutral names.
typealias ClaudeTarget = AppTarget

/// instances.json in ~/Library/Application Support/MultiClaude.
enum InstanceFile {
    static var url: URL { MC.supportDir.appendingPathComponent("instances.json") }

    struct Unreadable: LocalizedError {
        var reason: String
        var errorDescription: String? {
            "instances.json couldn't be read (\(reason)), so Multi Claude won't change it. Your instance apps and their data are untouched. Fix or restore the file, then reopen Multi Claude."
        }
    }

    /// Set when instances.json exists but can't be decoded (damaged, or written by a newer Multi Claude).
    /// While it's set, `save` refuses: saving would replace every instance with an empty list.
    nonisolated(unsafe) static var unreadable: Unreadable?

    static func load() -> [Instance] {
        guard let data = try? Data(contentsOf: url) else { unreadable = nil; return [] }
        let decoder = JSONDecoder()
        decoder.dateDecodingStrategy = .iso8601
        do {
            let instances = try decoder.decode([Instance].self, from: data)
            unreadable = nil
            return instances
        } catch {
            unreadable = Unreadable(reason: (error as? DecodingError).map { "\($0)".prefix(160).description } ?? error.localizedDescription)
            return []
        }
    }

    static func save(_ instances: [Instance]) throws {
        if let unreadable { throw unreadable }
        try FileManager.default.createDirectory(at: MC.supportDir, withIntermediateDirectories: true)
        let encoder = JSONEncoder()
        encoder.outputFormatting = [.prettyPrinted, .sortedKeys]
        encoder.dateEncodingStrategy = .iso8601
        try encoder.encode(instances).write(to: url, options: .atomic)
    }
}

enum Palette {
    /// Distinct, Dock-friendly colours. "Orange" is Claude's own terracotta.
    static let entries: [(name: String, hex: UInt32)] = [
        ("Blue", 0x1E7BF2),
        ("Green", 0x2FA35B),
        ("Purple", 0x8B4FD6),
        ("Pink", 0xE0409A),
        ("Teal", 0x0FA3A3),
        ("Red", 0xE0383E),
        ("Amber", 0xF2A516),
        ("Indigo", 0x4253D6),
        ("Brown", 0x9A6A4F),
        ("Graphite", 0x5E5E66),
        ("Black", 0x1F1F22),
        ("Orange", 0xDA7756),
    ]

    static var names: [String] { entries.map(\.name) }

    static func color(named name: String) -> NSColor {
        let hex = entries.first { $0.name == name }?.hex ?? 0x1E7BF2
        return NSColor(srgbRed: CGFloat((hex >> 16) & 0xFF) / 255, green: CGFloat((hex >> 8) & 0xFF) / 255,
                       blue: CGFloat(hex & 0xFF) / 255, alpha: 1)
    }

    static func swiftUIColor(named name: String) -> Color { Color(nsColor: color(named: name)) }
}
