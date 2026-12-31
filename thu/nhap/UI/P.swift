import XCTest
final class P: XCTestCase {
  let sf = XCUIApplication(bundleIdentifier: "com.apple.mobilesafari"), nen = XCUIApplication(bundleIdentifier: "com.apple.springboard"), td = XCUIApplication(bundleIdentifier: "com.apple.Fitness")
  static var so = 0
  lazy var thu: URL = { let u = URL(fileURLWithPath: (ProcessInfo.processInfo.environment["SIMULATOR_HOST_HOME"] ?? "/tmp") + "/ra-ui"); try? FileManager.default.createDirectory(at: u, withIntermediateDirectories: true); return u }()
  override func setUp() { continueAfterFailure = true }
  struct O { let l: String, i: String, f: CGRect }
  // chụp cả cây một lần rồi tự tìm, nhanh hơn hỏi từng nút
  func cay(_ a: XCUIApplication) -> [O] { guard let s = try? a.snapshot() else { return [] }; let m = s.frame; var r: [O] = []; func d(_ x: XCUIElementSnapshot) { let f = x.frame; if f.width > 6, f.height > 6, f.midX > 0, f.midX < m.maxX, f.midY > 25, f.midY < m.maxY, f.height < m.height * 0.7 { r.append(O(l: x.label, i: x.identifier, f: f)) }; x.children.forEach(d) }; d(s); return r }
  func ghi(_ ten: String, _ a: XCUIApplication) { P.so += 1; let n = String(format: "%02d-", P.so) + ten; try? XCUIScreen.main.screenshot().pngRepresentation.write(to: thu.appendingPathComponent(n + ".png")); let t = cay(a).filter { !$0.l.isEmpty || !$0.i.isEmpty }.map { "\(Int($0.f.minX)),\(Int($0.f.minY)),\(Int($0.f.width)),\(Int($0.f.height)) [\($0.i)] \($0.l)" }.joined(separator: "\n"); try? t.write(to: thu.appendingPathComponent(n + ".txt"), atomically: true, encoding: .utf8); print("BUOC", n) }
  func cham(_ a: XCUIApplication, _ o: O) { print("BAM [\(o.i)] \(o.l.prefix(70)) \(o.f)"); a.coordinate(withNormalizedOffset: .zero).withOffset(CGVector(dx: o.f.midX, dy: o.f.midY)).tap() }
  func mot(_ a: XCUIApplication, _ mau: String, _ tu: CGFloat) -> O? { cay(a).last(where: { $0.f.midY > tu && ($0.l + "|" + $0.i).range(of: mau, options: [.regularExpression, .caseInsensitive]) != nil }) }
  func tim(_ a: XCUIApplication, _ mau: String, tu: CGFloat = 25, cho: TimeInterval = 5) -> O? { let het = Date().addingTimeInterval(cho); var cu: O? = nil; repeat { let o = mot(a, mau, tu); if let o = o, let c = cu, abs(o.f.midX - c.f.midX) < 2, abs(o.f.midY - c.f.midY) < 2 { return o }; cu = o; usleep(350_000) } while Date() < het || cu != nil && Date() < het.addingTimeInterval(4); return cu }
  @discardableResult func bamGiua(_ a: XCUIApplication, _ mau: String, tu: CGFloat = 170, cho: TimeInterval = 5) -> Bool { guard let o = tim(a, mau, tu: tu, cho: cho) else { print("KHONG THAY", mau); return false }; cham(a, o); return true }
  @discardableResult func bam(_ a: XCUIApplication, _ mau: String, cho: TimeInterval = 5) -> Bool { guard let o = tim(a, mau, cho: cho) else { print("KHONG THAY", mau); return false }; cham(a, o); return true }
  let pt = XCUIApplication(bundleIdentifier: "com.apple.shortcuts")
  func trang() -> Bool { sf.terminate(); sf.launch(); for _ in 0..<3 { XCUIDevice.shared.system.open(URL(string: "http://localhost:8123/tai.html")!); if tim(sf, "^tải phím tắt\\|", cho: 25) != nil { return true } }; return false }
  func dong() { for _ in 0..<3 { if !bam(sf, "xmark.circle.fill|^(close|đóng)\\|", cho: 3) { break }; sleep(1) } }
  // tải phím tắt đã ký bằng Safari rồi mở, giống lúc bấm nút trên trang web
  func test1Tai() {
    print("TRANG", trang()); dong(); ghi("trang", sf); bam(sf, "^tải phím tắt\\|"); sleep(3); ghi("hoi", sf); bamGiua(sf, "^(download|tải về|tải xuống)\\|", cho: 8); sleep(5); ghi("tai", sf)
    if pt.state != .runningForeground {
      if !bam(sf, "DownloadsButton|^(downloads|mục tải về|tải về),?.*\\|.*(download|Download)", cho: 3) { bam(sf, "PageFormatMenuButton", cho: 4) }
      sleep(3); ghi("menu", sf); if tim(sf, "\\.shortcut", tu: 90, cho: 2) == nil { bam(sf, "^(show downloads|downloads|mục tải về|hiển thị mục tải về|bản tải về|tải về)", cho: 4); sleep(3); ghi("ds", sf) }
      bamGiua(sf, "(opengym|ga-den).*", tu: 90, cho: 4); sleep(7) }
    for k in 0..<5 { ghi("pt\(k)", pt.state == .runningForeground ? pt : sf); if bam(pt, "^(add shortcut|thêm phím tắt|set up shortcut|thiết lập phím tắt|continue|tiếp tục|add anyway|vẫn thêm|replace|thay thế)\\|", cho: 4) { print("DA BAM THEM") }; sleep(5) }
    ghi("cuoi", pt)
  }
}
