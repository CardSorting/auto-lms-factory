
import React, { useState } from 'react';
import type { Lesson } from '../../types';
import { Card } from '../ui/Card';
import { Play, Pause, Brain, ImageIcon, Volume2, ArrowLeft, CheckCircle, FileText, Download, ChevronRight, ChevronLeft } from 'lucide-react';

interface LessonPlayerProps {
    lesson: Lesson;
    moduleTitle: string;
    isPlaying: boolean;
    onTogglePlay: () => void;
    onMarkComplete: (completed: boolean) => void;
    onBackToOverview: () => void;
    onNextLesson?: () => void;
    onPrevLesson?: () => void;
}

export const LessonPlayer: React.FC<LessonPlayerProps> = ({
    lesson,
    moduleTitle,
    isPlaying,
    onTogglePlay,
    onMarkComplete,
    onBackToOverview,
    onNextLesson,
    onPrevLesson
}) => {
    const [activeTab, setActiveTab] = useState<'content' | 'quiz' | 'resources'>('content');

    return (
        <div className="max-w-6xl mx-auto p-4 md:p-8 animate-fade-in pb-32">

            {/* Top Navigation Bar */}
            <div className="flex items-center justify-between mb-6">
                <button
                    onClick={onBackToOverview}
                    className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm font-medium"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Back to Course Overview
                </button>

                <div className="flex items-center gap-4">
                    <span className="text-xs text-slate-500 font-medium uppercase tracking-wider hidden sm:block">
                        {moduleTitle}
                    </span>
                </div>
            </div>

            {/* Main Player Grid (Video Focus) */}
            <div className="grid lg:grid-cols-3 gap-8">

                {/* Left Column: Player & Content */}
                <div className="lg:col-span-2 space-y-6">

                    {/* Visual/Video Player Area */}
                    <div className="relative aspect-video bg-black rounded-xl overflow-hidden shadow-2xl border border-slate-800 group">
                        {lesson.visualUrl ? (
                            <img
                                src={lesson.visualUrl}
                                alt="Visual Summary"
                                className={`w-full h-full object-contain transition-opacity duration-500 ${isPlaying ? 'opacity-80' : 'opacity-100'}`}
                            />
                        ) : (
                            <div className="w-full h-full flex flex-col items-center justify-center text-slate-500 gap-4">
                                <ImageIcon className="w-12 h-12 opacity-20" />
                                <p className="text-sm">Visuals generating...</p>
                            </div>
                        )}

                        {/* Overlay Controls */}
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <button
                                onClick={onTogglePlay}
                                disabled={!lesson.audioUrl}
                                className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center hover:bg-white/20 transition-all hover:scale-110"
                            >
                                {isPlaying ? (
                                    <Pause className="w-8 h-8 text-white fill-current" />
                                ) : (
                                    <Play className="w-8 h-8 text-white fill-current translate-x-1" />
                                )}
                            </button>
                        </div>

                        {/* Bottom Status Bar */}
                        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent flex justify-between items-end">
                            <div className="text-white">
                                <h1 className="text-lg font-bold leading-tight">{lesson.title}</h1>
                                {lesson.audioUrl && (
                                    <div className="flex items-center gap-2 mt-1 text-xs text-slate-300">
                                        <Volume2 className="w-3 h-3" />
                                        <span>Audio Narration</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Action Bar */}
                    <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                        {/* Tabs */}
                        <div className="flex items-center gap-6">
                            <button
                                onClick={() => setActiveTab('content')}
                                className={`pb-4 border-b-2 text-sm font-bold transition-colors ${activeTab === 'content' ? 'border-brand-500 text-brand-400' : 'border-transparent text-slate-500 hover:text-white'}`}
                            >
                                Transcript & Notes
                            </button>
                            <button
                                onClick={() => setActiveTab('quiz')}
                                className={`pb-4 border-b-2 text-sm font-bold transition-colors ${activeTab === 'quiz' ? 'border-brand-500 text-brand-400' : 'border-transparent text-slate-500 hover:text-white'}`}
                            >
                                Quiz
                            </button>
                            <button
                                onClick={() => setActiveTab('resources')}
                                className={`pb-4 border-b-2 text-sm font-bold transition-colors ${activeTab === 'resources' ? 'border-brand-500 text-brand-400' : 'border-transparent text-slate-500 hover:text-white'}`}
                            >
                                Downloads
                            </button>
                        </div>

                        {/* Completion & Navigation */}
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2 pr-4 border-r border-slate-800">
                                <span className="text-sm text-slate-400 hidden sm:block">Mark as complete</span>
                                <button
                                    onClick={() => onMarkComplete(!lesson.completed)}
                                    className={`w-6 h-6 rounded-full border flex items-center justify-center transition-all ${lesson.completed ? 'bg-emerald-500 border-emerald-500 text-slate-900' : 'border-slate-600 hover:border-slate-400'}`}
                                >
                                    {lesson.completed && <CheckCircle className="w-4 h-4" />}
                                </button>
                            </div>

                            <div className="flex items-center gap-2">
                                <button
                                    onClick={onPrevLesson}
                                    disabled={!onPrevLesson}
                                    className={`p-2 rounded-lg border border-slate-700 transition-all ${onPrevLesson ? 'hover:bg-slate-800 text-white' : 'opacity-30 cursor-not-allowed text-slate-500'}`}
                                    title="Previous Lesson"
                                >
                                    <ChevronLeft className="w-5 h-5" />
                                </button>
                                <button
                                    onClick={onNextLesson}
                                    disabled={!onNextLesson}
                                    className={`p-2 rounded-lg border border-slate-700 transition-all ${onNextLesson ? 'hover:bg-slate-800 text-white' : 'opacity-30 cursor-not-allowed text-slate-500'}`}
                                    title="Next Lesson"
                                >
                                    <ChevronRight className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Tab Content */}
                    <div className="min-h-[300px]">
                        {activeTab === 'content' && (
                            <article className="prose prose-invert prose-slate max-w-none prose-p:text-slate-300 prose-headings:text-white prose-strong:text-brand-100">
                                <div className="whitespace-pre-wrap leading-relaxed">
                                    {lesson.content}
                                </div>
                            </article>
                        )}

                        {activeTab === 'quiz' && (
                            <div className="space-y-6 max-w-2xl">
                                {lesson.quiz ? (
                                    lesson.quiz.map((q, idx) => (
                                        <Card key={idx} variant="default" className="p-6 bg-slate-900/50 border-slate-800">
                                            <p className="font-bold text-white mb-4">{idx + 1}. {q.question}</p>
                                            <div className="space-y-2">
                                                {q.options.map((opt, oIdx) => (
                                                    <label key={oIdx} className="flex items-center gap-3 p-3 rounded-lg border border-slate-700 hover:bg-slate-800 cursor-pointer transition-colors">
                                                        <input type="radio" name={`q-${idx}`} className="accent-brand-500" />
                                                        <span className="text-slate-300 text-sm">{opt}</span>
                                                    </label>
                                                ))}
                                            </div>
                                        </Card>
                                    ))
                                ) : (
                                    <div className="text-center py-12 text-slate-500">
                                        <Brain className="w-8 h-8 mx-auto mb-2 opacity-30" />
                                        <p>No quiz available for this lesson.</p>
                                    </div>
                                )}
                            </div>
                        )}

                        {activeTab === 'resources' && (
                            <div className="grid sm:grid-cols-2 gap-4">
                                <button
                                    onClick={async () => {
                                        const btn = document.getElementById('dl-video-btn');
                                        if (btn) btn.innerText = "Rendering...";
                                        try {
                                            const { renderLessonToVideo } = await import('../../services/videoExportService');
                                            const blob = await renderLessonToVideo(lesson, moduleTitle, () => { });
                                            const url = URL.createObjectURL(blob);
                                            const a = document.createElement('a');
                                            a.href = url;
                                            a.download = `${lesson.title.replace(/[^a-z0-9]/gi, '_')}.mp4`;
                                            a.click();
                                        } catch (e) {
                                            alert("Video export failed");
                                        } finally {
                                            if (btn) btn.innerText = "Download HD Video";
                                        }
                                    }}
                                    className="flex items-center gap-4 p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-brand-500/50 transition-all text-left group"
                                >
                                    <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center group-hover:bg-brand-500/10 group-hover:text-brand-400 transition-colors">
                                        <Download className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h4 id="dl-video-btn" className="font-bold text-white text-sm">Download HD Video</h4>
                                        <p className="text-xs text-slate-500">MP4 Format • 1080p</p>
                                    </div>
                                </button>

                                <button className="flex items-center gap-4 p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-brand-500/50 transition-all text-left group cursor-not-allowed opacity-60">
                                    <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center">
                                        <FileText className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-white text-sm">Lesson Transcript</h4>
                                        <p className="text-xs text-slate-500">PDF Format</p>
                                    </div>
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {/* Right Column: Up Next / Notes (Optional, maybe specific to desktop) */}
                <div className="hidden lg:block space-y-6">
                    <div className="sticky top-6">
                        <h3 className="font-bold text-slate-400 text-xs uppercase tracking-widest mb-4">Lesson Notes</h3>
                        <textarea
                            className="w-full h-96 bg-slate-900/50 border border-slate-800 rounded-xl p-4 text-sm text-slate-300 focus:outline-none focus:border-brand-500/50 resize-none placeholder:text-slate-600"
                            placeholder="Take notes here..."
                        />
                    </div>
                </div>

            </div>
        </div>
    );
};
