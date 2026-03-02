import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { db } from '../services/database';
import { Workout } from '../types';
import { format } from 'date-fns';
import { CheckCircle2, ArrowLeft } from 'lucide-react';

export const History: React.FC = () => {
    const navigate = useNavigate();
    const [workouts, setWorkouts] = useState<Workout[]>([]);

    useEffect(() => {
        loadWorkouts();
    }, []);

    const loadWorkouts = async () => {
        const data = await db.getWorkouts();
        setWorkouts(data);
    };

    return (
        <Layout headerContent={
            <div className="px-6 py-4 flex items-center gap-4 border-b border-white/5 bg-background sticky top-0 z-30">
                <button onClick={() => navigate(-1)} className="p-2 -ml-2 hover:bg-white/5 rounded-full transition-colors">
                    <ArrowLeft className="w-6 h-6" />
                </button>
                <h2 className="text-xl font-bold">All Logs</h2>
            </div>
        }>
            <div className="pt-2 space-y-3">
                {workouts.length === 0 ? (
                    <div className="py-12 text-center text-white/50">No history yet</div>
                ) : (
                    workouts.map(workout => (
                        <div key={workout.id} className="bg-surface border border-white/5 p-4 rounded-2xl flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="bg-[#facc15] p-2 rounded-xl text-black">
                                    <CheckCircle2 className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-white font-bold text-lg">{workout.name}</p>
                                    <p className="text-white/60 text-xs font-medium">{format(new Date(workout.date), 'MMM dd, yyyy h:mm a')}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-xs font-bold bg-white/10 px-3 py-1.5 rounded-lg text-white">
                                    {workout.duration > 0 ? `${Math.floor(workout.duration / 60)}m` : '-'}
                                </span>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </Layout>
    );
};
