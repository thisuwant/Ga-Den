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
    print("TRANG", trang()); dong(); bam(sf, "^tai blob\\|"); bamGiua(sf, "^(download|tải về|tải xuống)\\|", cho: 8); sleep(4); ghi("a-xong", sf)
    if !bam(sf, "DownloadsButton|^(downloads|mục tải về|tải về),?.*\\|.*(download|Download)", cho: 3) { bam(sf, "PageFormatMenuButton", cho: 4) }
    sleep(3); ghi("a-menu", sf); if tim(sf, "^ga-den-nguc", tu: 90, cho: 2) == nil { bam(sf, "^(show downloads|downloads|mục tải về|hiển thị mục tải về|bản tải về|tải về)", cho: 4); sleep(3); ghi("a-ds", sf) }
    bamGiua(sf, "^ga-den-nguc", tu: 90, cho: 4); for k in 0..<4 { sleep(6); manhinh("a-mo\(k)"); bam(nen, "^(don.t allow|không cho phép|từ chối)\\|", cho: 2) }; ghi("a-theduc", td); bam(td, "^(continue|tiếp tục)\\|", cho: 2); sleep(2); if bam(td, "add to.*watch|thêm vào.*watch|^(add|thêm)\\|", cho: 4) { sleep(8); manhinh("a-dathem"); ghi("a-dathem", td) } else { td.swipeUp(); td.swipeUp(); sleep(2); ghi("a-cuoi", td); if bam(td, "add to.*watch|thêm vào.*watch", cho: 3) { sleep(8); ghi("a-dathem", td) } }
  }
  // Bản đưa ra màn hình chính: bấm tải và bấm chia sẻ
  func testC_Ngoai() {
    print("TRANG", trang()); dong(); bam(sf, "MoreButton|MoreMenuButton|^(more|khác|thêm)\\|$", cho: 4); bam(sf, "^(share|chia sẻ)", cho: 4); sleep(4); ghi("c-chiase", sf)
    for _ in 0..<4 { if let o = tim(sf, "^(add to home screen|thêm vào màn hình chính|thêm vào mh chính)", cho: 2), o.f.midY < 850 { cham(sf, o); break }; if !bam(sf, "^(more|khác|thêm)\\|actionGroupCell|^(view more|xem thêm|more|khác|thêm)\\|", cho: 2) { sf.swipeUp() }; sleep(2) }
    sleep(3); ghi("c-them", sf); bamGiua(sf, "^(add|thêm|xong)\\|", tu: 40, cho: 6); sleep(5); XCUIDevice.shared.press(.home); sleep(3); ghi("c-manhinh", nen)
    for _ in 0..<3 { if let o = tim(nen, "^thu file", cho: 2) { cham(nen, o); break }; nen.swipeLeft(); sleep(2) }
    sleep(9); manhinh("c-mo"); let web = XCUIApplication(bundleIdentifier: "com.apple.webapp"); print("WEB", web.state.rawValue); ghi("c-cay", web)
    bam(web, "^tai blob\\|", cho: 5); sleep(5); manhinh("c-tai"); ghi("c-tai", web); if bamGiua(web, "^(download|tải về|tải xuống)\\|", cho: 3) { sleep(4); ghi("c-tai2", web) }
    if bam(web, "fitness|thể dục", cho: 2) { sleep(9); manhinh("c-theduc") } else if bam(web, "^(more|khác|thêm).*\\||^(share|chia sẻ)\\|", cho: 2) { sleep(4); ghi("c-tai3", web); if bam(web, "fitness|thể dục", cho: 3) { sleep(9); manhinh("c-theduc") } }
    for k in 0..<2 { sleep(5); manhinh("c-cuoi\(k)") }
  }
}
