// swift-tools-version:5.10
import PackageDescription

let package = Package(
    name: "MultiClaude",
    platforms: [.macOS(.v14)],
    targets: [
        // Shared code: process inspection, Info.plist keys, paths.
        .target(name: "MultiClaudeCore", path: "Sources/MultiClaudeCore"),
        // Tiny launcher copied into every generated instance app.
        .executableTarget(name: "mc-launcher", dependencies: ["MultiClaudeCore"], path: "Sources/Launcher"),
        // The manager app (SwiftUI) and its command line.
        .executableTarget(name: "MultiClaude", dependencies: ["MultiClaudeCore"], path: "Sources/MultiClaude"),
        .testTarget(name: "MultiClaudeTests", dependencies: ["MultiClaude", "MultiClaudeCore"], path: "Tests/MultiClaudeTests"),
    ]
)
