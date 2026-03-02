import React, { useState, useEffect } from 'react';
import { Exercise } from '../types';
import { db } from '../services/database';
import { X, Search, ChevronRight } from 'lucide-react';

interface ExerciseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (exercise: Exercise) => void;
}

export const ExerciseModal: React.FC<ExerciseModalProps> = ({ isOpen, onClose, onSelect }) => {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (isOpen) {
      loadExercises();
    }
  }, [isOpen]);

  const loadExercises = async () => {
    const data = await db.getExercises();
    setExercises(data);
  };

  const handleCreate = async () => {
    if (!search.trim()) return;
    const newEx = await db.createExercise(search.trim());
    onSelect(newEx);
    setSearch('');
    onClose();
  };

  const filtered = exercises.filter(e => 
    e.name.toLowerCase().includes(search.toLowerCase())
  );

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-white animate-slide-up">
      
      {/* Header */}
      <div className="pt-8 pb-4 px-6 flex items-center justify-between border-b-2 border-black bg-white">
        <h2 className="text-2xl font-black uppercase tracking-tighter">Library</h2>
        <button onClick={onClose} className="p-2 border-2 border-black rounded-lg hover:bg-black hover:text-white transition-colors">
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Search */}
      <div className="p-6 pb-2">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-textMuted" />
            <input
              autoFocus
              className="w-full bg-surface border-2 border-border focus:border-black rounded-xl py-4 pl-12 pr-4 text-lg font-bold placeholder:text-textLight focus:outline-none transition-colors"
              placeholder="SEARCH EXERCISE..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto p-6 pt-2">
        {filtered.length > 0 ? (
            <div className="grid gap-3">
                {filtered.map(ex => (
                    <button
                        key={ex.id}
                        onClick={() => {
                            onSelect(ex);
                            onClose();
                            setSearch('');
                        }}
                        className="w-full text-left p-4 rounded-xl border border-border hover:border-black hover:bg-surface transition-all flex justify-between items-center group"
                    >
                        <div>
                            <div className="font-bold text-lg text-black">{ex.name}</div>
                            <div className="text-xs font-mono text-textMuted uppercase mt-1">{ex.muscle_group}</div>
                        </div>
                        <ChevronRight className="w-5 h-5 text-textMuted group-hover:text-black group-hover:translate-x-1 transition-all" />
                    </button>
                ))}
            </div>
        ) : (
            <div className="mt-8 flex flex-col items-center">
                <p className="text-textMuted font-mono mb-6">NO RESULTS FOUND</p>
                <button 
                    onClick={handleCreate}
                    className="w-full py-4 rounded-xl bg-black text-white font-bold text-lg hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                    CREATE "{search}"
                </button>
            </div>
        )}
      </div>
    </div>
  );
};