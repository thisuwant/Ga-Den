import XCTest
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
  let pt = XCUIApplication(bundleIdentifier: "com.apple.shortcuts")
  let qua = "^(tiếp tục|continue|tiếp|next|bỏ qua|skip|không phải bây giờ|not now|để sau|later|ok|bắt đầu|get started)\\|"

  // thêm phím tắt đã ký bằng đường dẫn, giống lúc bấm nút trên trang web
  func test1Nhap() {
    let u = "https://raw.githubusercontent.com/nandovisc/openGym/main/frontend/public/shortcuts/opengym-workout.shortcut".addingPercentEncoding(withAllowedCharacters: .alphanumerics)!
    pt.launch(); sleep(6); bam(pt, qua, cho: 1); ghi("mo", pt); XCUIDevice.shared.system.open(URL(string: "shortcuts://import-shortcut?url=\(u)&name=Thu%20Nhap")!)
    for k in 0..<6 { sleep(6); ghi("sau\(k)", pt); if bam(pt, "^(add shortcut|thêm phím tắt|set up shortcut|thiết lập phím tắt|continue|tiếp tục|add anyway|vẫn thêm)\\|", cho: 2) { print("DA BAM THEM") } }
    ghi("ds", pt)
  }
  // tải bằng Safari rồi mở từ mục tải về
  func test2Safari() {
    sf.launch(); sleep(4); bam(sf, qua, cho: 1); XCUIDevice.shared.system.open(URL(string: "https://github.com/nandovisc/openGym/raw/main/frontend/public/shortcuts/opengym-workout.shortcut")!)
    for k in 0..<5 { sleep(6); ghi("sf\(k)", sf); bam(sf, "^(download|tải về|open|mở)\\|", cho: 2) }; ghi("cuoi", XCUIApplication(bundleIdentifier: "com.apple.shortcuts"))
  }
}
