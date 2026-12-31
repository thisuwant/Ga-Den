import HealthKit
import WorkoutKit
for (t, r) in [("tennis", 48), ("caulong", 4), ("pickle", 79), ("bongban", 47), ("bongda", 41), ("bongro", 6), ("chay", 37), ("khac", 3000)] { let a = HKWorkoutActivityType(rawValue: UInt(r))!; for l in [HKWorkoutSessionLocationType.outdoor, .indoor, .unknown] { print("HO TRO", t, r, l.rawValue, CustomWorkout.supportsActivity(a), CustomWorkout.supportsGoal(.open, activity: a, location: l), CustomWorkout.supportsGoal(.time(35, .seconds), activity: a, location: l)) } }
