import React from 'react';
import type { Course } from '../../types';
import { Card } from '../ui/Card';
import { Clock, BookOpen, Trash2, Play } from 'lucide-react';
import { Button } from '../ui/Button';

interface CourseCardProps {
    course: Course;
    onClick: () => void;
    onDelete: (e: React.MouseEvent) => void;
}

export const CourseCard: React.FC<CourseCardProps> = ({ course, onClick, onDelete }) => {
    const totalLessons = course.modules.reduce((acc, m) => acc + m.lessons.length, 0);
    const completedLessons = course.modules.reduce((acc, m) => acc + m.lessons.filter(l => l.completed).length, 0);
    const progress = Math.round((completedLessons / totalLessons) * 100) || 0;

    return (
        <Card
            className="group relative overflow-hidden glass-panel hover:border-brand-500/50 transition-all duration-500 cursor-pointer flex flex-col h-full"
            onClick={onClick}
        >
            <div className="aspect-video relative overflow-hidden bg-slate-800">
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent z-10" />
                <div className="absolute inset-0 flex items-center justify-center text-6xl group-hover:scale-110 transition-transform duration-700">
                    {course.thumbnailEmoji || '📚'}
                </div>

                {/* Category Badge */}
                <div className="absolute top-3 left-3 z-20 flex gap-2">
                    <span className="px-2 py-0.5 rounded-lg bg-black/40 backdrop-blur-md border border-white/10 text-[10px] font-bold text-slate-300 uppercase tracking-widest">
                        {course.category}
                    </span>
                    {course.visualAesthetic && course.visualAesthetic !== 'general' && (
                        <span className="px-2 py-0.5 rounded-lg bg-brand-500/20 backdrop-blur-md border border-brand-500/30 text-[10px] font-bold text-brand-300 uppercase tracking-widest">
                            {course.visualAesthetic}
                        </span>
                    )}
                </div>

                {/* Progress Overlay */}
                <div className="absolute bottom-4 left-4 right-4 z-20 space-y-2">
                    <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-wider text-slate-300">
                        <span>{progress}% Complete</span>
                        <span>{completedLessons}/{totalLessons} Lessons</span>
                    </div>
                    <div className="w-full bg-slate-900/40 h-1 rounded-full overflow-hidden backdrop-blur-sm">
                        <div
                            className="h-full bg-brand-500 transition-all duration-1000"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                </div>
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                    <h3 className="font-bold text-white group-hover:text-brand-400 transition-colors line-clamp-1 text-lg">
                        {course.title}
                    </h3>
                    <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                        {course.description}
                    </p>
                </div>

                <div className="space-y-4">
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                        <div className="w-6 h-6 rounded-full bg-slate-800 flex items-center justify-center text-[10px] border border-white/5">
                            {course.instructor?.avatarEmoji || '👤'}
                        </div>
                        <span className="font-medium">{course.instructor?.name || 'AI Expert'}</span>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-white/5">
                        <div className="flex items-center gap-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                            <div className="flex items-center gap-1.5">
                                <Clock className="w-3 h-3 text-brand-500/50" />
                                <span>{totalLessons * 15}m</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <BookOpen className="w-3 h-3 text-brand-500/50" />
                                <span>{course.modules.length} Modules</span>
                            </div>
                        </div>

                        <div className="flex items-center gap-2">
                            <button
                                onClick={onDelete}
                                className="p-2 rounded-lg hover:bg-red-500/10 text-slate-600 hover:text-red-400 transition-colors"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                            <Button size="sm" className="h-8 w-8 p-0 rounded-full bg-brand-500 hover:bg-brand-400">
                                <Play className="w-3 h-3 fill-current ml-0.5" />
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </Card>
    );
};
