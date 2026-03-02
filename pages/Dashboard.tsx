import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { db } from '../services/database';
import { Workout } from '../types';
import { format } from 'date-fns';
import {
    ArrowUp,
    ArrowDown,
    Footprints,
    Dumbbell,
    Zap,
    Activity,
    ChevronRight,
    CheckCircle2,
    Clock,
    Flame
} from 'lucide-react';

export const Dashboard: React.FC = () => {
    const navigate = useNavigate();
    const [workouts, setWorkouts] = useState<Workout[]>([]);

    useEffect(() => {
        loadWorkouts();
    }, []);

    const loadWorkouts = async () => {
        const data = await db.getWorkouts();
        setWorkouts(data);
    };

    const handleStartSplit = async (name: string) => {
        const newWorkout = await db.createWorkout(name);
        navigate(`/workout/${newWorkout.id}`);
    };

    const splits = [
        { name: "PUSH", icon: ArrowUp, bg: 'bg-fin-orange', text: 'text-white', sub: 'Chest, Shoulders, Triceps' },
        { name: "PULL", icon: ArrowDown, bg: 'bg-[#ff9f63]', text: 'text-white', sub: 'Back, Biceps' },
        { name: "LEGS", icon: Footprints, bg: 'bg-fin-yellow', text: 'text-black', sub: 'Quads, Hams, Calves' },
        { name: "FULL BODY", icon: Zap, bg: 'bg-[#fde047]', text: 'text-black', sub: 'Compound Movements' },
    ];

    return (
        <Layout>

            {/* Splits Section */}
            <div className="mb-6">
                <div className="flex items-center justify-between mb-3 px-2">
                    <h2 className="text-sm font-medium text-gray-400 uppercase tracking-wider">Start Workout</h2>
                </div>
                <div className="grid grid-cols-1 gap-3">
                    {splits.map((split, i) => (
                        <button
                            key={split.name}
                            onClick={() => handleStartSplit(split.name)}
                            className={`w-full text-left p-5 rounded-3xl ${split.bg} hover:brightness-110 active:scale-[0.99] transition-all flex items-center justify-between group shadow-lg`}
                        >
                            <div className="flex items-center gap-4">
                                <div className={`w-10 h-10 rounded-full bg-white/20 flex items-center justify-center ${split.text}`}>
                                    <split.icon className="w-5 h-5" strokeWidth={3} />
                                </div>
                                <div>
                                    <h3 className={`font-bold text-lg ${split.text}`}>{split.name}</h3>
                                    <p className={`text-xs opacity-80 font-medium ${split.text}`}>{split.sub}</p>
                                </div>
                            </div>
                            <ChevronRight className={`w-5 h-5 ${split.text} opacity-50 group-hover:translate-x-1 transition-transform`} />
                        </button>
                    ))}
                </div>
            </div>

            {/* Stats Section */}
            <div className="bg-surface border border-white/5 rounded-3xl p-6 mb-6">
                <div className="flex justify-between items-start mb-6">
                    <h3 className="text-white font-medium">Overview</h3>
                    <span className="text-xs text-gray-500">Lifetime</span>
                </div>
                <div className="grid grid-cols-3 gap-4">
                    <div className="bg-[#FF6B4A] rounded-2xl p-4 flex flex-col items-center text-center">
                        <span className="text-2xl font-bold text-white mb-1">{workouts.length}</span>
                        <span className="text-[10px] text-white/80 font-medium uppercase">Workouts</span>
                    </div>
                    <div className="bg-[#FACC15] rounded-2xl p-4 flex flex-col items-center text-center">
                        <span className="text-2xl font-bold text-black mb-1">
                            {workouts.length > 0 ? Math.floor(workouts.reduce((a, b) => a + b.duration, 0) / 60 / workouts.length) : 0}
                        </span>
                        <span className="text-[10px] text-black/70 font-bold uppercase">Avg Mins</span>
                    </div>
                    <div className="bg-[#E6E2D6] rounded-2xl p-4 flex flex-col items-center text-center">
                        <span className="text-2xl font-bold text-fin-text-dark mb-1">
                            {Math.floor(workouts.length * 1.5)}k
                        </span>
                        <span className="text-[10px] text-fin-text-dark/70 font-bold uppercase">Volume</span>
                    </div>
                </div>
            </div>

            {/* History Button */}
            <button
                onClick={() => navigate('/history')}
                className="w-full bg-fin-beige rounded-3xl p-6 mb-8 flex justify-between items-center group active:scale-[0.99] transition-all shadow-lg"
            >
                <div className="flex items-center gap-4">
                    <div className="bg-[#facc15] p-3 rounded-2xl text-black">
                        <Clock className="w-6 h-6" />
                    </div>
                    <div className="text-left">
                        <h3 className="text-fin-text-dark font-bold text-lg">Recent Logs</h3>
                        <p className="text-fin-text-dark/70 text-xs font-medium">View your workout history</p>
                    </div>
                </div>
                <ChevronRight className="w-6 h-6 text-fin-text-dark/40 group-hover:translate-x-1 transition-transform" />
            </button>

        </Layout>
    );
};