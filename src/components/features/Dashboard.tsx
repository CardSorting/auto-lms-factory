import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { Brain, Sparkles, Zap, Plus, Search, Filter, History, BookOpen } from 'lucide-react';
import type { Course } from '../../types';
import { CourseCard } from '../ui/CourseCard';

interface DashboardProps {
    onGenerate: (topic: string, audience: string) => Promise<void>;
    isGenerating: boolean;
    courses: Course[];
    onSelectCourse: (id: string) => void;
    onDeleteCourse: (id: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
    onGenerate,
    isGenerating,
    courses,
    onSelectCourse,
    onDeleteCourse
}) => {
    const [topic, setTopic] = useState('');
    const [audience, setAudience] = useState('');
    const [showCreate, setShowCreate] = useState(courses.length === 0);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!topic || !audience) return;
        await onGenerate(topic, audience);
        setShowCreate(false);
        setTopic('');
        setAudience('');
    };

    return (
        <div className="min-h-screen bg-slate-950 p-6 md:p-12 space-y-12 relative overflow-hidden">
            {/* Background Ambient Orbs */}
            <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-brand-600/5 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="max-w-7xl mx-auto space-y-12 relative z-10">

                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                    <div className="space-y-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/50 border border-white/10 text-slate-400 text-xs font-medium backdrop-blur-sm">
                            <Zap className="w-3 h-3 text-brand-400" />
                            <span>AI Course Factory v2.0</span>
                        </div>
                        <h1 className="text-4xl md:text-6xl font-display font-bold text-white tracking-tight">
                            Your Learning <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-purple-400">Empire</span>
                        </h1>
                        <p className="text-slate-400 max-w-lg">
                            Manage your AI-generated curriculum or spawn a new course in seconds.
                        </p>
                    </div>

                    <div className="flex gap-3 w-full md:w-auto">
                        <Button
                            variant="secondary"
                            className="flex-1 md:flex-none glass-button px-6"
                            onClick={() => setShowCreate(!showCreate)}
                        >
                            <Plus className={`w-4 h-4 transition-transform duration-300 ${showCreate ? 'rotate-45' : ''}`} />
                            {showCreate ? 'Close Generator' : 'Create New Course'}
                        </Button>
                    </div>
                </div>

                {/* Create Section */}
                {showCreate && (
                    <div className="animate-in fade-in slide-in-from-top-4 duration-500">
                        <Card className="glass-panel p-8 md:p-10 relative overflow-hidden">
                            {/* Decorative mesh */}
                            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-500/10 blur-[80px] -mr-32 -mt-32" />

                            <form onSubmit={handleSubmit} className="relative z-10 space-y-8">
                                <div className="grid md:grid-cols-2 gap-8">
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-400 uppercase tracking-widest px-1">What do you want to teach?</label>
                                        <Input
                                            placeholder="e.g. Advanced Quantum Computing for Beginners"
                                            value={topic}
                                            onChange={(e) => setTopic(e.target.value)}
                                            className="bg-slate-950/50 border-slate-800 h-14 text-lg"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-400 uppercase tracking-widest px-1">Who is the audience?</label>
                                        <Input
                                            placeholder="e.g. 5th Grade Students"
                                            value={audience}
                                            onChange={(e) => setAudience(e.target.value)}
                                            className="bg-slate-950/50 border-slate-800 h-14 text-lg"
                                        />
                                    </div>
                                </div>
                                <Button
                                    type="submit"
                                    isLoading={isGenerating}
                                    className="w-full h-16 text-xl font-bold shadow-2xl shadow-brand-500/20 group hover:scale-[1.01] active:scale-[0.99] transition-all"
                                >
                                    <Sparkles className="w-6 h-6 group-hover:animate-spin-slow" />
                                    Generate Course Assets
                                </Button>
                            </form>
                        </Card>
                    </div>
                )}

                {/* Course Grid */}
                <div className="space-y-8">
                    <div className="flex items-center justify-between border-b border-white/5 pb-4">
                        <h2 className="text-xl font-bold text-white flex items-center gap-2">
                            <History className="w-5 h-5 text-brand-400" />
                            Recent Courses
                        </h2>
                        <div className="flex items-center gap-4 text-slate-500">
                            <div className="relative hidden sm:block">
                                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2" />
                                <input
                                    type="text"
                                    placeholder="Search library..."
                                    className="bg-slate-900/50 border border-white/5 rounded-lg py-1.5 pl-9 pr-4 text-xs focus:outline-none focus:border-brand-500/50 transition-colors"
                                />
                            </div>
                            <button className="p-2 hover:bg-white/5 rounded-lg transition-colors">
                                <Filter className="w-4 h-4" />
                            </button>
                        </div>
                    </div>

                    {courses.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {courses.map((course) => (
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
                    ) : !showCreate && (
                        <div className="py-20 text-center space-y-6">
                            <div className="w-20 h-20 bg-slate-900 rounded-3xl flex items-center justify-center mx-auto border border-white/5">
                                <BookOpen className="w-10 h-10 text-slate-700" />
                            </div>
                            <div className="space-y-2">
                                <h3 className="text-xl font-bold text-white">No courses yet</h3>
                                <p className="text-slate-500 max-w-sm mx-auto text-sm leading-relaxed">
                                    Start your journey by creating your first AI-powered course using the generator above.
                                </p>
                            </div>
                            <Button onClick={() => setShowCreate(true)} variant="secondary" className="glass-button">
                                Get Started
                            </Button>
                        </div>
                    )}
                </div>

                {/* Footer Stats / Features */}
                <div className="grid md:grid-cols-3 gap-6 pt-12 border-t border-white/5">
                    {[
                        { icon: Brain, title: "Neural Curriculum", desc: "Advanced AI structures topics for optimal learning retention." },
                        { icon: Zap, title: "Instant Generation", desc: "Go from concept to complete courseware in under 60 seconds." },
                        { icon: Sparkles, title: "Rich Media", desc: "Auto-generated narration and visual explainers for every lesson." }
                    ].map((feature, i) => (
                        <div key={i} className="flex gap-4 p-4 rounded-2xl hover:bg-white/5 transition-colors">
                            <div className="w-10 h-10 rounded-xl bg-brand-500/10 flex items-center justify-center shrink-0">
                                <feature.icon className="w-5 h-5 text-brand-400" />
                            </div>
                            <div className="space-y-1">
                                <h4 className="font-bold text-white text-sm">{feature.title}</h4>
                                <p className="text-slate-500 text-xs leading-relaxed">{feature.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
