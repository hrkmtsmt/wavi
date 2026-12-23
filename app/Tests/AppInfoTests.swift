import Foundation
import Testing

@testable import Wavi

struct AppInfoTests {
    @Test func opensTheWebsiteInTheLanguageOfTheApp() {
        #expect(AppInfo.siteURL(for: .japanese).absoluteString == "https://wavi.hrkmtsmt.dev/")
        #expect(AppInfo.siteURL(for: .english).absoluteString == "https://wavi.hrkmtsmt.dev/en/")
    }
}
