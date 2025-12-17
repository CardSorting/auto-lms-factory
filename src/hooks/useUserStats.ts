import { useState, useEffect } from 'react';
import type { Course } from '../types';

export interface Badge {
    id: string;
    name: string;
    description: string;
    icon: string;
    unlockedAt?: number;
}

export interface UserStats {
    xp: number;
    level: number;
    streak: number;
    coursesStarted: number;
    coursesCompleted: number;
    lessonsFinished: number;
    totalLearningMinutes: number;
    badges: Badge[];
}

const DEFAULT_BADGES: Badge[] = [
    { id: 'first_course', name: 'Early Bird', description: 'Start your first course', icon: '🐣' },
    { id: 'quiz_master', name: 'Quiz Master', description: 'Get 100% on a quiz', icon: '🎯' },
    { id: 'fast_learner', name: 'Speed Demon', description: 'Complete a course in one day', icon: '⚡' },
    { id: 'streak_3', name: 'consistent', description: '3 day learning streak', icon: '🔥' }
];

export const useUserStats = (courses: Course[]) => {
    const [stats, setStats] = useState<UserStats>(() => {
        const saved = localStorage.getItem('user_stats');
        if (saved) return JSON.parse(saved);
        return {
            xp: 0,
            level: 1,
            streak: 0,
            coursesStarted: 0,
            coursesCompleted: 0,
            lessonsFinished: 0,
            totalLearningMinutes: 0,
            badges: DEFAULT_BADGES
        };
    });

    useEffect(() => {
        // Recalculate basic stats from courses
        const started = courses.length;
        const finishedLessons = courses.reduce((acc, c) =>
            acc + c.modules.reduce((mAcc, m) =>
                mAcc + m.lessons.filter(l => l.completed).length, 0
            ), 0
        );

        const completed = courses.filter(c => {
            const total = c.modules.reduce((acc, m) => acc + m.lessons.length, 0);
            const done = c.modules.reduce((acc, m) => acc + m.lessons.filter(l => l.completed).length, 0);
            return total > 0 && done === total;
        }).length;

        // Simple XP formula: 100 XP per lesson, 500 XP per course completion
        const newXp = (finishedLessons * 100) + (completed * 500);
        const newLevel = Math.floor(Math.sqrt(newXp / 100)) + 1;

        setStats(prev => {
            const next = {
                ...prev,
                coursesStarted: started,
                lessonsFinished: finishedLessons,
                coursesCompleted: completed,
                xp: newXp,
                level: newLevel
            };

            // Check for badge unlocks
            if (started > 0 && !next.badges.find(b => b.id === 'first_course')?.unlockedAt) {
                next.badges = next.badges.map(b => b.id === 'first_course' ? { ...b, unlockedAt: Date.now() } : b);
            }

            return next;
        });
    }, [courses]);

    useEffect(() => {
        localStorage.setItem('user_stats', JSON.stringify(stats));
    }, [stats]);

    return { stats, setStats };
};
