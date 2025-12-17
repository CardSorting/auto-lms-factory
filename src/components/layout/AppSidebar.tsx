import React from 'react';
import {
    LayoutDashboard,
    Compass,
    BookOpenCheck,
    Trophy,
    Settings,
    MessageSquare,
    BrainCircuit,
    LogOut,
    Menu,
    X
} from 'lucide-react';

interface AppSidebarProps {
    activeTab: string;
    onTabChange: (tab: string) => void;
}

export const AppSidebar: React.FC<AppSidebarProps> = ({ activeTab, onTabChange }) => {
    const [isOpen, setIsOpen] = React.useState(true);

    const menuItems = [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, color: 'text-blue-400' },
        { id: 'catalog', label: 'Catalog', icon: Compass, color: 'text-purple-400' },
        { id: 'my-learning', label: 'My Learning', icon: BookOpenCheck, color: 'text-green-400' },
        { id: 'community', label: 'Community', icon: MessageSquare, color: 'text-orange-400' },
        { id: 'leaderboard', label: 'Leaderboard', icon: Trophy, color: 'text-yellow-400' },
    ];

    return (
        <aside
            className={`fixed left-0 top-0 h-screen z-50 transition-all duration-300 ${isOpen ? 'w-64' : 'w-20'
                } bg-slate-950/80 backdrop-blur-2xl border-r border-white/5 flex flex-col`}
        >
            {/* Logo Section */}
            <div className="h-16 flex items-center px-6 border-b border-white/5">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-brand-500 flex items-center justify-center shadow-lg shadow-brand-500/20">
                        <BrainCircuit className="w-5 h-5 text-white" />
                    </div>
                    {isOpen && (
                        <span className="text-sm font-display font-black tracking-tighter text-white uppercase">
                            AutoLMS
                        </span>
                    )}
                </div>
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="ml-auto p-1.5 hover:bg-white/5 rounded-lg text-slate-500 transition-colors"
                >
                    {isOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
                </button>
            </div>

            {/* User Profile Mini */}
            <div className="p-4 border-b border-white/5">
                <div className={`flex items-center gap-3 p-2 rounded-xl bg-white/5 border border-white/5 ${!isOpen && 'justify-center'}`}>
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center text-white font-bold border border-white/20">
                        JD
                    </div>
                    {isOpen && (
                        <div className="flex-1 min-w-0 text-left">
                            <div className="text-sm font-bold text-white truncate">John Doe</div>
                            <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Lvl 12 Scholar</div>
                        </div>
                    )}
                </div>
            </div>

            {/* Menu Sections */}
            <nav className="flex-1 overflow-y-auto pt-6 px-3 space-y-1">
                {menuItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => onTabChange(item.id)}
                        className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all group ${activeTab === item.id
                            ? 'bg-brand-500/10 text-brand-400 border border-brand-500/20 shadow-lg shadow-brand-500/5'
                            : 'text-slate-400 hover:bg-white/5 hover:text-white border border-transparent'
                            } ${!isOpen && 'justify-center'}`}
                    >
                        <item.icon className={`w-5 h-5 flex-shrink-0 transition-transform group-hover:scale-110 ${activeTab === item.id ? 'text-brand-400' : 'text-slate-500 group-hover:text-slate-300'}`} />
                        {isOpen && (
                            <>
                                <span className="text-sm font-medium flex-1 text-left">{item.label}</span>
                                {activeTab === item.id && (
                                    <div className="w-1 h-4 rounded-full bg-brand-500" />
                                )}
                            </>
                        )}
                    </button>
                ))}
            </nav>

            {/* Bottom Section */}
            <div className="mt-auto p-4 border-t border-white/5 space-y-2">
                <button
                    onClick={() => onTabChange('settings')}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-500 hover:bg-white/5 hover:text-slate-300 transition-all ${!isOpen && 'justify-center'}`}
                >
                    <Settings className="w-5 h-5 flex-shrink-0" />
                    {isOpen && <span className="text-sm font-medium text-left">Settings</span>}
                </button>
                <button
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-red-400/70 hover:bg-red-500/10 hover:text-red-400 transition-all ${!isOpen && 'justify-center'}`}
                >
                    <LogOut className="w-5 h-5 flex-shrink-0" />
                    {isOpen && <span className="text-sm font-medium text-left">Log out</span>}
                </button>
            </div>
        </aside>
    );
};
