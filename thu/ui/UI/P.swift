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
  // tự đi tiếp theo thứ tự ưu tiên tới khi app Thể dục hiện ra
  func di(_ ma: String) {
    let uu = ["(open|mở).*(fitness|thể dục)", "^(fitness|thể dục)\\|", "^(download|tải về|tải xuống)\\|", "\\|shareCell$", "^(downloads|show downloads|mục tải về|hiển thị mục tải về|tải về,?.*)\\|", "downloads", "^ga-den-nguc", "PageFormatMenu|MoreMenu|^(page menu|more|khác|thêm)\\|"]; var da = Set<Int>()
    for k in 0..<9 { sleep(4); if td.state == .runningForeground { print("TOI THE DUC", ma); theduc(ma); return }; ghi(ma + "\(k)", sf); let c = cay(sf); guard let u = uu.indices.first(where: { i in !da.contains(i) && c.contains { ($0.l + "|" + $0.i).range(of: uu[i], options: [.regularExpression, .caseInsensitive]) != nil } }) else { break }; da.insert(u); cham(sf, c.last { ($0.l + "|" + $0.i).range(of: uu[u], options: [.regularExpression, .caseInsensitive]) != nil }!) }
    print("KHONG TOI DUOC", ma)
  }
  func theduc(_ ma: String) {
    sleep(4); bam(nen, "^(don.t allow|không cho phép)\\|", cho: 4); sleep(2); ghi(ma + "-THEDUC", td)
    if bam(td, "add to.*watch|thêm vào.*watch", cho: 4) { sleep(9); ghi(ma + "-DATHEM", td); print("DA THEM", ma) } else { td.swipeUp(); td.swipeUp(); td.swipeUp(); sleep(1); ghi(ma + "-CUOI", td); if bam(td, "add to.*watch|thêm vào.*watch", cho: 3) { sleep(9); ghi(ma + "-DATHEM", td); print("DA THEM", ma) } }
  }
  func test1ChiaSe() { print("TRANG", trang()); bam(sf, "^chia se\\|"); di("cs") }
  func test2Blob() { print("TRANG", trang()); bam(sf, "^tai blob\\|"); di("blob") }
  func test3Mo() { print("TRANG", trang()); bam(sf, "^mo thang\\|"); di("mo") }
  func test4File() { theduc("file" + (ProcessInfo.processInfo.environment["LAN"] ?? "")) }
}
