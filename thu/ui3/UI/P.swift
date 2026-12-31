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
  @discardableResult func bamGiua(_ a: XCUIApplication, _ mau: String, tu: CGFloat = 170, cho: TimeInterval = 5) -> Bool { let het = Date().addingTimeInterval(cho); repeat { if let o = cay(a).last(where: { $0.f.midY > tu && ($0.l + "|" + $0.i).range(of: mau, options: [.regularExpression, .caseInsensitive]) != nil }) { cham(a, o); return true }; usleep(500_000) } while Date() < het; print("KHONG THAY", mau); return false }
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
  // Safari: tải về rồi mở trong danh sách mục tải về
  func testA_Tai() {
    print("TRANG", trang()); dong(); bam(sf, "^tai blob\\|"); sleep(3); ghi("a-hoi", sf); bamGiua(sf, "^(download|tải về|tải xuống)\\|"); sleep(4); ghi("a-xong", sf)
    // iOS 18: nút mũi tên trên thanh địa chỉ. iOS 26: nút trang ở đầu thanh địa chỉ, rồi Mục tải về
    if !bam(sf, "DownloadsButton|^(downloads|mục tải về|tải về),?.*\\|.*(download|Download)", cho: 3) { bam(sf, "PageFormatMenuButton", cho: 4) }
    sleep(3); ghi("a-menu", sf); bam(sf, "^(show downloads|downloads|mục tải về|hiển thị mục tải về|các mục tải về|bản tải về|tải về)", cho: 4); sleep(4); ghi("a-ds", sf)
    for k in 0..<3 { if td.state == .runningForeground { break }; bamGiua(sf, "^ga-den-nguc", tu: 90, cho: 4); if toi("a") { return }; ghi("a-sau\(k)", sf) }
    if bam(sf, "fitness|thể dục", cho: 3) { _ = toi("a2") }
  }
  // Lưu vào Tệp rồi mở bằng app Tệp
  func testB_Tep() {
    print("TRANG", trang()); dong(); bam(sf, "^chia se\\|"); sleep(5); bam(sf, "^(save to files|lưu vào tệp)", cho: 6); sleep(5); ghi("b-luu", sf); bam(sf, "^(save|lưu)\\|", cho: 6); sleep(4); ghi("b-daluu", sf)
    tep.launch(); sleep(5); for _ in 0..<3 { if !bam(tep, "^(continue|tiếp tục|not now|để sau)\\|", cho: 2) { break }; sleep(2) }; ghi("b-tep", tep); if tim(tep, "^ga-den-nguc", cho: 3) == nil { bam(tep, "^(recents|gần đây)\\|", cho: 3); sleep(3); ghi("b-ganday", tep); if tim(tep, "^ga-den-nguc", cho: 3) == nil { bam(tep, "^(browse|duyệt)\\|", cho: 3); sleep(2); bam(tep, "^(on my iphone|trên iphone|trên iphone của tôi|icloud drive)", cho: 3); sleep(3); ghi("b-duyet", tep) } }
    bam(tep, "^ga-den-nguc", cho: 4); if !toi("b") { ghi("b-khong", tep) }
  }
  // Bản đưa ra màn hình chính: bấm tải và bấm chia sẻ
  func testC_Ngoai() {
    print("TRANG", trang()); dong(); bam(sf, "^(more|khác|thêm)\\|MoreButton|\\|MoreMenuButton|^(share|chia sẻ)\\|ShareButton|^(more|khác|thêm)\\|$", cho: 4); sleep(3); ghi("c-menu", sf); bam(sf, "^(share|chia sẻ)", cho: 3); sleep(5); ghi("c-chiase", sf)
    for _ in 0..<5 { if let o = tim(sf, "^(add to home screen|thêm vào màn hình chính|thêm vào mh chính)", cho: 1), o.f.midY < 830 { cham(sf, o); break }; if bam(sf, "^(view more|xem thêm|hiển thị thêm|more|khác)\\|", cho: 1) { sleep(2) } else { sf.swipeUp(); sleep(1) } }
    sleep(4); ghi("c-them", sf); bam(sf, "^(add|thêm)\\|", cho: 5); sleep(5); XCUIDevice.shared.press(.home); sleep(3); ghi("c-manhinh", nen)
    for _ in 0..<4 { if let o = tim(nen, "^thu file", cho: 2) { cham(nen, o); break }; nen.swipeLeft(); sleep(2) }
    sleep(8); ghi("c-mo", nen); let web = XCUIApplication(bundleIdentifier: "com.apple.webapp"); let g = web.state == .runningForeground ? web : nen; ghi("c-cay", g)
    bam(g, "^tai blob\\|", cho: 5); sleep(4); ghi("c-tai", g); bamGiua(g, "^(download|tải về|tải xuống)\\|", cho: 3); sleep(4); ghi("c-tai2", g); if bam(g, "fitness|thể dục", cho: 2) { _ = toi("c") } else { bam(g, "^(more|khác|thêm).*\\||^(share|chia sẻ)\\|", cho: 2); sleep(4); ghi("c-tai3", g) }
  }
}
