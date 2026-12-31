import SwiftUI
import WatchKit
// Bản dựng thử Gà Đen trên Apple Watch: danh sách bài, ghi set bằng núm xoay, đếm giờ nghỉ rung cổ tay
let vang = Color(red: 0.875, green: 0.941, blue: 0.235), xanh = Color(red: 0.106, green: 0.365, blue: 0.671), nen = Color(red: 0.05, green: 0.125, blue: 0.21)
struct Bai: Identifiable, Hashable { let id: Int; let ten: String; let set: Int; let kg: Double; let rep: Int; let nghi: Int }
let homnay = [Bai(id: 0, ten: "Đẩy ngực thanh đòn", set: 3, kg: 42.5, rep: 8, nghi: 150), Bai(id: 1, ten: "Đẩy ngực dốc tạ đơn", set: 3, kg: 17.5, rep: 10, nghi: 120), Bai(id: 2, ten: "Máy ép ngực", set: 2, kg: 40, rep: 12, nghi: 75), Bai(id: 3, ten: "Dang vai với cáp", set: 3, kg: 7.5, rep: 15, nghi: 60)]
let so: (Double) -> String = { ($0 == $0.rounded() ? String(Int($0)) : String(format: "%.1f", $0)).replacingOccurrences(of: ".", with: ",") }
func doi(_ k: String) -> Int { UserDefaults.standard.integer(forKey: k) }
@main struct GaDen: App { var body: some Scene { WindowGroup { NavigationStack { if doi("man") == 0 { DanhSach() } else { Tap(b: homnay[0], set: doi("man") == 2 ? 2 : 1, nghi: doi("man") == 2) } } } } }
struct DanhSach: View {
  var body: some View {
    List(homnay) { b in NavigationLink(value: b) { VStack(alignment: .leading, spacing: 2) { Text(b.ten).font(.system(size: 16, weight: .semibold)).lineLimit(2); Text("\(b.set) set × \(b.rep), \(so(b.kg)) kg").font(.system(size: 13)).foregroundStyle(vang) } } }
      .navigationTitle("Ngực").navigationDestination(for: Bai.self) { Tap(b: $0) }
  }
}
struct Tap: View {
  let b: Bai; @State var set = 1; @State var kg = 0.0; @State var nghi = false; @State var het = Date()
  init(b: Bai, set: Int = 1, nghi: Bool = false) { self.b = b; _set = State(initialValue: set); _kg = State(initialValue: b.kg); _nghi = State(initialValue: nghi); _het = State(initialValue: Date().addingTimeInterval(Double(b.nghi) - 66)) }
  var body: some View {
    if nghi { Nghi(het: het, tong: Double(b.nghi), chu: "Set \(set)/\(b.set): \(so(kg)) kg × \(b.rep - 1)") { nghi = false } } else {
      VStack(spacing: 3) {
        Text(b.ten).font(.system(size: 15, weight: .semibold)).lineLimit(1).minimumScaleFactor(0.8)
        Text("Set \(set)/\(b.set)").font(.system(size: 13)).foregroundStyle(.secondary)
        Spacer(minLength: 0)
        HStack(alignment: .firstTextBaseline, spacing: 4) { Text(so(kg)).font(.system(size: 42, weight: .heavy, design: .rounded)).foregroundStyle(vang); Text("kg").font(.system(size: 16)) }.focusable().digitalCrownRotation($kg, from: 0, through: 300, by: 2.5, sensitivity: .low, isContinuous: false, isHapticFeedbackEnabled: true)
        Text("\(b.rep) rep").font(.system(size: 20, weight: .bold))
        Spacer(minLength: 0)
        Button { WKInterfaceDevice.current().play(.success); if set < b.set { set += 1; het = Date().addingTimeInterval(Double(b.nghi)); nghi = true } } label: { Image(systemName: "checkmark").font(.system(size: 20, weight: .heavy)).foregroundStyle(nen).frame(maxWidth: .infinity) }.tint(vang).buttonStyle(.borderedProminent)
      }.padding(.horizontal, 6)
    }
  }
}
struct Nghi: View {
  let het: Date, tong: Double, chu: String, xong: () -> Void
  var body: some View {
    TimelineView(.periodic(from: .now, by: 0.5)) { t in let c = max(0, het.timeIntervalSince(t.date)), l = Int(c.rounded(.up))
      VStack(spacing: 6) {
        ZStack { Circle().stroke(.white.opacity(0.18), lineWidth: 9); Circle().trim(from: 0, to: c / tong).stroke(vang, style: StrokeStyle(lineWidth: 9, lineCap: .round)).rotationEffect(.degrees(-90)); VStack(spacing: 0) { Text(String(format: "%d:%02d", l / 60, l % 60)).font(.system(size: 32, weight: .heavy, design: .rounded)).monospacedDigit(); Text("nghỉ").font(.system(size: 12)).foregroundStyle(.secondary) } }.padding(5)
        Text(chu).font(.system(size: 14, weight: .semibold)).foregroundStyle(vang).lineLimit(1).minimumScaleFactor(0.8)
      }.onChange(of: l) { _, m in if m == 0 { WKInterfaceDevice.current().play(.notification); xong() } }.onTapGesture { xong() }
    }
  }
}
