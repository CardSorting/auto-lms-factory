import React from 'react';
import type { Course } from '../../types';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { CheckCircle, Clock, PlayCircle, Star, Users, Brain, Lock, Sparkles, ChevronDown, Award, BookOpen, Info } from 'lucide-react';

interface CourseOverviewProps {
    course: Course;
    onStartLesson: (id: string) => void;
}

const cleanText = (text?: string) => {
    if (!text) return "";
    return text.replace(/[*_#`]/g, '').trim();
};

export const CourseOverview: React.FC<CourseOverviewProps> = ({ course, onStartLesson }) => {
    const totalLessons = course.modules.reduce((acc, m) => acc + m.lessons.length, 0);
    const completedLessons = course.modules.reduce((acc, m) => acc + m.lessons.filter(l => l.completed).length, 0);
    const progress = Math.round((completedLessons / totalLessons) * 100) || 0;

    const firstIncompleteLesson = course.modules
        .flatMap(m => m.lessons)
        .find(l => !l.completed)?.id || course.modules[0]?.lessons[0]?.id;

    return (
        <div className="max-w-6xl mx-auto p-8 space-y-16 animate-fade-in pb-32">

            {/* Premium Hero Section */}
            <div className="relative overflow-hidden rounded-[40px] bg-slate-900 border border-white/5 p-8 md:p-16">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-500/10 rounded-full blur-[120px] pointer-events-none -mr-48 -mt-48" />
                <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-[100px] pointer-events-none -ml-24 -mb-24" />

                <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
                    <div className="space-y-8 text-center lg:text-left">
                        <div className="flex items-center justify-center lg:justify-start gap-3">
                            <span className="px-3 py-1 rounded-full bg-brand-500/10 text-brand-400 text-[10px] font-bold uppercase tracking-widest border border-brand-500/20">
                                AI Accelerated
                            </span>
                            <span className="text-slate-500 text-xs font-bold uppercase tracking-wider">{course.category}</span>
                        </div>

                        <h1 className="text-5xl md:text-6xl font-display font-extrabold text-white leading-[1.1] tracking-tight">
                            {course.title}
                        </h1>

                        <p className="text-xl text-slate-300/90 leading-loose font-light tracking-wide max-w-3xl mx-auto lg:mx-0 drop-shadow-sm">
                            {cleanText(course.description)}
                        </p>

                        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-8 text-sm text-slate-400">
                            <div className="flex items-center gap-1.5 text-yellow-400">
                                <span className="font-bold text-lg">4.9</span>
                                <Star className="w-4 h-4 fill-current" />
                                <span className="text-slate-500">(Custom AI Curriculum)</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <Users className="w-4 h-4 text-brand-400" />
                                <span>{totalLessons * 123} students enrolled</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <Clock className="w-4 h-4 text-purple-400" />
                                <span>Estimated {totalLessons * 15}m</span>
                            </div>
                        </div>

                        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                            <Button
                                onClick={() => firstIncompleteLesson && onStartLesson(firstIncompleteLesson)}
                                className="px-10 py-5 text-xl font-bold rounded-2xl w-full sm:w-auto"
                            >
                                {progress > 0 ? 'Resume Course' : 'Enroll Now Free'}
                            </Button>
                            <Button variant="ghost" className="text-slate-400 hover:text-white group">
                                Watch Trailer
                                <PlayCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
                            </Button>
                        </div>
                    </div>

                    <div className="relative group">
                        <div className="absolute -inset-1 bg-gradient-to-r from-brand-500 to-purple-500 rounded-[32px] blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
                        <div className="relative aspect-video bg-slate-800 rounded-[32px] border border-white/10 flex items-center justify-center overflow-hidden shadow-2xl">
                            <div className="absolute inset-0 bg-gradient-to-br from-brand-900/40 via-transparent to-purple-900/40" />
                            <span className="text-9xl relative z-10 drop-shadow-2xl group-hover:scale-125 transition-transform duration-1000">
                                {course.thumbnailEmoji}
                            </span>
                            {/* Floating Badges */}
                            <div className="absolute bottom-6 left-6 right-6 flex justify-between items-center z-20">
                                <div className="bg-slate-950/80 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10 flex items-center gap-2">
                                    <Award className="w-4 h-4 text-yellow-400" />
                                    <span className="text-[10px] font-bold text-white uppercase tracking-wider">Professional Certificate</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Layout Grid */}
            <div className="grid lg:grid-cols-3 gap-16 items-start">

                {/* Content Area */}
                <div className="lg:col-span-2 space-y-20">

                    {/* Learning Outcomes */}
                    <section className="space-y-8">
                        <h2 className="text-3xl font-display font-bold text-white flex items-center gap-4">
                            <div className="w-10 h-10 rounded-xl bg-brand-500/10 flex items-center justify-center">
                                <Brain className="w-5 h-5 text-brand-400" />
                            </div>
                            What you'll learn
                        </h2>
                        <div className="grid sm:grid-cols-2 gap-x-8 gap-y-6 bg-white/5 border border-white/10 rounded-[32px] p-8 md:p-10 shadow-2xl backdrop-blur-[2px]">
                            {(course.learningOutcomes || [
                                "Master the core architectural patterns",
                                "Apply theoretical knowledge to practical labs",
                                "Develop industrial-grade problem solving",
                                "Configure and deploy custom solutions",
                                "Analyze complex data structures",
                                "Lead AI-driven transformation"
                            ]).map((item, idx) => (
                                <div key={idx} className="flex gap-4 text-slate-300 p-2 rounded-xl hover:bg-white/5 transition-colors duration-300 items-start group/outcome">
                                    <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-1 group-hover/outcome:text-emerald-400 transition-colors" />
                                    <span className="text-lg font-medium leading-relaxed opacity-90">{cleanText(item)}</span>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Syllabus */}
                    <section className="space-y-8">
                        <div className="flex items-center justify-between">
                            <h2 className="text-3xl font-display font-bold text-white flex items-center gap-4">
                                <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center">
                                    <BookOpen className="w-5 h-5 text-purple-400" />
                                </div>
                                Course Syllabus
                            </h2>
                            <div className="text-xs text-slate-500 font-medium">
                                {course.modules.length} Modules &bull; {totalLessons} Lessons
                            </div>
                        </div>

                        <div className="space-y-4">
                            {course.modules.map((module, mIdx) => (
                                <div key={module.id} className="group border border-white/5 rounded-3xl overflow-hidden bg-slate-900/20 hover:bg-slate-900/40 transition-all duration-500">
                                    <div className="p-6 md:p-8 flex items-start justify-between cursor-pointer">
                                        <div className="space-y-2">
                                            <div className="flex items-center gap-3">
                                                <span className="text-[10px] font-black text-brand-500/50 uppercase tracking-[0.2em]">Module {mIdx + 1}</span>
                                                <h4 className="text-xl font-bold text-white">{module.title}</h4>
                                            </div>
                                            <p className="text-slate-400 leading-relaxed max-w-xl text-base">
                                                {cleanText(module.description)}
                                            </p>
                                        </div>
                                        <div className="w-10 h-10 rounded-full border border-white/5 flex items-center justify-center group-hover:rotate-180 transition-transform duration-500">
                                            <ChevronDown className="w-5 h-5 text-slate-600" />
                                        </div>
                                    </div>

                                    <div className="px-6 md:px-8 pb-8 space-y-2">
                                        {module.lessons.map((lesson, lIdx) => (
                                            <div
                                                key={lesson.id}
                                                onClick={() => onStartLesson(lesson.id)}
                                                className="flex items-center justify-between p-4 rounded-2xl hover:bg-white/5 cursor-pointer transition-all border border-transparent hover:border-white/5 group/item"
                                            >
                                                <div className="flex items-center gap-4">
                                                    <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-[10px] font-bold text-slate-500 group-hover/item:text-brand-400 transition-colors">
                                                        {lIdx + 1}
                                                    </div>
                                                    <span className={`text-sm font-medium ${lesson.completed ? 'text-slate-500 line-through' : 'text-slate-200'}`}>
                                                        {lesson.title}
                                                    </span>
                                                </div>
                                                <div className="flex items-center gap-4">
                                                    {lesson.completed && <CheckCircle className="w-4 h-4 text-emerald-500" />}
                                                    <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">{lesson.status === 'ready' ? '15:00' : 'Generating...'}</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Instructor Profile */}
                    <section className="space-y-8">
                        <h2 className="text-3xl font-display font-bold text-white">Your Instructor</h2>
                        <div className="bg-white/5 border border-white/10 rounded-[40px] p-10 flex flex-col md:flex-row gap-10 items-center md:items-start text-center md:text-left">
                            <div className="w-32 h-32 rounded-3xl bg-slate-800 flex items-center justify-center text-6xl shadow-2xl border border-white/10 relative overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-tr from-brand-500/20 to-transparent" />
                                {course.instructor?.avatarEmoji || '👤'}
                            </div>
                            <div className="space-y-4 flex-1">
                                <div className="space-y-1">
                                    <h3 className="text-2xl font-bold text-white">{course.instructor?.name || 'AI Knowledge Architect'}</h3>
                                    <p className="text-brand-400 text-sm font-medium">Global Learning Facilitator</p>
                                </div>
                                <p className="text-slate-300 leading-relaxed text-base italic font-medium opacity-80 relative">
                                    <span className="text-4xl text-brand-500/20 absolute -top-4 -left-2">"</span>
                                    {cleanText(course.instructor?.bio) || "Dedicated to providing high-quality, AI-driven educational experiences that empower learners everywhere to master complex topics in record time."}
                                    <span className="text-4xl text-brand-500/20 absolute -bottom-8 -right-0">"</span>
                                </p>
                                <div className="flex flex-wrap justify-center md:justify-start gap-4 pt-2">
                                    <div className="flex items-center gap-2 text-[10px] font-bold text-slate-500 uppercase">
                                        <Users className="w-3 h-3" />
                                        <span>480k Students</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-[10px] font-bold text-slate-500 uppercase">
                                        <Star className="w-3 h-3 text-yellow-400" />
                                        <span>4.9 Rating</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>

                {/* Sidebar Sticky Card */}
                <div className="space-y-8">
                    <div className="sticky top-8 space-y-8">
                        {/* Progress / Resume Card */}
                        <Card className="glass-panel p-8 space-y-6">
                            <div className="space-y-4">
                                <h4 className="font-bold text-white text-lg">Your Progress</h4>
                                <div className="space-y-2">
                                    <div className="flex justify-between text-xs font-bold text-slate-500 uppercase tabular-nums">
                                        <span>{progress}% Complete</span>
                                        <span>{completedLessons}/{totalLessons}</span>
                                    </div>
                                    <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                                        <div className="h-full bg-brand-500 transition-all duration-1000" style={{ width: `${progress}%` }} />
                                    </div>
                                </div>
                            </div>

                            {progress === 100 ? (
                                <div className="p-6 bg-emerald-500/10 border border-emerald-500/20 rounded-[24px] space-y-4 text-center">
                                    <Sparkles className="w-10 h-10 text-emerald-400 mx-auto" />
                                    <div>
                                        <p className="font-bold text-lg text-emerald-400">Course Mastered!</p>
                                        <p className="text-xs text-emerald-400/60 mt-1">Download your credentials below.</p>
                                    </div>
                                    <Button
                                        variant="primary"
                                        className="w-full bg-emerald-600 hover:bg-emerald-500 shadow-emerald-500/20"
                                        onClick={async () => {
                                            const { generateCertificate } = await import('../../services/certificateService');
                                            generateCertificate(course);
                                        }}
                                    >
                                        Claim Certificate
                                    </Button>
                                </div>
                            ) : (
                                <Button
                                    onClick={() => firstIncompleteLesson && onStartLesson(firstIncompleteLesson)}
                                    className="w-full h-14"
                                >
                                    {progress > 0 ? 'Resume Lessons' : 'Start Curriculum'}
                                </Button>
                            )}

                            <div className="space-y-4 pt-4 border-t border-white/5">
                                <div className="flex items-center gap-3 text-xs text-slate-400">
                                    <Info className="w-4 h-4 text-brand-400/50" />
                                    <span>Self-paced learning</span>
                                </div>
                                <div className="flex items-center gap-3 text-xs text-slate-400">
                                    <Lock className="w-4 h-4 text-brand-400/50" />
                                    <span>Verified certificate (finish to unlock)</span>
                                </div>
                            </div>
                        </Card>

                        {/* Requirements / Meta */}
                        <div className="bg-slate-900/40 rounded-3xl p-8 border border-white/5 space-y-6">
                            <h4 className="font-bold text-white uppercase text-[10px] tracking-widest text-slate-500">Prerequisites</h4>
                            <ul className="space-y-3">
                                {(course.prerequisites || ["No prior knowledge required", "Passion for learning", "A computer with internet access"]).map((p, i) => (
                                    <li key={i} className="flex gap-3 text-xs text-slate-400 leading-relaxed">
                                        <div className="w-1.5 h-1.5 rounded-full bg-slate-700 mt-1.5 shrink-0" />
                                        {cleanText(p)}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
