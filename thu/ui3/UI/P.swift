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
  func tim(_ a: XCUIApplication, _ mau: String, cho: TimeInterval = 5) -> O? { let het = Date().addingTimeInterval(cho); repeat { if let o = cay(a).last(where: { ($0.l + "|" + $0.i).range(of: mau, options: [.regularExpression, .caseInsensitive]) != nil }) { return o }; usleep(500_000) } while Date() < het; return nil }
  @discardableResult func bam(_ a: XCUIApplication, _ mau: String, cho: TimeInterval = 5) -> Bool { guard let o = tim(a, mau, cho: cho) else { print("KHONG THAY", mau); return false }; cham(a, o); return true }
  func trang() -> Bool { sf.terminate(); sf.launch(); for _ in 0..<3 { XCUIDevice.shared.system.open(URL(string: "http://localhost:8000/index.html")!); if tim(sf, "san sang", cho: 25) != nil { return true } }; return false }
  func theduc(_ ma: String) {
    sleep(4); bam(nen, "^(don.t allow|không cho phép)\\|", cho: 4); sleep(2); ghi(ma + "-THEDUC", td)
    if bam(td, "add to.*watch|thêm vào.*watch", cho: 4) { sleep(9); ghi(ma + "-DATHEM", td); print("DA THEM", ma) } else { td.swipeUp(); td.swipeUp(); td.swipeUp(); sleep(1); ghi(ma + "-CUOI", td); if bam(td, "add to.*watch|thêm vào.*watch", cho: 3) { sleep(9); ghi(ma + "-DATHEM", td); print("DA THEM", ma) } }
  }
  // đóng bóng gợi ý của Safari rồi mới bấm
  func dong() { for _ in 0..<3 { if !bam(sf, "xmark.circle.fill|^(close|đóng)\\|", cho: 3) { break }; sleep(1) } }
  func toi(_ ma: String) -> Bool { for _ in 0..<8 { if td.state == .runningForeground { print("TOI THE DUC", ma); theduc(ma); return true }; sleep(1) }; return false }
  func test1ChiaSe() {
    print("TRANG", trang()); dong(); bam(sf, "^chia se\\|"); sleep(5); ghi("cs-bang", sf); bam(sf, "\\|shareCell$", cho: 6); sleep(4); ghi("cs-them", sf)
    if bam(sf, "^(fitness|thể dục)|open in fitness|mở.*thể dục", cho: 5) { if !toi("cs") { ghi("cs-khong", sf) } } else { sf.swipeUp(); sleep(2); ghi("cs-cuon", sf); if bam(sf, "^(fitness|thể dục)|open in fitness|mở.*thể dục", cho: 3) { _ = toi("cs2") } }
  }
  func test2Tai() {
    print("TRANG", trang()); dong(); bam(sf, "^tai blob\\|"); sleep(3); ghi("tai-hoi", sf); bam(sf, "^(download|tải về|tải xuống)\\|"); sleep(4); ghi("tai-xong", sf); bam(sf, "PageFormatMenuButton"); sleep(3); ghi("tai-menu", sf); bam(sf, "^(show downloads|downloads|mục tải về|hiển thị|tải về|bản tải về|xem.*tải về)"); sleep(4); ghi("tai-ds", sf); bam(sf, "^ga-den-nguc"); if !toi("tai") { ghi("tai-khong", sf); if bam(sf, "share|chia sẻ", cho: 4) { sleep(4); ghi("tai-chiase", sf); bam(sf, "\\|shareCell$", cho: 5); sleep(4); ghi("tai-chiase2", sf); if bam(sf, "^(fitness|thể dục)|open in fitness|mở.*thể dục", cho: 5) { _ = toi("tai2") } } }
  }
}
