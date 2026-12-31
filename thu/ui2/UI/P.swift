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
  let sk = XCUIApplication(bundleIdentifier: "com.apple.Health"), pt = XCUIApplication(bundleIdentifier: "com.apple.shortcuts")
  let qua = "^(tiếp tục|continue|tiếp|next|bỏ qua|skip|không phải bây giờ|not now|để sau|later|ok|bắt đầu|get started)\\|"
  // nhập tay một buổi tập trong app Sức khỏe
  func testSK() {
    sk.launch(); sleep(9); for k in 0..<12 { ghi("sk\(k)", sk); if !bam(sk, qua, cho: 4) { if !bam(nen, "^(don.t allow|không cho phép|allow|cho phép)\\|", cho: 1) { break } }; sleep(3) }
    bam(sk, "^(tìm kiếm|search|duyệt|browse)\\|", cho: 6); sleep(4); ghi("sk-tim", sk); bam(sk, "^(hoạt động|activity)\\|", cho: 6); sleep(4); ghi("sk-hoatdong", sk)
    for _ in 0..<7 { if let o = tim(sk, "^(bài tập|workouts|thể dục|tập luyện)(,.*)?\\|", cho: 1), o.f.midY < 760 { cham(sk, o); break }; sk.swipeUp(); usleep(700_000) }
    sleep(4); ghi("sk-baitap", sk); bam(sk, "^(thêm dữ liệu|add data|thêm|add)\\|", cho: 6); sleep(4); ghi("sk-them", sk)
    bam(sk, "loại hoạt động|activity type|hoạt động\\||^loại|^type", cho: 5); sleep(3); ghi("sk-loai", sk)
    for _ in 0..<14 { if let o = tim(sk, "^(luyện tập thể lực truyền thống|traditional strength training)\\|", cho: 1), o.f.midY < 800 { cham(sk, o); break }; sk.swipeUp(); usleep(500_000) }
    sleep(3); ghi("sk-daloai", sk); bam(sk, "^(thêm|add|xong|done|lưu|save)\\|", cho: 4); sleep(4); ghi("sk-xong", sk)
  }
  // tạo phím tắt ghi buổi tập rồi chạy bằng đường dẫn như trang web
  func testPT() {
    var n = 0
    for k in 0..<6 { pt.terminate(); sleep(1); pt.launch(); sleep(6); bam(pt, qua, cho: 2); bam(pt, "^(create shortcut|new shortcut|add|tạo phím tắt)\\|", cho: 6); sleep(4); if let o = tim(pt, "search actions|tìm kiếm tác vụ|search", cho: 5) { cham(pt, o) }; sleep(14); n = cay(pt).count; print("BUOC lan", k, "so o", n); ghi("pt\(k)", pt); pt.typeText("Workout"); sleep(6); ghi("pt-tim\(k)", pt); if tim(pt, "^log workout", cho: 4) != nil { break } }
    bam(pt, "^log workout", cho: 5); sleep(5); ghi("pt-colenh", pt); bam(pt, "show more|disclosure|expand|chevron|show options", cho: 3); sleep(3); ghi("pt-morong", pt)
    if bam(pt, "^(running|walking|workout type|type|workout)\\|", cho: 3) { sleep(3); ghi("pt-loai", pt); if let f = tim(pt, "^search\\|", cho: 2) { cham(pt, f); pt.typeText("Traditional"); sleep(2) }; bam(pt, "^traditional strength training", cho: 5); sleep(3); ghi("pt-daloai", pt) }
    bam(pt, "^(duration|30|minutes|30 min)\\|", cho: 3); sleep(3); ghi("pt-luong", pt); bam(pt, "^shortcut input\\|", cho: 5); sleep(3); ghi("pt-dauvao", pt)
    if bam(pt, "actions menu|shortcut actions|menu", cho: 3) { sleep(2); ghi("pt-menu", pt); bam(pt, "^rename\\|", cho: 4); sleep(2); pt.typeText("Ga Den\n"); sleep(3); ghi("pt-ten", pt) }
    bam(pt, "^(done|back|close)\\|", cho: 4); sleep(4); ghi("pt-xong", pt)
    XCUIDevice.shared.system.open(URL(string: "shortcuts://run-shortcut?name=Ga%20Den&input=text&text=55")!); sleep(9); ghi("pt-chay", pt)
    let hs = XCUIApplication(bundleIdentifier: "com.apple.HealthPrivacyService")
    for k in 0..<6 { var ok = false; for a in [hs, pt, nen] where a.exists { if bam(a, "^(turn on all|turn all on)\\|", cho: 1) { ok = true; sleep(2) }; if bam(a, "^(always allow|allow|allow once|run|ok)\\|", cho: 1) { ok = true; sleep(5) } }; ghi("pt-quyen\(k)", nen); if !ok { break } }
  }
}
