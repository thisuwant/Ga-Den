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
  let hs = XCUIApplication(bundleIdentifier: "com.apple.HealthPrivacyService")
  // bảng quyền Sức khỏe do tiến trình khác vẽ: chỉ hỏi khi nó đang hiện, gọi bừa thì nó tự mở màn đen
  func quyen(_ ma: String) {
    let ds = [pt] + (hs.state == .runningForeground ? [hs] : []); var lech: CGFloat = 0
    // bảng quyền do tiến trình khác vẽ, khung báo về lệch lên một đoạn, dò độ lệch bằng nút Bật tất cả
    ngoai: for a in ds { for dy in [78, 0, 60, 95, 40] as [CGFloat] { guard let o = tim(a, "^(turn on all|turn all on|bật tất cả)\\|", cho: 2) else { continue ngoai }; a.coordinate(withNormalizedOffset: .zero).withOffset(CGVector(dx: 100, dy: o.f.midY + dy)).tap(); sleep(2); if tim(a, "^(turn off all|turn all off|tắt tất cả)\\|", cho: 1) != nil { print("DA BAT", dy); lech = dy; break ngoai } } }
    for a in ds + [nen] { for _ in 0..<2 { if let o = tim(a, "^(allow|cho phép|always allow|luôn cho phép|allow once)\\|", cho: 1) { print("CHO PHEP", o.f, lech); a.coordinate(withNormalizedOffset: .zero).withOffset(CGVector(dx: o.f.midX, dy: o.f.midY + (a === nen ? 0 : lech))).tap(); sleep(4) } } }; ghi(ma + "-sau", pt)
  }
  // tạo phím tắt ghi buổi tập rồi chạy bằng đường dẫn như trang web
  func testPT() {
    for k in 0..<3 { pt.terminate(); sleep(1); pt.launch(); sleep(5); bam(pt, qua, cho: 1); bam(pt, "^(create shortcut|new shortcut|add|tạo phím tắt)\\|", cho: 6); sleep(4); if let o = tim(pt, "^(search|tìm kiếm)\\|", cho: 5) { cham(pt, o) }; sleep(4); if bam(pt, qua, cho: 1) { sleep(2) }; sleep(12); pt.typeText("Workout"); if tim(pt, "^(log workout|ghi dữ liệu bài tập)", cho: 50) != nil { break }; ghi("tim\(k)", pt) }
    bam(pt, "^(log workout|ghi dữ liệu bài tập)", cho: 5); sleep(4); ghi("colenh", pt); bam(pt, "^(allow access|cho phép truy cập)\\|", cho: 5); sleep(6); ghi("xinquyen", pt); quyen("q1")
    sleep(2); ghi("saukhichophep", pt)
    // cả dòng lệnh là một khối, phải chạm theo vị trí: chữ Type ở x 137, mũi tên mở rộng ở x 258
    func cho_(_ x: CGFloat, _ y: CGFloat) { pt.coordinate(withNormalizedOffset: .zero).withOffset(CGVector(dx: x, dy: y)).tap() }
    let hang = tim(pt, "^log.*workout|^ghi.*bài tập", tu: 130, cho: 4); let y = hang?.f.midY ?? 159; print("HANG", hang?.f as Any); cho_(258, y); sleep(3); ghi("morong", pt)
    if let d = tim(pt, "duration|thời lượng", tu: 130, cho: 3) { print("LUONG", d.l.prefix(80), d.f)
      for x in [d.f.maxX - 95, d.f.midX, d.f.minX + 130, d.f.maxX - 40] { cho_(x, d.f.midY); sleep(3); if tim(pt, "shortcut input|đầu vào phím tắt", cho: 2) != nil { print("CO DAU VAO", x); break } }
      ghi("luong", pt); bam(pt, "^(shortcut input|đầu vào phím tắt)", cho: 3); sleep(2); ghi("dauvao", pt); bam(pt, "^(done|xong)\\|", cho: 2); sleep(1) }
    cho_(137, y); sleep(4); ghi("loai", pt); if let f = tim(pt, "^(search|tìm kiếm)\\|", tu: 60, cho: 2) { cham(pt, f); sleep(1); pt.typeText("Traditional"); sleep(2); ghi("loai-tim", pt) }
    bam(pt, "^traditional strength training|^luyện tập thể lực truyền thống", cho: 4); sleep(3); ghi("daloai", pt)
    if bam(pt, "actions menu|menu tác vụ", cho: 3) { sleep(2); bam(pt, "^(rename|đổi tên)\\|", cho: 4); sleep(2); pt.typeText("Ga Den\n"); sleep(3); ghi("ten", pt) }
    bam(pt, "^(back|quay lại|trở lại)\\||BackButton", cho: 4); sleep(4); ghi("xong", pt)
    for l in 0..<2 { XCUIDevice.shared.system.open(URL(string: "shortcuts://run-shortcut?name=Ga%20Den&input=text&text=55")!); sleep(7); ghi("chay\(l)", pt); quyen("q2\(l)"); if bam(pt, "^(run|chạy|ok|done|xong)\\|", cho: 2) { sleep(3); ghi("chay\(l)-ok", pt) } }
  }
}
