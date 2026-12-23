import Foundation

/// What the window does for a line typed after `:`.
nonisolated enum VimCommand: Equatable {
    /// :w
    case write
    /// :q, or :q! to close without asking about changes.
    case quit(force: Bool)
    /// :wq and :x
    case writeQuit

    init?(_ line: String) {
        switch line.trimmingCharacters(in: .whitespaces) {
        case "w", "w!", "write", "write!": self = .write
        case "q", "quit": self = .quit(force: false)
        case "q!", "quit!": self = .quit(force: true)
        case "wq", "wq!", "x", "x!", "xit", "exit": self = .writeQuit
        default: return nil
        }
    }
}

/// `:` and the line typed after it.
nonisolated extension VimEngine {
    /// Typing after `:`. Return runs the line, Escape drops it, and Delete on an empty line leaves it.
    mutating func commandLine(_ key: VimKey, line: String) -> VimOutcome {
        if key == .escape {
            mode = .normal
            return VimOutcome()
        }
        guard !key.control else { return VimOutcome() }
        switch key.text {
        case "\r", "\n":
            mode = .normal
            return VimOutcome(command: VimCommand(line))
        case "\u{7f}":
            mode = line.isEmpty ? .normal : .command(String(line.dropLast()))
            return VimOutcome()
        default:
            mode = .command(line + key.text)
            return VimOutcome()
        }
    }
}
