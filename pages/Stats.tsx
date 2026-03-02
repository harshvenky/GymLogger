import React, { useEffect, useState } from 'react';
import { Layout } from '../components/Layout';
import { db } from '../services/database';
import { Workout } from '../types';
import { BarChart3, TrendingUp, SlidersHorizontal } from 'lucide-react';

export const Stats: React.FC = () => {
    const [workouts, setWorkouts] = useState<Workout[]>([]);
    const [splitCounts, setSplitCounts] = useState<Record<string, number>>({});
    const [maxCount, setMaxCount] = useState(0);

    useEffect(() => {
        const loadData = async () => {
            const allWorkouts = await db.getWorkouts();
            const oneWeekAgo = new Date();
            oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

            const recent = allWorkouts.filter(w => new Date(w.date) > oneWeekAgo);
            setWorkouts(recent);

            const counts: Record<string, number> = {
                "PUSH": 0, "PULL": 0, "LEGS": 0, "UPPER": 0, "LOWER": 0
            };

            recent.forEach(w => {
                const name = w.name.toUpperCase();
                if (name.includes("PUSH")) counts["PUSH"]++;
                else if (name.includes("PULL")) counts["PULL"]++;
                else if (name.includes("LEG")) counts["LEGS"]++;
                else if (name.includes("UPPER")) counts["UPPER"]++;
                else if (name.includes("LOWER")) counts["LOWER"]++;
            });

            setSplitCounts(counts);
            setMaxCount(Math.max(...Object.values(counts), 1));
        };
        loadData();
    }, []);

    const chartData = [
        { label: 'Push', key: 'PUSH' },
        { label: 'Pull', key: 'PULL' },
        { label: 'Legs', key: 'LEGS' },
        { label: 'Upper', key: 'UPPER' },
        { label: 'Lower', key: 'LOWER' },
    ];

    return (
        <Layout>
            {/* Header */}
            <div className="flex items-center justify-between mb-6 pt-2">
                <h1 className="text-2xl font-bold text-white">Plan</h1>
                <div className="flex gap-2">
                    <button className="bg-surface px-4 py-1.5 rounded-full text-xs font-bold border border-white/10 hover:bg-white/10 transition-colors">Optimistic</button>
                    <button className="text-gray-500 px-4 py-1.5 text-xs font-bold hover:text-white transition-colors">Realistic</button>
                </div>
            </div>

            {/* Chart Card */}
            <div className="bg-[#FACC15] rounded-[2.5rem] p-8 min-h-[400px] flex flex-col justify-between shadow-2xl mb-6 relative overflow-hidden">
                {/* Background Decoration */}
                <div className="absolute top-0 right-0 p-6 opacity-20 pointer-events-none">
                    <TrendingUp className="w-24 h-24 text-black" />
                </div>

                <div className="flex justify-between items-start mb-10 z-10">
                    <div>
                        <h2 className="text-black font-bold text-3xl mb-1">Weekly</h2>
                        <p className="text-black/60 font-medium text-sm">Workout Distribution</p>
                    </div>
                    <button className="text-black/50 hover:text-black">
                        <SlidersHorizontal className="w-6 h-6" />
                    </button>
                </div>

                {/* Chart */}
                <div className="flex items-end justify-between h-48 gap-3 z-10">
                    {chartData.map((item) => {
                        const count = splitCounts[item.key] || 0;
                        const percentage = (count / maxCount) * 100;
                        const height = percentage === 0 ? 10 : percentage;

                        return (
                            <div key={item.key} className="flex flex-col items-center flex-1 h-full justify-end group">
                                <div className="mb-2 text-xs font-bold text-black opacity-0 group-hover:opacity-100 transition-opacity">
                                    {count}
                                </div>

                                {/* Bar */}
                                <div className="w-full relative h-full flex items-end">
                                    <div
                                        className="w-full bg-white rounded-full transition-all duration-1000 ease-out shadow-sm group-hover:bg-black group-hover:text-white"
                                        style={{ height: `${height}%` }}
                                    ></div>
                                </div>

                                <div className="mt-4 text-[10px] font-bold text-black/60 uppercase tracking-wider group-hover:text-black">
                                    {item.label.substring(0, 3)}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Additional Info */}
            <div className="bg-surface border border-white/5 rounded-3xl p-6">
                <h3 className="text-gray-400 text-sm font-bold uppercase mb-4">Insights</h3>
                <p className="text-white text-sm leading-relaxed">
                    You've focused heavily on <span className="text-fin-yellow font-bold">Legs</span> this week.
                    Consider adding more <span className="text-fin-orange font-bold">Push</span> volume to balance your split.
                </p>
            </div>
        </Layout>
    );
};