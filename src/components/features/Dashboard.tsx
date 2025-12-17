import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { Brain, Sparkles, Zap, Plus, Search, Filter, History, BookOpen, GraduationCap, LayoutGrid, List, Users } from 'lucide-react';
import type { Course } from '../../types';
import type { UserStats } from '../../hooks/useUserStats';
import { CourseCard } from '../ui/CourseCard';
import { Hero } from './Hero';
import { Navbar } from '../layout/Navbar';

interface DashboardProps {
    onGenerate: (topic: string, audience: string, aesthetic: any) => Promise<void>;
    isGenerating: boolean;
    courses: Course[];
    stats: UserStats;
    onSelectCourse: (id: string) => void;
    onDeleteCourse: (id: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
    onGenerate,
    isGenerating,
    courses,
    stats,
    onSelectCourse,
    onDeleteCourse
}) => {
    const [topic, setTopic] = useState('');
    const [audience, setAudience] = useState('');
    const [aesthetic, setAesthetic] = useState<'general' | 'elementary' | 'professional' | 'academic'>('general');
    const [showCreate, setShowCreate] = useState(false);
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
    const [selectedCategory, setSelectedCategory] = useState<string>('All');

    const categories = ['All', ...new Set(courses.map(c => c.category))];

    const filteredCourses = selectedCategory === 'All'
        ? courses
        : courses.filter(c => c.category === selectedCategory);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!topic || !audience) return;
        await onGenerate(topic, audience, aesthetic);
        setShowCreate(false);
        setTopic('');
        setAudience('');
        setAesthetic('general');
    };

    const inProgressCourses = courses.filter(c => {
        const total = c.modules.reduce((acc, m) => acc + m.lessons.length, 0);
        const completed = c.modules.reduce((acc, m) => acc + m.lessons.filter(l => l.completed).length, 0);
        return completed > 0 && completed < total;
    });

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-brand-500/30">
            <Navbar />

            <main className="flex-1 overflow-x-hidden pt-16">
                <Hero />

                <div className="max-w-7xl mx-auto px-6 space-y-24 pb-32">

                    {/* Quick Stats / Achievements */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 -mt-10 relative z-20">
                        {[
                            { label: "Courses Started", value: stats.coursesStarted, icon: BookOpen, color: "text-blue-400" },
                            { label: "Lessons Finished", value: stats.lessonsFinished, icon: GraduationCap, color: "text-green-400" },
                            { label: "Hours Learned", value: Math.round(stats.lessonsFinished * 15 / 60), icon: History, color: "text-purple-400" },
                            { label: "XP Points", value: stats.xp, icon: Zap, color: "text-yellow-400" }
                        ].map((stat, i) => {
                            const Icon = stat.icon;
                            return (
                                <Card key={i} className="glass-panel p-6 border-white/5 hover:border-white/10 transition-colors group">
                                    <div className="flex items-center gap-4">
                                        <div className={`w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center ${stat.color} group-hover:scale-110 transition-transform`}>
                                            <Icon className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <div className="text-2xl font-display font-extrabold text-white">{stat.value}</div>
                                            <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">{stat.label}</div>
                                        </div>
                                    </div>
                                </Card>
                            )
                        })}
                    </div>

                    {/* Course Architect Section */}
                    <div id="architect" className="scroll-mt-32">
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
                            <div className="space-y-2">
                                <h2 className="text-3xl font-display font-bold text-white flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-brand-500/20 flex items-center justify-center">
                                        <Brain className="w-6 h-6 text-brand-400" />
                                    </div>
                                    Course Architect
                                </h2>
                                <p className="text-slate-400">Deploy a customized AI curriculum in any domain.</p>
                            </div>

                            {!showCreate && (
                                <Button
                                    onClick={() => setShowCreate(true)}
                                    className="h-12 px-6 rounded-xl bg-brand-500 hover:bg-brand-400 shadow-xl shadow-brand-500/20 group"
                                >
                                    <Plus className="w-4 h-4 mr-2" />
                                    Start New Project
                                </Button>
                            )}
                        </div>

                        {showCreate ? (
                            <div className="animate-in fade-in slide-in-from-top-8 duration-700">
                                <Card className="glass-panel p-8 md:p-12 relative overflow-hidden border-brand-500/20 bg-gradient-to-br from-slate-900/80 to-slate-950/80">
                                    {/* Decorative background accent */}
                                    <div className="absolute -top-24 -right-24 w-96 h-96 bg-brand-500/10 rounded-full blur-[100px]" />
                                    <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-purple-500/5 rounded-full blur-[80px]" />

                                    <form onSubmit={handleSubmit} className="relative z-10 space-y-12">
                                        <div className="grid md:grid-cols-2 gap-10">
                                            <div className="space-y-4">
                                                <div className="flex items-center justify-between">
                                                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest px-1 flex items-center gap-2">
                                                        <Zap className="w-3 h-3 text-brand-400" />
                                                        Subject / Topic
                                                    </label>
                                                    <span className="text-[10px] text-slate-600 italic">Be as specific as possible</span>
                                                </div>
                                                <Input
                                                    placeholder="e.g. Architectural Visualization in Unreal Engine 5"
                                                    value={topic}
                                                    onChange={(e) => setTopic(e.target.value)}
                                                    className="bg-slate-950/50 border-slate-800 h-16 text-xl rounded-2xl focus:border-brand-500/50"
                                                />
                                            </div>
                                            <div className="space-y-4">
                                                <div className="flex items-center justify-between">
                                                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest px-1 flex items-center gap-2">
                                                        <Users className="w-3 h-3 text-brand-400" />
                                                        Target Audience
                                                    </label>
                                                    <span className="text-[10px] text-slate-600 italic">Adjust difficulty & tone</span>
                                                </div>
                                                <Input
                                                    placeholder="e.g. Professional Architects moving from AutoCAD"
                                                    value={audience}
                                                    onChange={(e) => setAudience(e.target.value)}
                                                    className="bg-slate-950/50 border-slate-800 h-16 text-xl rounded-2xl focus:border-brand-500/50"
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-6">
                                            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest px-1 flex items-center gap-2">
                                                <Sparkles className="w-3 h-3 text-brand-400" />
                                                Visual Aesthetic & Pedagogical Style
                                            </label>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                                                {[
                                                    { id: 'general', label: 'General', icon: Brain, desc: 'High-impact infographics' },
                                                    { id: 'elementary', label: 'Elementary', icon: Sparkles, desc: 'Kawaii, kid-safe, simple' },
                                                    { id: 'professional', label: 'Professional', icon: Zap, desc: 'Corporate Moe, sharp data' },
                                                    { id: 'academic', label: 'Academic', icon: GraduationCap, desc: 'Intellectual Moe, rigorous' }
                                                ].map((style) => {
                                                    const Icon = style.icon;
                                                    return (
                                                        <button
                                                            key={style.id}
                                                            type="button"
                                                            onClick={() => setAesthetic(style.id as any)}
                                                            className={`flex flex-col items-start p-4 rounded-2xl border transition-all text-left group ${aesthetic === style.id
                                                                ? 'bg-brand-500/10 border-brand-500/50 ring-1 ring-brand-500/50'
                                                                : 'bg-slate-900/50 border-white/5 hover:border-white/20'
                                                                }`}
                                                        >
                                                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center mb-3 transition-colors ${aesthetic === style.id ? 'bg-brand-500 text-white' : 'bg-white/5 text-slate-500 group-hover:text-slate-300'}`}>
                                                                <Icon className="w-4 h-4" />
                                                            </div>
                                                            <div className="font-bold text-sm text-white mb-1">{style.label}</div>
                                                            <div className="text-[10px] text-slate-500 leading-tight">{style.desc}</div>
                                                        </button>
                                                    )
                                                })}
                                            </div>
                                        </div>

                                        <div className="flex flex-col sm:flex-row items-center gap-4">
                                            <Button
                                                type="submit"
                                                isLoading={isGenerating}
                                                className="flex-1 w-full h-16 text-xl font-bold shadow-2xl shadow-brand-500/30 group rounded-2xl"
                                            >
                                                <Sparkles className="w-6 h-6 mr-2 group-hover:animate-spin-slow" />
                                                Generate Full Curriculum
                                            </Button>
                                            <Button
                                                variant="secondary"
                                                className="h-16 px-8 glass-button rounded-2xl"
                                                onClick={() => setShowCreate(false)}
                                            >
                                                Cancel
                                            </Button>
                                        </div>
                                    </form>
                                </Card>
                            </div>
                        ) : (
                            /* Passive state when not focused on creating */
                            <div
                                onClick={() => setShowCreate(true)}
                                className="group cursor-pointer border-2 border-dashed border-white/5 rounded-3xl p-16 hover:border-brand-500/30 hover:bg-brand-500/[0.02] transition-all flex flex-col items-center justify-center text-center space-y-4"
                            >
                                <div className="w-16 h-16 rounded-2xl bg-slate-900 flex items-center justify-center border border-white/5 group-hover:scale-110 group-hover:bg-brand-500/10 transition-all duration-500">
                                    <Plus className="w-8 h-8 text-slate-600 group-hover:text-brand-400" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white group-hover:text-brand-400 transition-colors">Invoke Course Engine</h3>
                                    <p className="text-slate-500 max-w-sm">Tap here to bootstrap a new learning path with world-class AI models.</p>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Continue Learning (if any) */}
                    {inProgressCourses.length > 0 && (
                        <div className="space-y-8">
                            <h2 className="text-2xl font-display font-bold text-white flex items-center gap-2">
                                <History className="w-5 h-5 text-purple-400" />
                                Continue Learning
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {inProgressCourses.map(course => (
                                    <CourseCard
                                        key={course.id}
                                        course={course}
                                        onClick={() => onSelectCourse(course.id)}
                                        onDelete={(e) => {
                                            e.stopPropagation();
                                            onDeleteCourse(course.id);
                                        }}
                                    />
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Library Grid */}
                    <div className="space-y-8">
                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-6 border-b border-white/5">
                            <h2 className="text-2xl font-display font-bold text-white flex items-center gap-2">
                                <BookOpen className="w-5 h-5 text-brand-400" />
                                Your Knowledge Library
                            </h2>
                            <div className="flex items-center gap-4 w-full sm:w-auto">
                                <div className="flex bg-slate-900 rounded-lg p-1 border border-white/5">
                                    <button
                                        onClick={() => setViewMode('grid')}
                                        className={`p-1.5 rounded-md transition-all ${viewMode === 'grid' ? 'bg-slate-800 text-brand-400 shadow-sm' : 'text-slate-500 hover:text-slate-300'}`}
                                    >
                                        <LayoutGrid className="w-4 h-4" />
                                    </button>
                                    <button
                                        onClick={() => setViewMode('list')}
                                        className={`p-1.5 rounded-md transition-all ${viewMode === 'list' ? 'bg-slate-800 text-brand-400 shadow-sm' : 'text-slate-500 hover:text-slate-300'}`}
                                    >
                                        <List className="w-4 h-4" />
                                    </button>
                                </div>
                                <div className="h-4 w-[1px] bg-white/10" />
                                <div className="relative flex-1 sm:flex-none">
                                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                                    <input
                                        type="text"
                                        placeholder="Search library..."
                                        className="bg-slate-900 border border-white/5 rounded-lg py-2 pl-9 pr-4 text-xs focus:outline-none focus:border-brand-500/50 w-full sm:w-48 transition-all"
                                    />
                                </div>
                                <button className="p-2 bg-slate-900 border border-white/5 rounded-lg text-slate-500 hover:text-slate-300 transition-colors">
                                    <Filter className="w-4 h-4" />
                                </button>
                            </div>
                        </div>

                        {/* Category Filter Pills */}
                        {courses.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                                {categories.map(cat => (
                                    <button
                                        key={cat}
                                        onClick={() => setSelectedCategory(cat)}
                                        className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all border ${selectedCategory === cat
                                            ? 'bg-brand-500 border-brand-500 text-white shadow-lg shadow-brand-500/20'
                                            : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10'
                                            }`}
                                    >
                                        {cat}
                                    </button>
                                ))}
                            </div>
                        )}

                        {filteredCourses.length > 0 ? (
                            <div className={viewMode === 'grid'
                                ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
                                : "space-y-4"
                            }>
                                {filteredCourses.map((course) => (
                                    <CourseCard
                                        key={course.id}
                                        course={course}
                                        onClick={() => onSelectCourse(course.id)}
                                        onDelete={(e) => {
                                            e.stopPropagation();
                                            onDeleteCourse(course.id);
                                        }}
                                    />
                                ))}
                            </div>
                        ) : (
                            <div className="py-24 text-center space-y-8">
                                <div className="relative inline-block">
                                    <div className="w-24 h-24 bg-slate-900 rounded-[2.5rem] flex items-center justify-center mx-auto border border-white/5 shadow-2xl">
                                        <BookOpen className="w-10 h-10 text-slate-700" />
                                    </div>
                                    <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-brand-500 rounded-2xl flex items-center justify-center border-4 border-slate-950 text-white animate-bounce">
                                        <Sparkles className="w-5 h-5 fill-current" />
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <h3 className="text-2xl font-display font-bold text-white">
                                        {courses.length === 0 ? "Your library is waiting" : "No courses in this category"}
                                    </h3>
                                    <p className="text-slate-500 max-w-sm mx-auto leading-relaxed">
                                        {courses.length === 0
                                            ? "Use the Course Architect above to generate your first educational program in seconds."
                                            : "Try selecting another category or create a new course in this domain."}
                                    </p>
                                </div>
                                {courses.length === 0 && (
                                    <Button onClick={() => setShowCreate(true)} className="h-12 px-8 rounded-xl shadow-xl shadow-brand-500/20">
                                        Start Creating
                                    </Button>
                                )}
                            </div>
                        )}
                    </div>
                </div>

                {/* Platform Values / Philosophy */}
                <div className="bg-slate-900/40 border-y border-white/5 py-32 space-y-20">
                    <div className="max-w-7xl mx-auto px-6 text-center space-y-4">
                        <h2 className="text-4xl font-display font-bold text-white">Built for the future of learning</h2>
                        <p className="text-slate-500 max-w-xl mx-auto">Using state-of-the-art neural networks to structure knowledge for maximum retention and clarity.</p>
                    </div>

                    <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-12">
                        {[
                            {
                                icon: Brain,
                                title: "Adaptive Curricula",
                                desc: "Algorithms analyze your target audience to adjust tone, depth, and prerequisite coverage automatically.",
                                color: "bg-brand-500"
                            },
                            {
                                icon: Zap,
                                title: "Instant Publishing",
                                desc: "Zero overhead. Go from an idea to a multi-module course with quizzes and rich media in under a minute.",
                                color: "bg-purple-500"
                            },
                            {
                                icon: Sparkles,
                                title: "AI Voice Synthesis",
                                desc: "Every lesson is equipped with high-fidelity narration, making your learning experience truly bilingual and accessible.",
                                color: "bg-blue-500"
                            }
                        ].map((feature, i) => (
                            <div key={i} className="space-y-6 group">
                                <div className={`w-14 h-14 rounded-2xl ${feature.color}/20 flex items-center justify-center transition-transform group-hover:scale-110`}>
                                    <feature.icon className={`w-7 h-7 ${feature.color.replace('bg-', 'text-')}`} />
                                </div>
                                <div className="space-y-3">
                                    <h4 className="text-xl font-bold text-white">{feature.title}</h4>
                                    <p className="text-slate-500 leading-relaxed text-sm">{feature.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Footer simple */}
                <footer className="max-w-7xl mx-auto px-6 py-20 flex flex-col md:flex-row justify-between items-center gap-8 border-t border-white/5">
                    <div className="flex items-center gap-2">
                        <Zap className="w-5 h-5 text-brand-500 fill-current" />
                        <span className="text-lg font-display font-bold text-white uppercase tracking-tighter">AutoLMS Factory</span>
                    </div>
                    <div className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-8">
                        <a href="#" className="hover:text-brand-400 transition-colors">Privacy</a>
                        <a href="#" className="hover:text-brand-400 transition-colors">Terms</a>
                        <a href="#" className="hover:text-brand-400 transition-colors">Support</a>
                        <a href="#" className="hover:text-brand-400 transition-colors">API</a>
                    </div>
                    <div className="text-[10px] text-slate-600 font-medium">
                        © 2025 AutoLMS Factory Inc. All rights reserved.
                    </div>
                </footer>
            </main>
        </div>
    );
};

