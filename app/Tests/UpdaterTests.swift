import Testing

@testable import Wavi

struct UpdaterTests {
    /// A local build or a fork must not replace itself with Wavi's release.
    @Test(arguments: [nil, ""])
    func hasNoUpdaterWithoutAKey(key: String?) {
        #expect(Updater(publicKey: key) == nil)
    }

    @Test func thisBuildHasNoKey() {
        #expect(Updater() == nil)
    }
}
