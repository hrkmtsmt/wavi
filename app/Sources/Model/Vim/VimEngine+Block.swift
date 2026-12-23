import Foundation

/// Typing that I, A or c in a block started on its first line, waiting for Escape to copy it to the other lines.
nonisolated struct BlockInsert: Equatable {
    /// Where typing began on the first line.
    var start: Int
    /// The block's other lines, by 0-based line number.
    var lines: [Int]
    /// The column the typing goes in on the other lines, or nil for the end of each line (A after `$`).
    var column: Int?
    /// A pads lines too short to reach the column with spaces; I and c leave them alone.
    var padsShortLines: Bool
}

/// Ctrl-V: a block of the same columns on every line from the anchor's to the cursor's. Columns count characters, so a full-width character is one column, like any other.
nonisolated extension VimEngine {
    /// The block's lines (0-based) and columns.
    private func blockShape(_ text: VimText) -> (lines: ClosedRange<Int>, columns: Range<Int>) {
        let anchorLine = text.lineNumber(at: visualAnchor)
        let cursorLine = text.lineNumber(at: visualCursor)
        let anchorColumn = text.column(of: visualAnchor)
        let cursorColumn = text.column(of: visualCursor)
        let first = min(anchorColumn, cursorColumn)
        let end = blockToLineEnd ? Int.max : max(anchorColumn, cursorColumn) + 1
        return (min(anchorLine, cursorLine)...max(anchorLine, cursorLine), first..<end)
    }

    /// The start of each of `lines`, walking down from the first so a tall block reads the text once.
    private func lineStarts(_ lines: ClosedRange<Int>, in text: VimText) -> [Int] {
        var starts: [Int] = []
        var position = text.lineStart(number: lines.lowerBound)
        for _ in lines {
            starts.append(position)
            position = NSMaxRange(text.line(at: position))
        }
        return starts
    }

    /// One range per line of the block, empty where a line ends before the block starts.
    func blockRanges(_ text: VimText) -> [NSRange] {
        let shape = blockShape(text)
        return lineStarts(shape.lines, in: text).map { text.range(columns: shape.columns, onLineAt: $0) }
    }

    mutating func blockOperator(_ key: String, text: VimText) -> VimOutcome {
        let shape = blockShape(text)
        let ranges = blockRanges(text)
        guard let top = ranges.first else { return VimOutcome() }
        let yanked = ranges.map { text.string.substring(with: $0) }.joined(separator: "\n")
        // Edits go from the bottom line up, so each range still points at the same text when its turn comes.
        let deletions = ranges.reversed().filter { $0.length > 0 }.map { VimEdit(range: $0, replacement: "") }
        let otherLines = Array(shape.lines.dropFirst())
        switch key {
        case "y":
            mode = .normal
            return VimOutcome(selection: NSRange(location: text.clampedToLine(top.location), length: 0), yanked: yanked)
        case "d", "x":
            mode = .normal
            var after = text.string as String
            for edit in deletions { after = (after as NSString).replacingCharacters(in: edit.range, with: "") }
            return VimOutcome(
                edits: deletions, selection: NSRange(location: VimText(after).clampedToLine(top.location), length: 0), yanked: yanked)
        case "c":
            mode = .insert
            blockInsert = BlockInsert(start: top.location, lines: otherLines, column: shape.columns.lowerBound, padsShortLines: false)
            return VimOutcome(edits: deletions, selection: NSRange(location: top.location, length: 0), yanked: yanked)
        case "I":
            mode = .insert
            blockInsert = BlockInsert(start: top.location, lines: otherLines, column: shape.columns.lowerBound, padsShortLines: false)
            return .cursor(top.location)
        case "A":
            return blockAppend(shape: shape, otherLines: otherLines, text: text)
        case "~":
            mode = .normal
            let edits = ranges.reversed().filter { $0.length > 0 }.map {
                VimEdit(range: $0, replacement: Self.toggleCase(text.string.substring(with: $0)))
            }
            return VimOutcome(edits: edits, selection: NSRange(location: top.location, length: 0))
        case ">", "<":
            let starts = lineStarts(shape.lines, in: text)
            let lines = NSRange(location: starts[0], length: NSMaxRange(text.line(at: starts[starts.count - 1])) - starts[0])
            mode = .normal
            return apply(key, to: lines, linewise: true, text: text, cursor: starts[0])
        case "o":
            swap(&visualAnchor, &visualCursor)
            desiredColumn = nil
            return visualOutcome(text)
        default:
            return visualOutcome(text)
        }
    }

    /// A: typing goes after the block, or at the end of each line after `$`. A first line too short to reach the block is padded with spaces.
    private mutating func blockAppend(shape: (lines: ClosedRange<Int>, columns: Range<Int>), otherLines: [Int], text: VimText) -> VimOutcome
    {
        mode = .insert
        let firstStart = text.lineStart(number: shape.lines.lowerBound)
        guard !blockToLineEnd else {
            let end = NSMaxRange(text.lineContent(at: firstStart))
            blockInsert = BlockInsert(start: end, lines: otherLines, column: nil, padsShortLines: false)
            return .cursor(end)
        }
        let column = shape.columns.upperBound
        let (offset, shortBy) = text.offset(column: column, onLineAt: firstStart)
        let start = offset + shortBy
        blockInsert = BlockInsert(start: start, lines: otherLines, column: column, padsShortLines: true)
        guard shortBy > 0 else { return .cursor(offset) }
        return VimOutcome(
            edits: [VimEdit(range: NSRange(location: offset, length: 0), replacement: String(repeating: " ", count: shortBy))],
            selection: NSRange(location: start, length: 0))
    }

    /// Escape after I, A or c in a block: what was typed on the first line goes in the same column on the other lines. Nothing is copied if the typing left the line (a line break, or the cursor moved away), as in Vim.
    func finishBlockInsert(_ block: BlockInsert, text: VimText, cursor: Int) -> VimOutcome? {
        let firstLine = text.lineContent(at: block.start)
        guard cursor > block.start, cursor <= NSMaxRange(firstLine), !block.lines.isEmpty else { return nil }
        let typed = text.string.substring(with: NSRange(location: block.start, length: cursor - block.start))
        var edits: [VimEdit] = []
        for line in block.lines.reversed() {
            let lineStart = text.lineStart(number: line)
            guard let column = block.column else {
                edits.append(VimEdit(range: NSRange(location: NSMaxRange(text.lineContent(at: lineStart)), length: 0), replacement: typed))
                continue
            }
            let (offset, shortBy) = text.offset(column: column, onLineAt: lineStart)
            if shortBy > 0, !block.padsShortLines { continue }
            edits.append(VimEdit(range: NSRange(location: offset, length: 0), replacement: String(repeating: " ", count: shortBy) + typed))
        }
        return VimOutcome(edits: edits, selection: NSRange(location: block.start, length: 0))
    }
}
