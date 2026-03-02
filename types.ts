export interface Exercise {
  id: number;
  name: string;
  muscle_group: string;
}

export interface Workout {
  id: number;
  date: string; // ISO String
  name: string;
  duration: number; // Seconds
}

export interface WorkoutSet {
  id: number;
  workout_id: number;
  exercise_id: number;
  weight: number;
  reps: number;
  set_order: number;
}

export interface ExerciseStats {
  lastWeight: number;
  lastReps: number;
  date: string;
}