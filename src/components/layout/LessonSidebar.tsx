import type { Course } from '../../types';
import { BookOpen, CheckCircle, Loader2, Sparkles, Wand2, ArrowLeft } from 'lucide-react';
import { Button } from '../ui/Button';

interface SidebarProps {
    course: Course | null;
    activeLessonId: string | null;
    onSelectLesson: (id: string) => void;
    onGenerateLesson: (modIdx: number, lesIdx: number) => void;
    onAutoGenerateAll: () => void;
    autoGenerationProgress?: { current: number, total: number } | null;
    onBackToDashboard: () => void;
}

export const LessonSidebar: React.FC<SidebarProps> = ({
    course,
    activeLessonId,
    onSelectLesson,
    onGenerateLesson,
    onAutoGenerateAll,
    autoGenerationProgress,
    onBackToDashboard
}) => {
    return (
        <aside className="w-80 h-screen flex flex-col glass-panel border-y-0 border-l-0 border-r border-white/5 bg-slate-900/40 backdrop-blur-md z-10 shrink-0">
            <div className="p-6 border-b border-white/5 space-y-4">
                <button
                    onClick={onBackToDashboard}
                    className="flex items-center gap-2 text-slate-500 hover:text-brand-400 text-xs font-bold transition-colors group"
                >
                    <ArrowLeft className="w-3 h-3 group-hover:-translate-x-1 transition-transform" />
                    BACK TO DASHBOARD
                </button>

                <div className="flex items-center gap-2 text-brand-400">
                    <BookOpen className="w-4 h-4" />
                    <span className="font-bold tracking-widest text-[10px] uppercase">Auto LMS Factory</span>
                </div>
                {course ? (
                    <div className="space-y-4">
                        <h2 className="font-display font-bold text-lg leading-tight text-white line-clamp-2">{course.title}</h2>
                        <div className="space-y-1.5">
                            {(() => {
                                const total = course.modules.reduce((acc, m) => acc + m.lessons.length, 0);
                                const completed = course.modules.reduce((acc, m) => acc + m.lessons.filter(l => l.completed).length, 0);
                                const progress = Math.round((completed / total) * 100) || 0;
                                return (
                                    <>
                                        <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                                            <span>Your Progress</span>
                                            <span>{progress}%</span>
                                        </div>
                                        <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
                                            <div
                                                className="h-full bg-brand-500 transition-all duration-1000 ease-out"
                                                style={{ width: `${progress}%` }}
                                            />
                                        </div>
                                    </>
                                );
                            })()}
                        </div>
                    </div>
                ) : (
                    <div className="h-20 w-full bg-slate-800/20 rounded-xl animate-pulse" />
                )}
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-8 custom-scrollbar">
                {course ? (
                    course.modules.map((m, mIdx) => (
                        <div key={m.id} className="animate-fade-in" style={{ animationDelay: `${mIdx * 100}ms` }}>
                            <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3 px-2 flex justify-between items-center">
                                <span>Module {mIdx + 1}</span>
                            </h3>
                            <div className="space-y-1">
                                {m.lessons.map((l, lIdx) => (
                                    <button
                                        key={l.id}
                                        onClick={() => onSelectLesson(l.id)}
                                        className={`w-full text-left px-3 py-2.5 rounded-lg text-sm transition-all flex items-center justify-between group border border-transparent ${activeLessonId === l.id
                                            ? 'bg-brand-500/10 text-brand-100 border-brand-500/20 shadow-lg shadow-brand-500/5'
                                            : 'hover:bg-white/5 text-slate-400 hover:text-white'
                                            }`}
                                    >
                                        <div className="flex items-center gap-3 overflow-hidden">
                                            {l.status === 'ready' && <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0" />}
                                            {l.status === 'generating' && <Loader2 className="w-3.5 h-3.5 text-brand-400 animate-spin shrink-0" />}
                                            {l.status === 'pending' && <div className="w-3.5 h-3.5 rounded-full border border-slate-700 shrink-0" />}
                                            {l.status === 'error' && <div className="w-3.5 h-3.5 rounded-full bg-red-500/20 border border-red-500 shrink-0" />}
                                            <span className="truncate font-medium">{l.title}</span>
                                        </div>

                                        {l.status === 'pending' && (
                                            <div
                                                onClick={(e) => { e.stopPropagation(); onGenerateLesson(mIdx, lIdx); }}
                                                className="opacity-0 group-hover:opacity-100 p-1.5 hover:bg-white/10 rounded-md transition-all text-brand-400"
                                                title="Generate this lesson"
                                            >
                                                <Wand2 className="w-3 h-3" />
                                            </div>
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-center text-slate-500 py-20 text-sm">
                        <div className="w-16 h-16 rounded-full bg-slate-800/50 mx-auto mb-4 flex items-center justify-center">
                            <BookOpen className="w-6 h-6 opacity-20" />
                        </div>
                        <p>Curriculum Pending</p>
                    </div>
                )}
            </div>

            {course && (
                <div className="p-4 border-t border-white/5 bg-slate-900/50 backdrop-blur-xl space-y-3">
                    {autoGenerationProgress ? (
                        <div className="p-4 bg-brand-500/10 border border-brand-500/20 rounded-xl space-y-3 animate-pulse">
                            <div className="flex justify-between text-[10px] font-bold text-brand-400 uppercase tracking-widest">
                                <span>Auto-Generating Course...</span>
                                <span>{autoGenerationProgress.current}/{autoGenerationProgress.total}</span>
                            </div>
                            <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-brand-500 transition-all duration-500"
                                    style={{ width: `${(autoGenerationProgress.current / autoGenerationProgress.total) * 100}%` }}
                                />
                            </div>
                            <p className="text-[10px] text-slate-500 text-center">Please wait while we orchestrate your learning materials.</p>
                        </div>
                    ) : (
                        <>
                            <Button
                                onClick={onAutoGenerateAll}
                                className="w-full"
                                variant="primary"
                            >
                                <Sparkles className="w-4 h-4" />
                                Auto-Generate Course
                            </Button>

                            <Button
                                onClick={async () => {
                                    if (!course) return;
                                    const btn = document.getElementById('export-btn-text');
                                    if (btn) btn.innerText = "Generating...";

                                    try {
                                        const { exportCourseToMaterials } = await import('../../services/courseExportService');
                                        const blob = await exportCourseToMaterials(course, (p) => {
                                            if (btn) btn.innerText = `Exporting... ${Math.round(p)}%`;
                                        });
                                        const url = URL.createObjectURL(blob);
                                        const a = document.createElement('a');
                                        a.href = url;
                                        a.download = `${course.title.replace(/[^a-z0-9]/gi, '_')}.zip`;
                                        a.click();
                                        URL.revokeObjectURL(url);
                                        if (btn) btn.innerText = "Export Course Material";
                                    } catch (e) {
                                        console.error(e);
                                        alert("Failed to export course");
                                        if (btn) btn.innerText = "Export Failed";
                                    }
                                }}
                                className="w-full glass-button"
                                variant="glass"
                            >
                                <BookOpen className="w-4 h-4" />
                                <span id="export-btn-text">Export Course</span>
                            </Button>
                        </>
                    )}
                </div>
            )}
        </aside>
    );
};
