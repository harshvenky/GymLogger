import React, { useState, useEffect, useRef } from 'react';
import { Exercise, WorkoutSet } from '../types';
import { db } from '../services/database';
import { Plus, X, ArrowUpRight } from 'lucide-react';

interface ExerciseCardProps {
  exercise: Exercise;
  workoutId: number;
  sets: WorkoutSet[];
  onSetAdded: (set: WorkoutSet) => void;
  onRemoveExercise: () => void;
}

export const ExerciseCard: React.FC<ExerciseCardProps> = ({ 
  exercise, 
  workoutId,
  sets,
  onSetAdded,
  onRemoveExercise
}) => {
  const [weight, setWeight] = useState<string>('');
  const [reps, setReps] = useState<string>('');
  const [history, setHistory] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  
  const weightInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const loadHistory = async () => {
      const lastSet = await db.getLastPerformedSet(exercise.id, workoutId);
      if (lastSet) {
        setHistory(`${lastSet.weight}kg × ${lastSet.reps}`);
      } else {
        setHistory(null);
      }
      
      if (lastSet && sets.length === 0) {
          setWeight(lastSet.weight.toString());
      } else if (sets.length > 0) {
          setWeight(sets[sets.length - 1].weight.toString());
      }
    };
    loadHistory();
  }, [exercise.id, workoutId, sets.length]);

  const handleAddSet = async () => {
    if (!weight || !reps) return;
    setIsSaving(true);
    try {
        const newSet = await db.addSet(
            workoutId, 
            exercise.id, 
            parseFloat(weight), 
            parseInt(reps), 
            sets.length + 1
        );
        onSetAdded(newSet);
        setReps(''); 
    } finally {
        setIsSaving(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
      if (e.key === 'Enter') handleAddSet();
  }

  return (
    <div className="bg-fin-card-dark border border-white/5 rounded-3xl overflow-hidden mb-4">
      
      {/* Header */}
      <div className="p-5 pb-3 flex justify-between items-start">
        <div>
            <h3 className="text-lg font-bold text-white tracking-tight">{exercise.name}</h3>
            {history ? (
                <div className="flex items-center gap-1.5 text-xs font-semibold text-fin-yellow mt-1 bg-fin-yellow/10 inline-block px-2 py-0.5 rounded-md">
                    <ArrowUpRight className="w-3 h-3" />
                    Last: {history}
                </div>
            ) : (
                <div className="text-xs font-medium text-gray-500 mt-1">New Exercise</div>
            )}
        </div>
        <button onClick={onRemoveExercise} className="text-gray-600 hover:text-red-500 hover:bg-white/5 p-2 rounded-full transition-colors -mr-2 -mt-2">
            <X className="w-5 h-5" />
        </button>
      </div>

      {/* Sets List */}
      <div className="px-5 space-y-2 mb-4">
        {sets.length > 0 ? (
            sets.map((set, index) => (
            <div key={set.id} className="flex items-center justify-between text-sm py-2 border-b border-dashed border-white/10 last:border-0 animate-slide-in-right">
                <span className="font-mono font-medium text-gray-600 text-xs w-6">#{index + 1}</span>
                <div className="flex gap-6 font-mono font-bold text-white text-base">
                    <span className="flex items-baseline gap-1">
                        {set.weight}<span className="text-xs font-sans font-medium text-gray-500">kg</span>
                    </span>
                    <span className="flex items-baseline gap-1">
                        {set.reps}<span className="text-xs font-sans font-medium text-gray-500">reps</span>
                    </span>
                </div>
            </div>
            ))
        ) : (
             <div className="py-2 text-xs text-center text-gray-600 italic">No sets added</div>
        )}
      </div>

      {/* Input Footer */}
      <div className="p-3 bg-black/20 m-2 rounded-2xl flex gap-2">
        
        {/* Weight Input */}
        <div className="flex-1 relative bg-white/5 rounded-xl shadow-sm border border-transparent focus-within:border-fin-orange/50 transition-all">
            <input
                ref={weightInputRef}
                type="number"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder="0"
                className="w-full h-12 text-center text-xl font-bold text-white placeholder:text-gray-700 focus:outline-none bg-transparent rounded-xl"
            />
            <span className="absolute bottom-1 left-0 right-0 text-center text-[10px] font-bold text-gray-600 uppercase tracking-wider pointer-events-none">Weight</span>
        </div>

        {/* Reps Input */}
        <div className="flex-1 relative bg-white/5 rounded-xl shadow-sm border border-transparent focus-within:border-fin-orange/50 transition-all">
            <input
                type="number"
                value={reps}
                onChange={(e) => setReps(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="0"
                className="w-full h-12 text-center text-xl font-bold text-white placeholder:text-gray-700 focus:outline-none bg-transparent rounded-xl"
            />
             <span className="absolute bottom-1 left-0 right-0 text-center text-[10px] font-bold text-gray-600 uppercase tracking-wider pointer-events-none">Reps</span>
        </div>

        {/* Add Button */}
        <button 
            onClick={handleAddSet}
            disabled={!weight || !reps || isSaving}
            className="w-14 h-14 bg-fin-orange text-white rounded-xl flex items-center justify-center hover:scale-105 active:scale-95 shadow-lg disabled:opacity-50 disabled:shadow-none disabled:scale-100 transition-all"
        >
            <Plus className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};