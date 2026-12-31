import XCTest
final class P: XCTestCase {
  let sf = XCUIApplication(bundleIdentifier: "com.apple.mobilesafari"), nen = XCUIApplication(bundleIdentifier: "com.apple.springboard"), td = XCUIApplication(bundleIdentifier: "com.apple.Fitness")
  var so = 0
  lazy var thu: URL = { let u = URL(fileURLWithPath: (ProcessInfo.processInfo.environment["SIMULATOR_HOST_HOME"] ?? "/tmp") + "/ra-ui"); try? FileManager.default.createDirectory(at: u, withIntermediateDirectories: true); return u }()
  func ghi(_ ten: String, _ a: XCUIApplication) { so += 1; let n = String(format: "%02d-", so) + ten; try? XCUIScreen.main.screenshot().pngRepresentation.write(to: thu.appendingPathComponent(n + ".png")); try? a.debugDescription.write(to: thu.appendingPathComponent(n + ".txt"), atomically: true, encoding: .utf8); print("BUOC", n) }
  func co(_ e: XCUIElement) -> Bool { guard e.exists else { return false }; let f = e.frame; return f.height > 6 && f.width > 6 && f.midY > 30 && f.midY < 872 && f.midX > 0 && f.midX < 402 }
  func tim(_ a: XCUIApplication, _ ten: [String], chua: Bool = false, cho: TimeInterval = 6) -> XCUIElement? {
    let het = Date().addingTimeInterval(cho)
    repeat { for t in ten { for q in [a.buttons, a.cells, a.links, a.staticTexts, a.switches, a.otherElements, a.images] { let e = q.matching(chua ? NSPredicate(format: "label CONTAINS[c] %@", t) : NSPredicate(format: "label ==[c] %@ OR identifier ==[c] %@", t, t)).firstMatch; if co(e) { return e } } }; usleep(400_000) } while Date() < het
    print("KHONG THAY", ten); return nil
  }
  @discardableResult func bam(_ a: XCUIApplication, _ ten: [String], chua: Bool = false, cho: TimeInterval = 6) -> Bool { guard let e = tim(a, ten, chua: chua, cho: cho) else { return false }; print("BAM", e.label.prefix(60), e.frame); e.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.5)).tap(); return true }
  func trongTheDuc(_ ma: String) { sleep(6); for k in 0..<4 { ghi(ma + "-td\(k)", td); if bam(td, ["Add to Apple Watch", "Add to Watch"], chua: true, cho: 2) { sleep(8); ghi(ma + "-da-them", td); return }; if !bam(td, ["Continue", "Get Started", "Next", "OK", "Allow", "Not Now", "Skip"], cho: 2) { break }; sleep(3) } }
  func testA() {
    continueAfterFailure = true; sf.launch(); sleep(3); XCUIDevice.shared.system.open(URL(string: "http://localhost:8000/index.html")!); sleep(8); bam(sf, ["Continue", "Not Now", "Close"], cho: 2); ghi("trang", sf)
    bam(sf, ["Chia se"], cho: 8); sleep(6); ghi("chia-se", sf); let a = bam(sf, ["Fitness", "Open in Fitness"], chua: true, cho: 4); if a { trongTheDuc("cs") } else { bam(sf, ["Close", "header.closeButton"], cho: 2) }
    sf.activate(); sleep(3); bam(sf, ["Tai ve"], cho: 6); sleep(4); ghi("tai-ve", sf); bam(sf, ["Download"], cho: 4); sleep(5); ghi("da-tai", sf)
    bam(sf, ["Downloads", "Show Downloads", "downloads"], chua: true, cho: 3); sleep(3); ghi("ds-tai", sf); bam(sf, ["Ga-Den-Nguc"], chua: true, cho: 4); trongTheDuc("tv")
  }
}
