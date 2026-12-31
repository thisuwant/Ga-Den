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
  // tìm theo khung hình, không dùng isHittable vì đang trượt là lỗi
  func co(_ e: XCUIElement) -> Bool { guard e.exists else { return false }; let f = e.frame; return f.height > 6 && f.width > 6 && f.midY > 40 && f.midY < 870 && f.midX > 0 && f.midX < 402 }
  func cham(_ e: XCUIElement) { e.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.5)).tap() }
  func tim(_ a: XCUIApplication, _ ten: [String], chua: Bool = false, cho: TimeInterval = 6) -> XCUIElement? {
    let het = Date().addingTimeInterval(cho)
    repeat { for t in ten { for q in [a.buttons, a.cells, a.textFields, a.staticTexts, a.switches, a.otherElements, a.images] { let e = q.matching(chua ? NSPredicate(format: "label CONTAINS[c] %@", t) : NSPredicate(format: "label ==[c] %@ OR identifier ==[c] %@", t, t)).firstMatch; if co(e) { return e } } }; usleep(400_000) } while Date() < het
    print("KHONG THAY", ten); return nil
  }
  @discardableResult func bam(_ a: XCUIApplication, _ ten: [String], chua: Bool = false, cho: TimeInterval = 6) -> Bool { guard let e = tim(a, ten, chua: chua, cho: cho) else { return false }; print("BAM", e.label.prefix(60), e.frame); cham(e); return true }
  func testTao() {
    continueAfterFailure = true
    pt.launch(); sleep(5); bam(pt, ["Continue", "Get Started"], cho: 3); bam(pt, ["Create Shortcut", "New Shortcut"], cho: 6)
    let o = pt.searchFields.firstMatch; _ = o.waitForExistence(timeout: 10); sleep(2); cham(o); sleep(2); bam(pt, ["Continue"], cho: 4); if !pt.keyboards.firstMatch.exists { cham(o); sleep(1) }; var thay = false
    for chu in ["Workout", "Log", "Health", "Workout", "Workout", "Workout"] { o.typeText(chu); if tim(pt, ["Log Workout"], cho: 25) != nil { thay = true; break }; if let x = tim(pt, ["Clear text"], cho: 1) { cham(x) } else { o.typeText(String(repeating: XCUIKeyboardKey.delete.rawValue, count: 12)) }; sleep(1) }
    print("BUOC thay lenh", thay, Date()); ghi("tim"); bam(pt, ["Log Workout"], cho: 5); sleep(4); ghi("co-lenh")
    bam(pt, ["Show More", "Expand", "Show Options", "More", "disclosure", "chevron.right.circle"], cho: 3); sleep(2); ghi("mo-rong")
    // loại bài tập
    if bam(pt, ["Running", "Workout Type", "Type", "Walking", "Cycling", "Activity"], cho: 3) { sleep(3); ghi("loai"); let f = pt.searchFields.firstMatch; if f.exists { cham(f); f.typeText("Traditional"); sleep(2) } else { for _ in 0..<14 { if tim(pt, ["Traditional Strength Training"], cho: 0.5) != nil { break }; pt.swipeUp() } }; bam(pt, ["Traditional Strength Training"], chua: true, cho: 4); sleep(2); ghi("da-chon-loai") }
    if bam(pt, ["Duration", "30"], cho: 3) { sleep(2); ghi("thoi-luong"); bam(pt, ["Shortcut Input"], cho: 4); sleep(2); ghi("dau-vao") }
    // đổi tên
    if bam(pt, ["Actions Menu"], chua: true, cho: 3) { sleep(2); ghi("menu"); bam(pt, ["Rename"], cho: 4); sleep(1); pt.typeText("Ga Den\n"); sleep(2); ghi("doi-ten") }
    bam(pt, ["Done", "Back"], cho: 3); sleep(3); ghi("xong")
    // chạy bằng đường dẫn như app sẽ gọi
    XCUIDevice.shared.system.open(URL(string: "shortcuts://run-shortcut?name=Ga%20Den&input=text&text=55")!); sleep(6); ghi("chay")
    for k in 0..<4 { let a = [pt, nen, XCUIApplication(bundleIdentifier: "com.apple.Health"), XCUIApplication(bundleIdentifier: "com.apple.HealthPrivacyService")]; var ok = false; for x in a where x.exists { if bam(x, ["Turn On All", "Turn All On"], cho: 1) { ok = true; sleep(1) }; if bam(x, ["Always Allow", "Allow", "OK"], cho: 1) { ok = true; sleep(3) } }; ghi("quyen-\(k)", nen); if !ok { break } }
  }
}
