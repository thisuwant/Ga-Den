import Foundation
import HealthKit
import WorkoutKit
func hex(_ d: Data) -> String { d.map { String(format: "%02x", $0) }.joined() }
let id = UUID(uuidString: "00112233-4455-6677-8899-AABBCCDDEEFF")!
func in_(_ ten: String, _ w: CustomWorkout) { let p = WorkoutPlan(.custom(w), id: id); do { let d = try p.dataRepresentation; print("HEX", ten, hex(d)) } catch { print("LOI", ten, error) } }
func B(_ s: [IntervalStep], _ n: Int) -> IntervalBlock { IntervalBlock(steps: s, iterations: n) }
func W(_ g: WorkoutGoal, _ t: String? = nil) -> IntervalStep { var s = WorkoutStep(goal: g); s.displayName = t; return IntervalStep(.work, step: s) }
func R(_ g: WorkoutGoal, _ t: String? = nil) -> IntervalStep { var s = WorkoutStep(goal: g); s.displayName = t; return IntervalStep(.recovery, step: s) }
if CommandLine.arguments.count > 1 {
  // đọc file do trang web tạo bằng chính bộ mã của Apple
  for f in CommandLine.arguments.dropFirst() {
    do { let p = try WorkoutPlan(from: Data(contentsOf: URL(fileURLWithPath: f))); guard case .custom(let w) = p.workout else { print("HỎNG không phải bài tuỳ chỉnh", f); continue }
      print("ĐỌC", f, "|", w.activity.rawValue, w.location.rawValue, w.displayName ?? "-", "| khởi động", w.warmup.map { "\($0.goal) \($0.displayName ?? "-")" } ?? "-", "| thả lỏng", w.cooldown.map { "\($0.goal) \($0.displayName ?? "-")" } ?? "-")
      for b in w.blocks { print("  khối ×\(b.iterations):", b.steps.map { "\($0.purpose) \($0.step.goal) «\($0.step.displayName ?? "-")»" }.joined(separator: " | ")) }
      let lai = try p.dataRepresentation; print("  mã hoá lại", lai.count, "byte, giống file:", lai == (try Data(contentsOf: URL(fileURLWithPath: f)))) } catch { print("HỎNG", f, error) } }
  exit(0)
}
for a: HKWorkoutActivityType in [.traditionalStrengthTraining, .functionalStrengthTraining, .coreTraining, .tennis, .running] { print("HỖ TRỢ", a.rawValue, CustomWorkout.supportsActivity(a), "mở", CustomWorkout.supportsGoal(.open, activity: a, location: .indoor), "giờ", CustomWorkout.supportsGoal(.time(60, .seconds), activity: a, location: .indoor)) }
let S = HKWorkoutActivityType.traditionalStrengthTraining
in_("trong", CustomWorkout(activity: S, location: .indoor, blocks: [B([W(.open)], 1)]))
in_("ten", CustomWorkout(activity: S, location: .indoor, displayName: "ABC", blocks: [B([W(.open)], 1)]))
in_("unknown", CustomWorkout(activity: S, location: .unknown, displayName: "ABC", blocks: [B([W(.open)], 1)]))
in_("nghi150", CustomWorkout(activity: S, location: .indoor, displayName: "ABC", blocks: [B([W(.open), R(.time(150, .seconds))], 3)]))
in_("nghi2p", CustomWorkout(activity: S, location: .indoor, displayName: "ABC", blocks: [B([W(.open), R(.time(2, .minutes))], 1)]))
in_("tenbuoc", CustomWorkout(activity: S, location: .indoor, displayName: "ABC", blocks: [B([W(.open, "XYZ"), R(.time(150, .seconds), "NGHI")], 3)]))
in_("haikhoi", CustomWorkout(activity: S, location: .indoor, displayName: "ABC", blocks: [B([W(.open, "A1"), R(.time(90, .seconds))], 3), B([W(.time(45, .seconds), "B1"), R(.time(60, .seconds))], 2)]))
in_("dau-cuoi", CustomWorkout(activity: S, location: .indoor, displayName: "ABC", warmup: WorkoutStep(goal: .time(10, .minutes)), blocks: [B([W(.open, "A1")], 1)], cooldown: WorkoutStep(goal: .open)))
var k = WorkoutStep(goal: .time(600, .seconds)); k.displayName = "KD"
in_("dau-ten", CustomWorkout(activity: S, location: .indoor, displayName: "ABC", warmup: k, blocks: [B([W(.open, "A1")], 1)]))
in_("tennis", CustomWorkout(activity: .tennis, location: .outdoor, displayName: "T", blocks: [B([W(.open)], 1)]))
in_("viet", CustomWorkout(activity: S, location: .indoor, displayName: "Ngực", blocks: [B([W(.open, "Đẩy ngực thanh đòn 42,5 kg × 7"), R(.time(150, .seconds), "Nghỉ")], 3)]))
