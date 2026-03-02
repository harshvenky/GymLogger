import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { ExerciseCard } from '../components/ExerciseCard';
import { ExerciseModal } from '../components/ExerciseModal';
import { db } from '../services/database';
import { Workout, Exercise, WorkoutSet } from '../types';
import { Plus, Timer, ChevronLeft, Check } from 'lucide-react';

export const ActiveWorkout: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const workoutId = parseInt(id || '0');

  const [workout, setWorkout] = useState<Workout | null>(null);
  const [activeExercises, setActiveExercises] = useState<Exercise[]>([]);
  const [sets, setSets] = useState<WorkoutSet[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    if (!workoutId) return;

    const loadData = async () => {
      const workouts = await db.getWorkouts();
      const w = workouts.find(x => x.id === workoutId);
      if (w) setWorkout(w);

      const existingSets = await db.getSetsForWorkout(workoutId);
      setSets(existingSets);

      if (existingSets.length > 0) {
        const uniqueExerciseIds = Array.from(new Set(existingSets.map(s => s.exercise_id)));
        const allExercises = await db.getExercises();
        const exercisesInWorkout = uniqueExerciseIds
            .map(id => allExercises.find(e => e.id === id))
            .filter((e): e is Exercise => !!e);
        setActiveExercises(exercisesInWorkout);
      }
    };
    loadData();
  }, [workoutId]);

  useEffect(() => {
    const timer = setInterval(() => {
      setDuration(d => d + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleAddExercise = (exercise: Exercise) => {
    if (!activeExercises.find(e => e.id === exercise.id)) {
      setActiveExercises(prev => [...prev, exercise]);
    }
  };

  const handleSetAdded = (newSet: WorkoutSet) => {
    setSets(prev => [...prev, newSet]);
  };

  const handleFinish = async () => {
    if (!workout) return;
    await db.finishWorkout(workoutId, duration);
    navigate('/');
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  if (!workout) return <div className="p-10 text-center font-mono animate-pulse">Loading...</div>;

  return (
    <Layout 
        showBottomNav={false}
        headerContent={
            <div className="pt-8 px-6 pb-6 flex items-center justify-between">
                <button onClick={() => navigate('/')} className="w-10 h-10 bg-surface rounded-full shadow-soft flex items-center justify-center text-white border border-white/5">
                    <ChevronLeft className="w-6 h-6" />
                </button>
                <div className="flex flex-col items-center">
                    <span className="text-xs font-bold text-fin-orange bg-fin-orange/10 px-3 py-1 rounded-full flex items-center gap-1 border border-fin-orange/20">
                        <Timer className="w-3 h-3" />
                        {formatTime(duration)}
                    </span>
                    <h1 className="text-xl font-bold mt-2 text-white">{workout.name}</h1>
                </div>
                <div className="w-10" /> 
            </div>
        }
    >
      <div className="pb-24 flex flex-col gap-4">
        {/* Dynamic Exercise List */}
        {activeExercises.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 opacity-60">
                <div className="w-20 h-20 bg-surface rounded-full shadow-glow flex items-center justify-center mb-6 text-gray-500 border border-white/5">
                    <Plus className="w-10 h-10" />
                </div>
                <p className="font-bold text-gray-400">Add an exercise to start</p>
            </div>
        ) : (
            activeExercises.map(ex => (
                <ExerciseCard 
                    key={ex.id}
                    exercise={ex}
                    workoutId={workoutId}
                    sets={sets.filter(s => s.exercise_id === ex.id)}
                    onSetAdded={handleSetAdded}
                    onRemoveExercise={() => {
                        setActiveExercises(prev => prev.filter(e => e.id !== ex.id));
                    }}
                />
            ))
        )}

        {/* Add Exercise Button */}
        <button
          onClick={() => setIsModalOpen(true)}
          className="w-full py-4 rounded-2xl border-2 border-dashed border-white/10 text-gray-400 font-bold hover:bg-surface hover:border-fin-orange/50 hover:text-fin-orange hover:shadow-glow transition-all flex items-center justify-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Add Exercise
        </button>
      </div>

      {/* Sticky Bottom Actions */}
      <div className="fixed bottom-0 left-0 right-0 p-6 flex justify-center z-50 pointer-events-none">
          <div className="w-full max-w-md pointer-events-auto">
            <button 
                onClick={handleFinish}
                className="w-full bg-fin-orange text-black font-bold text-lg py-4 rounded-2xl shadow-glow hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
            >
                <Check className="w-5 h-5" />
                Finish Workout
            </button>
          </div>
      </div>

      <ExerciseModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSelect={handleAddExercise}
      />
    </Layout>
  );
};