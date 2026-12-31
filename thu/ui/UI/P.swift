import XCTest
// dò từng bước trong app Phím tắt: mỗi bước ghi một ảnh và cây giao diện
final class P: XCTestCase {
  let pt = XCUIApplication(bundleIdentifier: "com.apple.shortcuts"), nen = XCUIApplication(bundleIdentifier: "com.apple.springboard"), sf = XCUIApplication(bundleIdentifier: "com.apple.mobilesafari")
  var so = 0
  lazy var thu: URL = { let u = URL(fileURLWithPath: (ProcessInfo.processInfo.environment["SIMULATOR_HOST_HOME"] ?? "/tmp") + "/ra-ui"); try? FileManager.default.createDirectory(at: u, withIntermediateDirectories: true); return u }()
  func ghi(_ ten: String, _ a: XCUIApplication? = nil) {
    so += 1; let n = String(format: "%02d-", so) + ten
    try? XCUIScreen.main.screenshot().pngRepresentation.write(to: thu.appendingPathComponent(n + ".png"))
    try? (a ?? pt).debugDescription.write(to: thu.appendingPathComponent(n + ".txt"), atomically: true, encoding: .utf8); print("BUOC", n)
  }
  // bấm nút đầu tiên có một trong các tên
  @discardableResult func bam(_ a: XCUIApplication, _ ten: [String], cho: TimeInterval = 6) -> Bool {
    let het = Date().addingTimeInterval(cho)
    while Date() < het { for t in ten { for q in [a.buttons, a.cells, a.staticTexts, a.otherElements, a.images] { let e = q.matching(NSPredicate(format: "label ==[c] %@ OR identifier ==[c] %@", t, t)).firstMatch; if e.exists && e.isHittable { e.tap(); print("BAM", t); return true } } }; usleep(300_000) }
    print("KHONG THAY", ten); return false
  }
  func testTao() {
    continueAfterFailure = true
    pt.launch(); sleep(4); ghi("mo")
    bam(pt, ["Continue", "Get Started"], cho: 4); sleep(1); bam(pt, ["Not Now"], cho: 2); ghi("thu-vien")
    if !bam(pt, ["Create Shortcut", "Create", "New Shortcut", "Add", "plus"]) { pt.navigationBars.buttons.element(boundBy: max(0, pt.navigationBars.buttons.count - 1)).tap() }
    sleep(3); ghi("soan")
    let o = pt.searchFields.firstMatch; if o.waitForExistence(timeout: 5) { o.tap(); sleep(1); o.typeText("Log Workout"); sleep(3) } else { bam(pt, ["Search Actions", "Add Action"]); sleep(2); pt.searchFields.firstMatch.tap(); pt.searchFields.firstMatch.typeText("Log Workout"); sleep(3) }
    ghi("tim"); bam(pt, ["Log Workout"]); sleep(3); ghi("co-lenh")
    bam(pt, ["Show More", "Expand", "More Options", "chevron.right", "Show Details"], cho: 3); sleep(1); ghi("mo-rong")
  }
}
