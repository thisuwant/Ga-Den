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
  func moSoan() -> XCUIElement { pt.terminate(); sleep(2); pt.launch(); sleep(6); bam(pt, ["Continue", "Get Started"], cho: 2); if !pt.searchFields.firstMatch.exists || tim(pt, ["Create Shortcut"], cho: 2) != nil { bam(pt, ["Create Shortcut", "New Shortcut"], cho: 4) }; sleep(3); return pt.searchFields.firstMatch }
  func testA_Tao() {
    continueAfterFailure = true; var co_ = false
    for k in 0..<5 { let o = moSoan(); cham(o); sleep(2); bam(pt, ["Continue"], cho: 2); sleep(20); let n = pt.tables.cells.count + pt.collectionViews.cells.count; print("BUOC lan", k, "so o", n); if n > 0 { co_ = true; if !pt.keyboards.firstMatch.exists { cham(o); sleep(1) }; pt.typeText("Workout"); sleep(5); ghi("tim"); break } }
    guard co_ else { bam(pt, ["Cancel"], cho: 2); sleep(1); bam(pt, ["Back"], cho: 3); sleep(2); ghi("khong-nap"); return }
    bam(pt, ["Log Workout"], chua: true, cho: 20); sleep(4); ghi("co-lenh")
    for b in pt.buttons.allElementsBoundByIndex.prefix(40) { print("BUOC nut", b.label.prefix(50), b.identifier.prefix(40), b.frame) }
    bam(pt, ["Show More", "Expand", "Show Options", "More", "disclosure"], cho: 2); sleep(2); ghi("mo-rong")
    if bam(pt, ["Workout Type", "Type", "Running", "Walking"], cho: 3) { sleep(3); ghi("loai"); let f = pt.searchFields.firstMatch; if f.exists { cham(f); f.typeText("Traditional"); sleep(2) }; bam(pt, ["Traditional Strength Training"], chua: true, cho: 6); sleep(2); ghi("da-chon-loai") }
    if bam(pt, ["Duration", "30"], cho: 3) { sleep(2); ghi("thoi-luong"); bam(pt, ["Shortcut Input"], cho: 4); sleep(2); ghi("dau-vao") }
    if bam(pt, ["Actions Menu"], chua: true, cho: 3) { sleep(2); ghi("menu"); bam(pt, ["Rename"], cho: 4); sleep(1); pt.typeText("Ga Den\n"); sleep(2); ghi("doi-ten") }
    bam(pt, ["Done", "Back"], cho: 3); sleep(3); ghi("xong")
  }
  func testB_Chay() {
    continueAfterFailure = true; so = 40; pt.launch(); sleep(6); bam(pt, ["Continue"], cho: 2); ghi("truoc-chay")
    for lan in 0..<2 {
      XCUIDevice.shared.system.open(URL(string: "shortcuts://run-shortcut?name=Ga%20Den&input=text&text=55")!); sleep(7); ghi("chay-\(lan)")
      for k in 0..<6 { var ok = false; for x in [pt, nen, XCUIApplication(bundleIdentifier: "com.apple.HealthPrivacyService"), XCUIApplication(bundleIdentifier: "com.apple.shortcuts.runtime"), XCUIApplication(bundleIdentifier: "com.apple.ShortcutsUI")] where x.state == .runningForeground || x.exists { if bam(x, ["Turn On All", "Turn All On"], cho: 1) { ok = true; sleep(1) }; if bam(x, ["Always Allow", "Allow", "Allow Once", "Run", "OK", "Done"], cho: 1) { ok = true; sleep(4) } }; ghi("quyen-\(lan)-\(k)", nen); if !ok { break } }
    }
  }
}
