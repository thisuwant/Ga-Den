import XCTest
import UIKit
final class P: XCTestCase {
  let sf = XCUIApplication(bundleIdentifier: "com.apple.mobilesafari"), nen = XCUIApplication(bundleIdentifier: "com.apple.springboard"), td = XCUIApplication(bundleIdentifier: "com.apple.Fitness")
  var so = 0
  lazy var thu: URL = { let u = URL(fileURLWithPath: (ProcessInfo.processInfo.environment["SIMULATOR_HOST_HOME"] ?? "/tmp") + "/ra-ui"); try? FileManager.default.createDirectory(at: u, withIntermediateDirectories: true); return u }()
  override func setUp() { continueAfterFailure = true }
  struct O { let l: String, i: String, f: CGRect }
  // chụp cả cây một lần rồi tự tìm, nhanh hơn hỏi từng nút
  func cay(_ a: XCUIApplication) -> [O] { guard let s = try? a.snapshot() else { return [] }; let m = s.frame; var r: [O] = []; func d(_ x: XCUIElementSnapshot) { let f = x.frame; if f.width > 6, f.height > 6, f.midX > 0, f.midX < m.maxX, f.midY > 25, f.midY < m.maxY, f.height < m.height * 0.7 { r.append(O(l: x.label, i: x.identifier, f: f)) }; x.children.forEach(d) }; d(s); return r }
  func ghi(_ ten: String, _ a: XCUIApplication) { so += 1; let n = String(format: "%02d-", so) + ten; try? XCUIScreen.main.screenshot().pngRepresentation.write(to: thu.appendingPathComponent(n + ".png")); let t = cay(a).filter { !$0.l.isEmpty || !$0.i.isEmpty }.map { "\(Int($0.f.minX)),\(Int($0.f.minY)),\(Int($0.f.width)),\(Int($0.f.height)) [\($0.i)] \($0.l)" }.joined(separator: "\n"); try? t.write(to: thu.appendingPathComponent(n + ".txt"), atomically: true, encoding: .utf8); print("BUOC", n) }
  func cham(_ a: XCUIApplication, _ o: O) { print("BAM [\(o.i)] \(o.l.prefix(70)) \(o.f)"); a.coordinate(withNormalizedOffset: .zero).withOffset(CGVector(dx: o.f.midX, dy: o.f.midY)).tap() }
  func tim(_ a: XCUIApplication, _ mau: String, tu: CGFloat = 0, cho: TimeInterval = 5) -> O? { let het = Date().addingTimeInterval(cho); repeat { if let o = cay(a).last(where: { $0.f.midY > tu && ($0.l + "|" + $0.i).range(of: mau, options: [.regularExpression, .caseInsensitive]) != nil }) { return o }; usleep(500_000) } while Date() < het; return nil }
  @discardableResult func bam(_ a: XCUIApplication, _ mau: String, cho: TimeInterval = 5) -> Bool { guard let o = tim(a, mau, cho: cho) else { print("KHONG THAY", mau); return false }; cham(a, o); return true }
  let sk = XCUIApplication(bundleIdentifier: "com.apple.Health"), pt = XCUIApplication(bundleIdentifier: "com.apple.shortcuts")
  let qua = "^(tiếp tục|continue|tiếp|next|bỏ qua|skip|không phải bây giờ|not now|để sau|later|ok|bắt đầu|get started)\\|"
  let hs = XCUIApplication(bundleIdentifier: "com.apple.HealthPrivacyService")
  // bảng quyền Sức khỏe do tiến trình khác vẽ: chỉ hỏi khi nó đang hiện, gọi bừa thì nó tự mở màn đen
  func quyen(_ ma: String) {
    let ds = [pt] + (hs.state == .runningForeground ? [hs] : []); var lech: CGFloat = 0
    // bảng quyền do tiến trình khác vẽ, khung báo về lệch lên một đoạn, dò độ lệch bằng nút Bật tất cả
    ngoai: for a in ds { for dy in [78, 0, 60, 95, 40] as [CGFloat] { guard let o = tim(a, "^(turn on all|turn all on|bật tất cả)\\|", cho: 2) else { continue ngoai }; a.coordinate(withNormalizedOffset: .zero).withOffset(CGVector(dx: 100, dy: o.f.midY + dy)).tap(); sleep(2); if tim(a, "^(turn off all|turn all off|tắt tất cả)\\|", cho: 1) != nil { print("DA BAT", dy); lech = dy; break ngoai } } }
    for a in ds + [nen] { for _ in 0..<2 { if let o = tim(a, "^(allow|cho phép|always allow|luôn cho phép|allow once)\\|", cho: 1) { print("CHO PHEP", o.f, lech); a.coordinate(withNormalizedOffset: .zero).withOffset(CGVector(dx: o.f.midX, dy: o.f.midY + (a === nen ? 0 : lech))).tap(); sleep(4) } } }; ghi(ma + "-sau", pt)
  }
  let nap = XCUIApplication(bundleIdentifier: "vn.thu.Nap")
  func manhinh(_ ten: String) { so += 1; try? XCUIScreen.main.screenshot().pngRepresentation.write(to: thu.appendingPathComponent(String(format: "%02d-", so) + ten + ".png")); print("BUOC", ten) }
  // cho app mẫu ghi nhịp tim, kcal, ôxy vào Sức khỏe
  func test1Nap() {
    nap.launch(); sleep(8); ghi("nap0", nap); let ds = [nap] + (hs.state == .runningForeground ? [hs] : [])
    ngoai: for a in ds { for dy in [78, 0, 60, 95, 40] as [CGFloat] { guard let o = tim(a, "^(turn on all|turn all on|bật tất cả)\\|", cho: 2) else { continue ngoai }; a.coordinate(withNormalizedOffset: .zero).withOffset(CGVector(dx: 100, dy: o.f.midY + dy)).tap(); sleep(2); if tim(a, "^(turn off all|turn all off|tắt tất cả)\\|", cho: 1) != nil { print("DA BAT", dy); if let c = tim(a, "^(allow|cho phép)\\|", cho: 2) { a.coordinate(withNormalizedOffset: .zero).withOffset(CGVector(dx: c.f.midX, dy: c.f.midY + dy)).tap() }; break ngoai } } }
    sleep(9); ghi("nap1", nap); print("KET QUA NAP", cay(nap).map(\.l).filter { $0.contains("NAP") || $0.contains("LOI") })
  }
  func soan(_ tu: String, _ chon: String) -> Bool { for k in 0..<3 { pt.terminate(); sleep(1); pt.launch(); sleep(5); bam(pt, qua, cho: 1); bam(pt, "^(create shortcut|new shortcut|add|tạo phím tắt)\\|", cho: 6); sleep(4); if let o = tim(pt, "^(search|tìm kiếm)\\|", cho: 5) { cham(pt, o) }; sleep(4); if bam(pt, qua, cho: 1) { sleep(2) }; sleep(10); pt.typeText(tu); if tim(pt, chon, cho: 45) != nil { ghi("tim-\(k)", pt); return true }; ghi("khongthay\(k)", pt) }; return false }
  func test2Dung() {
    guard soan("Health", "^(find health samples|tìm mẫu sức khỏe)") else { return }
    bam(pt, "^(find health samples|tìm mẫu sức khỏe)", cho: 4); sleep(4); ghi("them", pt); bam(pt, "^(allow access|cho phép truy cập)\\|", cho: 4); sleep(6); quyen("q"); sleep(2); ghi("mo", pt)
    if bam(pt, "show more|hiển thị thêm|hiện thêm|show less", cho: 3) { sleep(3); ghi("morong", pt) }
    // thử chạm vào chữ Loại và phần ngày
    if let o = tim(pt, "find.*health|type|loại", tu: 130, cho: 3) { print("KHOI", o.l.prefix(300), o.f) }
    if bam(pt, "actions menu|menu tác vụ", cho: 3) { sleep(2); bam(pt, "^(rename|đổi tên)\\|", cho: 4); sleep(2); pt.typeText("Ga Den\n"); sleep(3) }
    bam(pt, "^(back|quay lại|trở lại)\\||BackButton", cho: 4); sleep(4); ghi("xong", pt)
  }
  // chạy phím tắt bằng đường dẫn như trang web, bấm qua các bảng hỏi quyền
  func chay(_ ten: String) {
    XCUIDevice.shared.system.open(URL(string: "shortcuts://run-shortcut?name=\(ten.addingPercentEncoding(withAllowedCharacters: .urlQueryAllowed)!)")!); sleep(7); ghi("chay-" + ten, pt)
    for k in 0..<4 { var ok = false; quyen("q\(k)"); for a in [pt, nen] { if bam(a, "^(allow|cho phép|always allow|luôn cho phép|allow once|run|chạy|ok)\\|", cho: 2) { ok = true; sleep(4) } }; if !ok { break } }; sleep(6); ghi("xong-" + ten, pt)
  }
  func test3A() { chay("Ga Den") }
  func test3B() { chay("GD2") }
  func test3C() { chay("GD3") }
  // mở màn soạn để xem phím tắt hoàn chỉnh trông ra sao
  func test4Xem() {
    pt.terminate(); pt.launch(); sleep(6); bam(pt, qua, cho: 1); ghi("ds", pt); let e = pt.descendants(matching: .any).matching(NSPredicate(format: "label CONTAINS 'Ga Den'")).firstMatch; if e.waitForExistence(timeout: 5) { e.press(forDuration: 1.3); sleep(2); ghi("giu", pt); bam(pt, "^(edit|sửa)\\|", cho: 4); sleep(6); ghi("soan1", pt); pt.swipeUp(); sleep(2); ghi("soan2", pt); pt.swipeUp(); sleep(2); ghi("soan3", pt) }
  }
  func diem(_ x: CGFloat, _ y: CGFloat) { pt.coordinate(withNormalizedOffset: .zero).withOffset(CGVector(dx: x, dy: y)).tap() }
  func themlenh(_ tu: String, _ chon: String) { if let o = tim(pt, "^(search actions|search)\\|", tu: 600, cho: 5) { cham(pt, o) }; sleep(3); pt.typeText(tu); if tim(pt, chon, cho: 40) == nil { ghi("thieu-" + tu, pt) }; ghi("them-" + tu, pt); bam(pt, chon, cho: 3); sleep(4); bam(pt, "^(allow access|cho phép truy cập)\\|", cho: 3); sleep(5); quyen("qq"); sleep(2) }
  // chọn loại số đo cho lệnh nằm ở gần dòng y
  func chonloai(_ loai: String, _ thu: Int) {
    let D = cay(pt).filter { $0.l.range(of: "^Type *, *is", options: .regularExpression) != nil }; print("DONG LOAI", D.map { "\($0.l) \($0.f)" }); guard D.count > thu else { return }; let o = D[thu]
    diem(o.f.minX + 127, o.f.midY); sleep(3); ghi("loai-mo\(thu)", pt); if let f = tim(pt, "^(search|tìm kiếm)\\|", tu: 40, cho: 3) { cham(pt, f); sleep(1) }; pt.typeText(loai); sleep(3); ghi("loai-tim\(thu)", pt); bam(pt, "^" + loai.lowercased() + "\\|", cho: 4); sleep(4); bam(pt, "^(allow access|cho phép truy cập)\\|", cho: 3); sleep(4); quyen("ql"); sleep(2); ghi("loai-xong\(thu)", pt)
    let N = cay(pt).filter { $0.l.range(of: "^Start Date", options: .regularExpression) != nil }; print("DONG NGAY", N.map { "\($0.l) \($0.f)" }); if N.count > thu { diem(N[thu].f.minX + 244, N[thu].f.midY); sleep(3); ghi("so7-\(thu)", pt); pt.typeText(XCUIKeyboardKey.delete.rawValue + "1"); sleep(1); bam(pt, "^(done|xong)\\|", cho: 2); sleep(2); ghi("so1-\(thu)", pt) }
  }
  func test5Tay() {
    guard soan("Health", "^(find health samples|tìm mẫu sức khỏe)") else { return }
    bam(pt, "^(find health samples|tìm mẫu sức khỏe)", cho: 4); sleep(4); bam(pt, "^(allow access|cho phép truy cập)\\|", cho: 4); sleep(6); quyen("q"); sleep(2); ghi("mot", pt)
    chonloai("Heart Rate", 0)
    themlenh("Text", "^text\\|"); ghi("co-text", pt); if let o = tim(pt, "^text\\|", tu: 300, cho: 3) { cham(pt, o); sleep(2) }; ghi("text-go", pt); pt.typeText("NHIP\n"); sleep(2); ghi("text-bien", pt); if bam(pt, "^(health samples|mẫu sức khỏe)\\|", cho: 3) { sleep(2); ghi("text-da-chen", pt) } else { bam(pt, "select variable|chọn biến", cho: 2); sleep(3); ghi("text-chonbien", pt) }
    for o in cay(pt).filter({ $0.l.lowercased().contains("health samples") }) { print("BIEN", o.l.prefix(60), o.f) }
  }
  // chạy phím tắt, theo dõi tới khi xong: ô phím tắt hiện lại nút ba chấm là đã chạy xong
  func test8Chay() {
    pt.launch(); sleep(6); bam(pt, qua, cho: 1); ghi("truoc", pt); let t0 = Date(); let ban = (try? String(contentsOf: thu.deletingLastPathComponent().appendingPathComponent("ban.txt"), encoding: .utf8))?.trimmingCharacters(in: .whitespacesAndNewlines) ?? "", F = DateFormatter(); F.locale = Locale(identifier: "en_US_POSIX"); F.dateFormat = "yyyy-MM-dd HH:mm"
    let vao = ban == "do" ? "90|" + F.string(from: Date().addingTimeInterval(-5400)) + "|" + F.string(from: Date().addingTimeInterval(60)) + "|" + F.string(from: Date().addingTimeInterval(86400)) : ban == "phut" ? "90,0" : ban == "ngay" ? F.string(from: Date().addingTimeInterval(-5400)) + "|" + F.string(from: Date().addingTimeInterval(60)) : ""; let duoi = vao.isEmpty ? "" : "&input=text&text=" + vao.addingPercentEncoding(withAllowedCharacters: .alphanumerics)!; print("KHONG", ban, vao); XCUIDevice.shared.system.open(URL(string: "shortcuts://run-shortcut?name=" + (ban == "that" ? "GaDenSoDo" : "Ga%20Den") + duoi)!); sleep(4)
    var xong = 0; for k in 0..<22 {
      if hs.state == .runningForeground { ghi("quyen\(k)", hs); quyen("sauquyen\(k)"); xong = 0; continue }
      for a in [pt, nen] { if let o = tim(a, "^(allow|cho phép|always allow|luôn cho phép|allow once|cho phép một lần|run|chạy|ok)\\|", cho: 0.4) { ghi("hoi\(k)", a); cham(a, o); xong = 0; sleep(2) } }
      if tim(pt, "\\|ellipsis.circle.fill$", cho: 0.4) != nil { xong += 1; if xong == 2 { print("CHAY XONG sau", Int(Date().timeIntervalSince(t0)), "giay"); break } } else { xong = 0 }
      if k % 3 == 0 { ghi("dang\(k)", pt) }; sleep(4)
    }; sleep(2); ghi("het", pt)
  }
  // mở màn soạn, xem phím tắt trông ra sao, rồi mở danh sách loại số đo để lấy đúng tên tiếng Việt
  func test9Loai() {
    pt.terminate(); pt.launch(); sleep(6); bam(pt, qua, cho: 1); bam(pt, "\\|ellipsis.circle.fill$", cho: 6); sleep(8); ghi("soan1", pt)
    let D = cay(pt).filter { $0.l.range(of: "^(type|loại) *, *", options: [.regularExpression, .caseInsensitive]) != nil }; print("DONG LOAI", D.map { "\($0.l) \($0.f)" })
    if let o = D.first { pt.coordinate(withNormalizedOffset: .zero).withOffset(CGVector(dx: o.f.minX + 150, dy: o.f.midY)).tap(); sleep(4); ghi("ds0", pt); var co = Set<String>(); for k in 1..<9 { let L = cay(pt).filter { $0.f.width > 150 && !$0.l.isEmpty }.map(\.l); let moi = L.filter { !co.contains($0) }; print("DS", moi.joined(separator: " ; ").prefix(900)); if moi.isEmpty { break }; moi.forEach { co.insert($0) }; pt.swipeUp(); sleep(1); if k % 3 == 0 { ghi("ds\(k)", pt) } } }
    pt.terminate(); pt.launch(); sleep(5); bam(pt, "\\|ellipsis.circle.fill$", cho: 6); sleep(5); for k in 2..<5 { pt.swipeUp(); sleep(2); ghi("soan\(k)", pt) }
  }
  // như người dùng: mở phím tắt, cho quyền đọc Sức khỏe, rồi bấm nút chạy trong màn soạn
  func test10Quyen() {
    pt.launch(); sleep(8); bam(pt, qua, cho: 1); bam(pt, "\\|ellipsis.circle.fill$", cho: 12); sleep(8); ghi("soan1", pt)
    capquyen()
    for k in 0..<3 { pt.swipeUp(); sleep(1); ghi("xem\(k)", pt) }
  }
  // bật công tắc cho phép phím tắt chia sẻ nhiều dữ liệu trong Cài đặt
  func test11CaiDat() {
    let cd = XCUIApplication(bundleIdentifier: "com.apple.Preferences"); cd.launch(); sleep(5); ghi("cd0", cd)
    func toi(_ mau: String, _ lan: Int) -> Bool { for _ in 0..<lan { if let o = tim(cd, mau, tu: 90, cho: 1), o.f.midY < 790 { cham(cd, o); sleep(3); return true }; let c = cd.coordinate(withNormalizedOffset: .zero); c.withOffset(CGVector(dx: 200, dy: 650)).press(forDuration: 0.05, thenDragTo: c.withOffset(CGVector(dx: 200, dy: 300))); sleep(1) }; print("KHONG TOI", mau); return false }
    _ = toi("^(ứng dụng|apps)\\|", 9); ghi("cd1", cd); _ = toi("^(phím tắt|shortcuts)\\|", 14); ghi("cd2", cd); _ = toi("^(nâng cao|advanced)\\|", 5); ghi("cd3", cd)
    if let o = tim(cd, "^(cho phép chia sẻ lượng dữ liệu lớn|allow sharing large amounts of data)", tu: 90, cho: 5) { print("DONG CONG TAC", o.l, o.f); cd.coordinate(withNormalizedOffset: .zero).withOffset(CGVector(dx: 345, dy: o.f.midY)).tap(); sleep(3); ghi("cd4", cd); for a in [cd, nen] { bam(a, "^(cho phép|allow|bật|turn on|ok|tiếp tục|continue)\\|", cho: 2) }; sleep(2); ghi("cd5", cd) } else { print("DONG", cay(cd).map(\.l).filter { !$0.isEmpty }.joined(separator: " ; ").prefix(900)) }
  }
  func capquyen() {
    // iPhone cho quyền từng loại số đo: bấm lần lượt từng nút, nút nào nằm dưới thanh công cụ thì kéo lên
    var trong = 0, bamroi = 0; for k in 0..<18 { if bamroi > 5 { print("KHONG CHO QUYEN DUOC"); break }
      let N = cay(pt).filter { $0.f.midY > 110 && $0.l.range(of: "^(cho phép truy cập|allow access)$", options: [.regularExpression, .caseInsensitive]) != nil }
      if let o = N.first(where: { $0.f.midY < 690 }) { trong = 0; bamroi += 1; print("BAM QUYEN", o.f); cham(pt, o); sleep(7); if hs.state == .runningForeground { ghi("bangquyen\(k)", hs) }; quyen("q\(k)"); sleep(3) }
      else { trong += 1; if trong > 9 || (N.isEmpty && tim(pt, "^(sao chép|copy)", tu: 100, cho: 0.3) != nil) { print("DA CO QUYEN", k); break }; let c = pt.coordinate(withNormalizedOffset: .zero); c.withOffset(CGVector(dx: 394, dy: 600)).press(forDuration: 0.05, thenDragTo: c.withOffset(CGVector(dx: 394, dy: 330))); sleep(2) }
    }; ghi("duquyen", pt)
  }
  // như người dùng: mở trang, tải phím tắt, mở file, bấm Thêm phím tắt, cho quyền ngay trong màn vừa mở
  func test12Them() {
    sf.terminate(); sf.launch(); for _ in 0..<3 { XCUIDevice.shared.system.open(URL(string: "http://localhost:8123/tai.html")!); if tim(sf, "^tải phím tắt\\|", cho: 25) != nil { break } }
    for _ in 0..<3 { if !bam(sf, "xmark.circle.fill|^(close|đóng)\\|", cho: 3) { break }; sleep(1) }
    bam(sf, "^tải phím tắt\\|"); sleep(4); ghi("hoi", sf); if let o = tim(sf, "^(download|tải về|tải xuống)\\|", tu: 170, cho: 8) { cham(sf, o) }; sleep(6); ghi("tai", sf)
    if !bam(sf, "DownloadsButton|^(downloads|mục tải về|tải về),?.*\\|.*(download|Download)", cho: 3) { bam(sf, "PageFormatMenuButton", cho: 4) }; sleep(3); ghi("menu", sf)
    bam(sf, "^(show downloads|downloads|mục tải về|hiển thị mục tải về|bản tải về|tải về)", cho: 4); sleep(4); ghi("ds", sf); if let o = tim(sf, "GaDenSoDo", tu: 90, cho: 5) { cham(sf, o) }; sleep(9)
    // tấm giới thiệu hiện lên với nút lớn Thêm phím tắt ở dưới, máy chậm nên chờ lâu
    var them = false; for k in 0..<14 { sleep(6); ghi("cho\(k)", pt); if let o = cay(pt).last(where: { $0.f.midY > 600 && $0.f.width > 200 && $0.l.range(of: "^(add shortcut|thêm phím tắt)$", options: [.regularExpression, .caseInsensitive]) != nil }) { ghi("gioithieu", pt); cham(pt, o); print("QUYEN DA BAM THEM lan", k); them = true; sleep(6); ghi("sauthem0", pt); sleep(9); ghi("sauthem1", pt); break } }
    if !them { ghi("khongthaythem", pt); print("KHONG THAY NUT THEM"); return }
    // nếu phím tắt chưa tự mở thì bấm dấu ba chấm trên ô của nó
    if !cay(pt).contains(where: { $0.l.lowercased().hasPrefix("cho phép truy cập") }) { print("QUYEN CHUA TU MO"); bam(pt, "\\|ellipsis.circle.fill$", cho: 8); sleep(6) } else { print("QUYEN TU MO") }; ghi("mo", pt); capquyen()
  }
}
