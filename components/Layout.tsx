import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Home, PieChart, User, Settings, Search, Bell } from 'lucide-react';
import { InstallPrompt } from './InstallPrompt';

interface LayoutProps {
    children: React.ReactNode;
    headerContent?: React.ReactNode;
    showBottomNav?: boolean;
}

export const Layout: React.FC<LayoutProps> = ({ children, headerContent, showBottomNav = true }) => {
    const navigate = useNavigate();
    const location = useLocation();

    const isActive = (path: string) => location.pathname === path;

    return (
        <div className="h-[100dvh] bg-background flex justify-center font-sans text-primary selection:bg-fin-orange selection:text-white overflow-hidden">
            <div className="w-full max-w-md bg-background h-[100dvh] relative flex flex-col shadow-2xl overflow-hidden border-x border-white/5">

                <InstallPrompt />

                {/* Header */}
                <div className="pt-6 px-6 pb-2 flex items-center justify-between z-20 bg-background/95 backdrop-blur-sm sticky top-0">
                    <h1 className="text-xl font-bold tracking-tight">GymLog</h1>
                    <div className="flex items-center gap-4">
                        <div className="relative">
                            <div className="absolute top-0 right-0 w-2 h-2 bg-fin-orange rounded-full border-2 border-background"></div>
                            <Bell className="w-5 h-5 text-gray-400" />
                        </div>
                        <div className="w-8 h-8 rounded-full bg-gray-800 border border-gray-700 overflow-hidden">
                            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" />
                        </div>
                    </div>
                </div>
                <div className="px-6 pb-4 pt-2 sticky top-14 z-20 bg-background/95 backdrop-blur-sm">
                    <div className="bg-surface rounded-full h-10 flex items-center px-4 border border-white/5">
                        <Search className="w-4 h-4 text-gray-500 mr-2" />
                        <input
                            type="text"
                            placeholder="Search workouts..."
                            className="bg-transparent border-none outline-none text-sm text-white placeholder:text-gray-600 w-full"
                        />
                    </div>
                </div>

                {/* Content */}
                <div className="relative z-10 flex-1 flex flex-col h-full overflow-y-auto no-scrollbar pt-2">
                    {headerContent}
                    <main className="flex-1 px-4 pb-32">
                        {children}
                    </main>
                </div>

                {/* Bottom Navigation */}
                {showBottomNav && (
                    <div className="absolute bottom-6 left-6 right-6 bg-[#1a1a1a] border border-white/10 h-16 rounded-full flex justify-between items-center px-8 z-40 shadow-2xl">
                        <button
                            onClick={() => navigate('/')}
                            className={`transition-all duration-300 ${isActive('/') ? 'text-fin-orange scale-110' : 'text-gray-500 hover:text-gray-300'}`}
                        >
                            <Home className="w-5 h-5" strokeWidth={isActive('/') ? 3 : 2} />
                        </button>

                        <button
                            onClick={() => navigate('/stats')}
                            className={`transition-all duration-300 ${isActive('/stats') ? 'text-fin-yellow scale-110' : 'text-gray-500 hover:text-gray-300'}`}
                        >
                            <PieChart className="w-5 h-5" strokeWidth={isActive('/stats') ? 3 : 2} />
                        </button>

                        <button className="text-gray-500 hover:text-gray-300">
                            <User className="w-5 h-5" />
                        </button>

                        <button className="text-gray-500 hover:text-gray-300">
                            <Settings className="w-5 h-5" />
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};