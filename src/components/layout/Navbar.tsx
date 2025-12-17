import React from 'react';
import { Search, Bell, Zap, Menu } from 'lucide-react';

export const Navbar: React.FC = () => {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-white/5 px-6 py-4">
            <div className="max-w-7xl mx-auto flex items-center justify-between gap-8">
                {/* Logo */}
                <div className="flex items-center gap-2 group cursor-pointer">
                    <div className="w-10 h-10 bg-brand-500 rounded-xl flex items-center justify-center shadow-lg shadow-brand-500/20 group-hover:scale-110 transition-transform">
                        <Zap className="w-6 h-6 text-white fill-current" />
                    </div>
                    <div>
                        <span className="text-xl font-display font-bold text-white tracking-tight">MEOW<span className="text-brand-400">ACC</span></span>
                        <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-none">Learning Portal</div>
                    </div>
                </div>

                {/* Search Bar */}
                <div className="hidden md:flex flex-1 max-w-xl relative group">
                    <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-brand-400 transition-colors" />
                    <input
                        type="text"
                        placeholder="Search your knowledge base..."
                        className="w-full bg-slate-900/50 border border-white/5 rounded-full py-2.5 pl-11 pr-4 text-sm focus:outline-none focus:border-brand-500/50 focus:ring-4 focus:ring-brand-500/10 transition-all text-slate-200"
                    />
                </div>

                {/* Right Side */}
                <div className="flex items-center gap-4">
                    <button className="p-2.5 rounded-xl hover:bg-white/5 text-slate-400 transition-colors relative">
                        <Bell className="w-5 h-5" />
                        <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-brand-500 rounded-full border-2 border-slate-950" />
                    </button>

                    <div className="h-8 w-[1px] bg-white/5 mx-2" />

                    <button className="flex items-center gap-3 p-1 pr-3 rounded-full hover:bg-white/5 transition-colors group">
                        <div className="w-8 h-8 rounded-full bg-slate-800 border border-white/10 flex items-center justify-center text-xs font-bold text-slate-300">
                            JD
                        </div>
                        <span className="text-sm font-medium text-slate-400 group-hover:text-white transition-colors">Jane Doe</span>
                    </button>

                    <button className="md:hidden p-2 rounded-lg hover:bg-white/5 text-slate-400">
                        <Menu className="w-6 h-6" />
                    </button>
                </div>
            </div>
        </nav>
    );
};
