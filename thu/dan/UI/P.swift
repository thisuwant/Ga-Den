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
  // app Gà Đen chạy trong Safari thật: bấm Dán số vừa lấy, bấm bong bóng Dán của iPhone, xem app có nhận ra buổi tập không
  func keo(_ dy: CGFloat) { let c = sf.coordinate(withNormalizedOffset: .zero); c.withOffset(CGVector(dx: 200, dy: 600)).press(forDuration: 0.05, thenDragTo: c.withOffset(CGVector(dx: 200, dy: 600 - dy))); sleep(1) }
  func test1Dan() {
    sf.terminate(); sf.launch(); for _ in 0..<3 { XCUIDevice.shared.system.open(URL(string: "http://localhost:8123/dat.html")!); if tim(sf, "DAT XONG", cho: 25) != nil { break } }
    print("TRANG", cay(sf).map(\.l).first { $0.contains("DAT XONG") } ?? "khong"); for _ in 0..<3 { if !bam(sf, "xmark.circle.fill|^(close|đóng)\\|", cho: 3) { break }; sleep(1) }
    bam(sf, "^vào app\\|", cho: 5); sleep(9); ghi("app", sf)
    for _ in 0..<14 { if let o = tim(sf, "^ghi kcal, nhịp tim", tu: 90, cho: 1), o.f.midY < 640 { cham(sf, o); sleep(2); break }; keo(330) }; ghi("mo", sf)
    for _ in 0..<4 { if let o = tim(sf, "^dán số vừa lấy\\|", tu: 90, cho: 1), o.f.midY < 640 { cham(sf, o); break }; keo(260) }; sleep(2); ghi("bong", sf); ghi("bong-nen", nen)
    for a in [sf, nen] { if let o = cay(a).last(where: { $0.l.range(of: "^(dán|paste)$", options: [.regularExpression, .caseInsensitive]) != nil }) { print("DA BONG", o.f); cham(a, o); break } }
    sleep(3); ghi("sau", sf); print("DA KET QUA", cay(sf).map(\.l).filter { $0.contains("buổi tập") || $0.contains("nhịp, cao nhất") || $0.contains("chưa cho dán") || $0.contains("Chưa có số") }.prefix(6)); bam(sf, "^lưu vào nhật ký\\|", cho: 4); sleep(3); ghi("luu", sf); keo(300); ghi("luu2", sf); print("DA LUU", cay(sf).map(\.l).filter { $0.contains("Đã ghi") || $0.contains("nhịp tối đa") || $0.contains("phút") }.prefix(6))
  }
}
