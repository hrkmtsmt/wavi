import Foundation
import Testing

@testable import Wavi

struct VimCommandLineTests {
    @Test func runsWriteAndQuit() {
        #expect(after(":w<cr>", "|abc").commands == [.write])
        #expect(after(":q<cr>", "|abc").commands == [.quit(force: false)])
        #expect(after(":q!<cr>", "|abc").commands == [.quit(force: true)])
        #expect(after(":wq<cr>", "|abc").commands == [.writeQuit])
        #expect(after(":x<cr>", "|abc").commands == [.writeQuit])
        #expect(after(":w<cr>", "|abc").engine.mode == .normal)
    }

    @Test func showsWhatIsTyped() {
        let harness = after(":wq", "|abc")
        #expect(harness.engine.mode == .command("wq"))
        #expect(harness.engine.mode.label == ":wq")
        #expect(harness.commands.isEmpty)
    }

    @Test func editsTheLine() {
        #expect(after(":wx<bs>q<cr>", "|abc").commands == [.writeQuit])
        #expect(after(":<bs>", "|abc").engine.mode == .normal)
    }

    @Test func escapeDropsTheLine() {
        #expect(after(":w<esc>", "|abc").commands.isEmpty)
        #expect(after(":w<esc>", "|abc").engine.mode == .normal)
        #expect(after(":w<c-c>", "|abc").engine.mode == .normal)
        #expect(after(":foo<cr>", "|abc").commands.isEmpty)
    }

    @Test func leavesTheTextAndTheLastChange() {
        var harness = Harness("|abc")
        harness.type("x:w<cr>.")
        #expect(harness.text == "c")
    }
}

struct VimBlockTests {
    @Test func selectsTheSameColumnsOnEveryLine() {
        let harness = after("<c-v>jl", "|abc\nabc\nabc")
        #expect(harness.engine.mode == .visualBlock)
        #expect(harness.block == [NSRange(location: 0, length: 2), NSRange(location: 4, length: 2)])
        #expect(after("<c-q>jl", "|abc\nabc").block == after("<c-v>jl", "|abc\nabc").block)
    }

    @Test func keepsItsColumnPastAShortLine() {
        #expect(
            after("<c-v>jj", "a|bc\n\nabc").block == [
                NSRange(location: 1, length: 1), NSRange(location: 4, length: 0), NSRange(location: 6, length: 1),
            ])
    }

    @Test func deletesAndYanksTheBlock() {
        let deleted = after("<c-v>jjd", "a|bc\nabc\nabc")
        #expect(deleted.marked == "a|c\nac\nac")
        #expect(deleted.clipboard == "b\nb\nb")
        #expect(deleted.engine.mode == .normal)
        let yanked = after("<c-v>jly", "|abc\nabc")
        #expect(yanked.clipboard == "ab\nab")
        #expect(yanked.text == "abc\nabc")
    }

    @Test func insertsOnEveryLine() {
        #expect(after("<c-v>jjI// <esc>", "|abc\nabc\nabc").marked == "|// abc\n// abc\n// abc")
        // A line too short to reach the block is left alone.
        #expect(after("<c-v>jjIX<esc>", "a|bc\n\nabc").text == "aXbc\n\naXbc")
    }

    @Test func appendsOnEveryLine() {
        #expect(after("<c-v>jlAX<esc>", "|ab\nabcd").text == "abX\nabXcd")
        // A line too short to reach the block is padded with spaces.
        #expect(after("<c-v>jAX<esc>", "abc|d\nab").text == "abcdX\nab  X")
        // After $, at the end of every line.
        #expect(after("<c-v>j$AX<esc>", "|a\nabc").text == "aX\nabcX")
    }

    @Test func changesTheBlock() {
        let harness = after("<c-v>jlcX<esc>", "|abc\nabc")
        #expect(harness.text == "Xc\nXc")
        #expect(harness.clipboard == "ab\nab")
    }

    @Test func togglesCase() {
        #expect(after("<c-v>j~", "|ab\nab").text == "Ab\nAb")
    }

    @Test func leavesAndSwitches() {
        let left = after("<c-v>j<esc>", "|ab\nab")
        #expect(left.engine.mode == .normal)
        #expect(left.block == nil)
        #expect(after("<c-v>j<c-v>", "|ab\nab").engine.mode == .normal)
        #expect(after("vj<c-v>", "|ab\nab").engine.mode == .visualBlock)
        #expect(after("<c-v>jv", "|ab\nab").engine.mode == .visual)
    }

    @Test func typingAfterABlockIsNotRepeated() {
        var harness = Harness("|ab\nab")
        harness.type("<c-v>jIX<esc>")
        #expect(harness.text == "Xab\nXab")
        harness.type(".")
        #expect(harness.text == "Xab\nXab")
    }
}

struct VimControlCTests {
    @Test func leavesInsertModeLikeEscape() {
        let harness = after("iX<c-c>", "|a")
        #expect(harness.text == "Xa")
        #expect(harness.engine.mode == .normal)
    }
}
