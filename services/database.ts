import { Exercise, Workout, WorkoutSet, ExerciseStats } from '../types';

// Keys for LocalStorage
const STORAGE_KEYS = {
  EXERCISES: 'gymlog_exercises',
  WORKOUTS: 'gymlog_workouts',
  SETS: 'gymlog_sets',
};

// Initial Seed Data
const DEFAULT_EXERCISES: Omit<Exercise, 'id'>[] = [
  { name: 'Bench Press', muscle_group: 'Chest' },
  { name: 'Squat', muscle_group: 'Legs' },
  { name: 'Deadlift', muscle_group: 'Back' },
  { name: 'Overhead Press', muscle_group: 'Shoulders' },
  { name: 'Pull Up', muscle_group: 'Back' },
  { name: 'Dumbbell Curl', muscle_group: 'Biceps' },
  { name: 'Tricep Extension', muscle_group: 'Triceps' },
];

class DatabaseService {
  constructor() {
    this.init();
  }

  private init() {
    if (!localStorage.getItem(STORAGE_KEYS.EXERCISES)) {
      const exercises = DEFAULT_EXERCISES.map((ex, index) => ({ ...ex, id: index + 1 }));
      localStorage.setItem(STORAGE_KEYS.EXERCISES, JSON.stringify(exercises));
    }
    if (!localStorage.getItem(STORAGE_KEYS.WORKOUTS)) {
      localStorage.setItem(STORAGE_KEYS.WORKOUTS, JSON.stringify([]));
    }
    if (!localStorage.getItem(STORAGE_KEYS.SETS)) {
      localStorage.setItem(STORAGE_KEYS.SETS, JSON.stringify([]));
    }
  }

  // --- Helpers ---
  private getList<T>(key: string): T[] {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  }

  private saveList<T>(key: string, list: T[]) {
    localStorage.setItem(key, JSON.stringify(list));
  }

  private generateId(): number {
    return Date.now() + Math.floor(Math.random() * 1000);
  }

  // --- Exercises ---
  async getExercises(): Promise<Exercise[]> {
    return this.getList<Exercise>(STORAGE_KEYS.EXERCISES);
  }

  async createExercise(name: string, muscle_group: string = 'General'): Promise<Exercise> {
    const list = this.getList<Exercise>(STORAGE_KEYS.EXERCISES);
    const newExercise: Exercise = {
      id: this.generateId(),
      name,
      muscle_group,
    };
    list.push(newExercise);
    this.saveList(STORAGE_KEYS.EXERCISES, list);
    return newExercise;
  }

  // --- Workouts ---
  async getWorkouts(): Promise<Workout[]> {
    const workouts = this.getList<Workout>(STORAGE_KEYS.WORKOUTS);
    // Return in reverse chronological order
    return workouts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }

  async createWorkout(name: string): Promise<Workout> {
    const list = this.getList<Workout>(STORAGE_KEYS.WORKOUTS);
    const newWorkout: Workout = {
      id: this.generateId(),
      date: new Date().toISOString(),
      name,
      duration: 0,
    };
    list.push(newWorkout);
    this.saveList(STORAGE_KEYS.WORKOUTS, list);
    return newWorkout;
  }

  async deleteWorkout(id: number): Promise<void> {
    let workouts = this.getList<Workout>(STORAGE_KEYS.WORKOUTS);
    workouts = workouts.filter(w => w.id !== id);
    this.saveList(STORAGE_KEYS.WORKOUTS, workouts);

    // Cascade delete sets
    let sets = this.getList<WorkoutSet>(STORAGE_KEYS.SETS);
    sets = sets.filter(s => s.workout_id !== id);
    this.saveList(STORAGE_KEYS.SETS, sets);
  }

  async finishWorkout(id: number, duration: number): Promise<void> {
    const workouts = this.getList<Workout>(STORAGE_KEYS.WORKOUTS);
    const index = workouts.findIndex(w => w.id === id);
    if (index !== -1) {
      workouts[index].duration = duration;
      this.saveList(STORAGE_KEYS.WORKOUTS, workouts);
    }
  }

  // --- Sets ---
  async addSet(workoutId: number, exerciseId: number, weight: number, reps: number, order: number): Promise<WorkoutSet> {
    const list = this.getList<WorkoutSet>(STORAGE_KEYS.SETS);
    const newSet: WorkoutSet = {
      id: this.generateId(),
      workout_id: workoutId,
      exercise_id: exerciseId,
      weight,
      reps,
      set_order: order,
    };
    list.push(newSet);
    this.saveList(STORAGE_KEYS.SETS, list);
    return newSet;
  }

  async getSetsForWorkout(workoutId: number): Promise<WorkoutSet[]> {
    const list = this.getList<WorkoutSet>(STORAGE_KEYS.SETS);
    return list.filter(s => s.workout_id === workoutId).sort((a, b) => a.set_order - b.set_order);
  }

  // --- Previous Stats Query ---
  async getLastPerformedSet(exerciseId: number, excludeWorkoutId?: number): Promise<WorkoutSet | null> {
    const allSets = this.getList<WorkoutSet>(STORAGE_KEYS.SETS);

    // Filter by exercise
    let relevantSets = allSets.filter(s => s.exercise_id === exerciseId);

    if (excludeWorkoutId) {
      relevantSets = relevantSets.filter(s => s.workout_id !== excludeWorkoutId);
    }

    relevantSets.sort((a, b) => b.id - a.id);

    return relevantSets.length > 0 ? relevantSets[0] : null;
  }
}

export const db = new DatabaseService();