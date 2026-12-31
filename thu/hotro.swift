import HealthKit
import WorkoutKit
for (t, a) in [("Khác", HKWorkoutActivityType.other), ("Thể lực truyền thống", .traditionalStrengthTraining), ("Thể lực chức năng", .functionalStrengthTraining), ("Core", .coreTraining), ("Tim mạch hỗn hợp", .mixedCardio), ("HIIT", .highIntensityIntervalTraining), ("Quần vợt", .tennis)] { print("HO TRO", t, a.rawValue, CustomWorkout.supportsActivity(a), CustomWorkout.supportsGoal(.open, activity: a, location: .indoor), CustomWorkout.supportsGoal(.time(60, .seconds), activity: a, location: .indoor)) }
