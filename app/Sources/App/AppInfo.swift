import Foundation

enum AppInfo {
    static var version: String {
        Bundle.main.object(forInfoDictionaryKey: "CFBundleShortVersionString") as? String ?? "1.0"
    }

    /// The project website, in the language the app is shown in: Japanese at the root, English under /en/.
    static func siteURL(for language: AppLanguage) -> URL {
        switch language {
        case .japanese: URL(string: "https://wavi.hrkmtsmt.dev/")!
        case .english: URL(string: "https://wavi.hrkmtsmt.dev/en/")!
        }
    }
}
