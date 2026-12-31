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
  func trang() -> Bool { sf.terminate(); sf.launch(); for _ in 0..<3 { XCUIDevice.shared.system.open(URL(string: "http://localhost:8000/index.html")!); if tim(sf, "san sang", cho: 25) != nil { return true } }; return false }
  func theduc(_ ma: String) {
    sleep(4); bam(nen, "^(don.t allow|không cho phép)\\|", cho: 4); sleep(2); ghi(ma + "-THEDUC", td)
    if bam(td, "add to.*watch|thêm vào.*watch", cho: 4) { sleep(9); ghi(ma + "-DATHEM", td); print("DA THEM", ma) } else { td.swipeUp(); td.swipeUp(); td.swipeUp(); sleep(1); ghi(ma + "-CUOI", td); if bam(td, "add to.*watch|thêm vào.*watch", cho: 3) { sleep(9); ghi(ma + "-DATHEM", td); print("DA THEM", ma) } }
  }
  // đóng bóng gợi ý của Safari rồi mới bấm
  func dong() { for _ in 0..<3 { if !bam(sf, "xmark.circle.fill|^(close|đóng)\\|", cho: 3) { break }; sleep(1) } }
  func toi(_ ma: String) -> Bool { for _ in 0..<8 { if td.state == .runningForeground { print("TOI THE DUC", ma); theduc(ma); return true }; sleep(1) }; return false }
  let tep = XCUIApplication(bundleIdentifier: "com.apple.DocumentsApp")
  func manhinh(_ ten: String) { P.so += 1; try? XCUIScreen.main.screenshot().pngRepresentation.write(to: thu.appendingPathComponent(String(format: "%02d-", P.so) + ten + ".png")); print("BUOC", ten) }
  // Safari: tải về, bấm file trong danh sách, chờ app Thể dục hiện buổi tập
  func testA_Tai() {
    // làm quen app Thể dục trước, như máy của người đã dùng Apple Watch
    td.launch(); sleep(8); for k in 0..<12 { bam(nen, "^(don.t allow|không cho phép|từ chối)\\|", cho: 1); if !bam(td, "^(continue|tiếp tục|not now|để sau|skip|bỏ qua|done|xong|get started|set move goal|set .*goal|đặt .*mục tiêu.*|đặt mục tiêu)\\|", cho: 3) { break }; sleep(3); if k == 11 { print("CON DAI") } }; ghi("a-lamquen", td)
    print("TRANG", trang()); dong(); bam(sf, "^tai blob\\|"); bamGiua(sf, "^(download|tải về|tải xuống)\\|", cho: 8); sleep(4); bam(sf, "PageFormatMenuButton", cho: 4); sleep(3)
    if tim(sf, "^ga-den-nguc", tu: 90, cho: 2) == nil { bam(sf, "^(show downloads|downloads|mục tải về|hiển thị mục tải về|bản tải về|tải về)", cho: 4); sleep(3) }
    ghi("a-ds", sf); bamGiua(sf, "^ga-den-nguc", tu: 90, cho: 4); sleep(9); manhinh("a-mo"); bam(nen, "^(don.t allow|không cho phép|từ chối)\\|", cho: 2); sleep(2); ghi("a-theduc", td)
    if bam(td, "add to.*watch|thêm vào.*watch", cho: 5) { sleep(8); manhinh("a-dathem"); ghi("a-dathem", td); print("DA THEM") } else { td.swipeUp(); td.swipeUp(); td.swipeUp(); sleep(2); ghi("a-cuoi", td); if bam(td, "add to.*watch|thêm vào.*watch", cho: 3) { sleep(8); ghi("a-dathem", td); print("DA THEM") } }
  }
}
