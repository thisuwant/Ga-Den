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
  func cho(_ a: XCUIApplication, _ ten: String, _ giay: TimeInterval) -> XCUIElement? {
    let het = Date().addingTimeInterval(giay), pr = NSPredicate(format: "label CONTAINS[c] %@", ten)
    while Date() < het { for q in [a.cells, a.buttons, a.staticTexts, a.otherElements] { let e = q.matching(pr).firstMatch; if e.exists && e.isHittable { return e } }; usleep(500_000) }
    print("KHONG THAY", ten); return nil
  }
  func testTao() {
    continueAfterFailure = true
    pt.launch(); sleep(5); bam(pt, ["Continue", "Get Started"], cho: 3)
    if !bam(pt, ["Create Shortcut", "New Shortcut"], cho: 4) { pt.navigationBars.buttons.element(boundBy: max(0, pt.navigationBars.buttons.count - 1)).tap() }
    let o = pt.searchFields.firstMatch; _ = o.waitForExistence(timeout: 10); o.tap(); sleep(2); bam(pt, ["Continue"], cho: 4); if !pt.keyboards.firstMatch.exists { o.tap() }; o.typeText("Workout"); print("BUOC cho danh sach", Date())
    guard let l = cho(pt, "Log Workout", 330) else { ghi("khong-co-lenh"); return }
    print("BUOC co danh sach", Date()); ghi("tim"); l.tap(); sleep(3); ghi("co-lenh")
    if !bam(pt, ["Show More", "Expand", "Show Options"], cho: 4) { print("KHONG mo rong") }; sleep(2); ghi("mo-rong")
    if let e = cho(pt, "Duration", 4) { print("DO duration", e.debugDescription.prefix(300)); e.tap(); sleep(2); ghi("thoi-luong") }
    bam(pt, ["Shortcut Input"], cho: 4); sleep(2); ghi("dau-vao")
  }
}
