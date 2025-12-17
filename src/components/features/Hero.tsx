import React from 'react';
import { Sparkles, ArrowRight, Play, Users, Star } from 'lucide-react';
import { Button } from '../ui/Button';

export const Hero: React.FC = () => {
    return (
        <section className="relative pt-32 pb-20 overflow-hidden">
            {/* Background cinematic effects */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-500/10 rounded-full blur-[120px] animate-pulse-slow" />
                <div className="absolute bottom-0 right-[-5%] w-[30%] h-[30%] bg-purple-500/10 rounded-full blur-[100px]" />
            </div>

            <div className="max-w-7xl mx-auto px-6 relative z-10 text-center space-y-12">
                <div className="space-y-6 max-w-4xl mx-auto">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-bold uppercase tracking-widest animate-fade-in">
                        <Sparkles className="w-3 h-3" />
                        <span>Powered by Gemini 2.0 Flash</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-display font-extrabold text-white tracking-tight leading-[1.1]">
                        What will you <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 via-blue-400 to-purple-400 px-2">Master</span> today?
                    </h1>

                    <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
                        Transform any topic into a professional-grade learning experience. From complex quantum physics to master-chef secrets — generated in seconds.
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Button size="lg" className="h-14 px-8 text-lg font-bold shadow-2xl shadow-brand-500/20 rounded-2xl group">
                        Explore Academy
                        <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Button>
                    <Button variant="secondary" size="lg" className="h-14 px-8 text-lg font-bold glass-button rounded-2xl">
                        <Play className="mr-2 w-5 h-5 fill-current" />
                        Watch Demo
                    </Button>
                </div>

                {/* Trust / Stats */}
                <div className="pt-12 flex flex-wrap items-center justify-center gap-8 md:gap-16 border-t border-white/5 opacity-60">
                    <div className="flex items-center gap-3">
                        <div className="flex -space-x-3">
                            {[1, 2, 3, 4].map(i => (
                                <div key={i} className="w-8 h-8 rounded-full border-2 border-slate-950 bg-slate-800 flex items-center justify-center text-[10px] font-bold">
                                    {String.fromCharCode(64 + i)}
                                </div>
                            ))}
                        </div>
                        <div className="text-left">
                            <div className="text-sm font-bold text-white leading-none">12.5k+</div>
                            <div className="text-[10px] text-slate-500 uppercase font-bold tracking-tighter">Graduates</div>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="flex text-yellow-500">
                            {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
                        </div>
                        <div className="text-left">
                            <div className="text-sm font-bold text-white leading-none">4.9/5</div>
                            <div className="text-[10px] text-slate-500 uppercase font-bold tracking-tighter">Satisfaction</div>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <Users className="w-5 h-5 text-brand-400" />
                        <div className="text-left">
                            <div className="text-sm font-bold text-white leading-none">Global</div>
                            <div className="text-[10px] text-slate-500 uppercase font-bold tracking-tighter">Accessibility</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
