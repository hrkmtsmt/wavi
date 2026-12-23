import AppKit
import Observation
import Sparkle

/// Keeps the app up to date from GitHub releases with Sparkle: it checks once a day, downloads in the background and installs when the app quits.
@Observable
final class Updater {
    static let checkAction = #selector(SPUStandardUpdaterController.checkForUpdates(_:))

    @ObservationIgnored private let controller: SPUStandardUpdaterController

    /// Sparkle keeps the choice in UserDefaults. Turned off, Wavi only goes online when asked to check from the menu.
    var updatesAutomatically: Bool {
        didSet {
            controller.updater.automaticallyChecksForUpdates = updatesAutomatically
            // Sparkle ignores this while checks are off, and nothing is downloaded without them. Its own dialog can turn it off, so turning updates on restores it.
            if updatesAutomatically { controller.updater.automaticallyDownloadsUpdates = true }
        }
    }

    /// Nil in builds without a public key, which are all but the releases.
    init?(publicKey: String? = Bundle.main.object(forInfoDictionaryKey: "SUPublicEDKey") as? String) {
        guard let publicKey, !publicKey.isEmpty else { return nil }
        controller = SPUStandardUpdaterController(startingUpdater: false, updaterDelegate: nil, userDriverDelegate: nil)
        updatesAutomatically = controller.updater.automaticallyChecksForUpdates
    }

    /// Validates the menu item too, so it is dimmed while a check is running.
    var menuTarget: AnyObject { controller }

    func start() {
        controller.startUpdater()
    }
}
