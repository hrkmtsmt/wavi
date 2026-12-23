import Foundation

/// v, V and Ctrl-V: a selection from where visual mode started (the anchor) to the cursor, which the motions move. The block of Ctrl-V is in VimEngine+Block.swift.
nonisolated extension VimEngine {
    mutating func startVisual(_ visualMode: VimMode, at cursor: Int, text: VimText) -> VimOutcome {
        mode = visualMode
        visualAnchor = cursor
        visualCursor = cursor
        blockToLineEnd = false
        desiredColumn = nil
        return visualOutcome(text)
    }

    func visualSelection(_ text: VimText) -> NSRange {
        let start = min(visualAnchor, visualCursor)
        let end = max(visualAnchor, visualCursor)
        if mode == .visualLine {
            let from = text.line(at: start).location
            return NSRange(location: from, length: NSMaxRange(text.line(at: end)) - from)
        }
        return NSRange(location: start, length: max(min(text.next(end), text.length) - start, 0))
    }

    /// The selection to show: one range, or one per line for a block.
    func visualOutcome(_ text: VimText) -> VimOutcome {
        mode == .visualBlock ? VimOutcome(blockSelection: blockRanges(text)) : VimOutcome(selection: visualSelection(text))
    }

    mutating func visual(_ key: VimKey, text: VimText) -> VimOutcome {
        let switchesTo: VimMode? =
            key.control
            ? (key.text == "v" || key.text == "q" ? .visualBlock : nil)
            : (key.text == "v" ? .visual : key.text == "V" ? .visualLine : nil)
        if key == .escape || switchesTo == mode {
            mode = .normal
            clearPending()
            return .cursor(text.clampedToLine(visualCursor))
        }
        if let switchesTo {
            mode = switchesTo
            return visualOutcome(text)
        }
        if pendingPrefix == nil, takeDigit(key) { return VimOutcome() }
        if pendingPrefix == "g" || key.text == "g" {
            return visualG(key, text: text)
        }
        if let prefix = pendingPrefix {
            return visualPrefix(prefix, key: key, text: text)
        }
        if ["f", "t", "F", "T", "i", "a"].contains(key.text), !key.control {
            pendingPrefix = key.text
            return VimOutcome()
        }
        let pageMotion: Motion? = key.control ? (key.text == "d" ? .down(halfPage) : key.text == "u" ? .up(halfPage) : nil) : nil
        let motion =
            key.control
            ? pageMotion : Motion(key: key.text, count: count) ?? repeatedCharacterSearch(key.text, text: text, cursor: visualCursor)
        if let motion {
            count = nil
            moveVisualCursor(motion, text: text)
            return visualOutcome(text)
        }
        count = nil
        if mode == .visualBlock { return blockOperator(key.text, text: text) }
        return visualOperator(key.text, text: text)
    }

    /// j and k keep the column they started from, so a short line on the way doesn't pull the selection in. After `$` a block reaches the end of every line.
    private mutating func moveVisualCursor(_ motion: Motion, text: VimText) {
        if case .lineEnd = motion {
            desiredColumn = Int.max
            blockToLineEnd = true
        } else if !motion.keepsColumn {
            desiredColumn = nil
            blockToLineEnd = false
        } else if desiredColumn == nil {
            desiredColumn = text.column(of: visualCursor)
        }
        visualCursor = text.clampedToLine(motion.target(from: visualCursor, in: text, desiredColumn: desiredColumn))
    }

    /// f / t / F / T move the selection's end to a character; i / a select a text object.
    private mutating func visualPrefix(_ prefix: String, key: VimKey, text: VimText) -> VimOutcome {
        pendingPrefix = nil
        defer { count = nil }
        if let search = CharacterSearch(prefix: prefix, character: key.text), key != .escape {
            lastCharacterSearch = search
            visualCursor = Motion.findCharacter(search, count ?? 1).target(from: visualCursor, in: text, desiredColumn: nil)
            desiredColumn = nil
            blockToLineEnd = false
        } else if prefix == "i" || prefix == "a", let range = text.textObject(key.text, inner: prefix == "i", at: visualCursor),
            range.length > 0
        {
            visualAnchor = range.location
            visualCursor = text.previous(NSMaxRange(range))
            mode = .visual
        }
        return visualOutcome(text)
    }

    private mutating func visualG(_ key: VimKey, text: VimText) -> VimOutcome {
        guard pendingPrefix == "g" else {
            pendingPrefix = "g"
            return VimOutcome()
        }
        pendingPrefix = nil
        if key.text == "g" {
            visualCursor = Motion.lineNumber(count.map { $0 - 1 } ?? 0).target(from: visualCursor, in: text, desiredColumn: nil)
        }
        count = nil
        return visualOutcome(text)
    }

    private mutating func visualOperator(_ key: String, text: VimText) -> VimOutcome {
        let selection = visualSelection(text)
        switch key {
        case "d", "x", "c", "y", ">", "<":
            let linewise = mode == .visualLine
            mode = .normal
            guard selection.length > 0 else { return VimOutcome() }
            return apply(key == "x" ? "d" : key, to: selection, linewise: linewise, text: text, cursor: selection.location)
        case "~":
            mode = .normal
            let toggled = Self.toggleCase(text.string.substring(with: selection))
            return VimOutcome(
                edits: [VimEdit(range: selection, replacement: toggled)], selection: NSRange(location: selection.location, length: 0))
        case "o":
            swap(&visualAnchor, &visualCursor)
            desiredColumn = nil
            return visualOutcome(text)
        default:
            return VimOutcome(selection: selection)
        }
    }
}
