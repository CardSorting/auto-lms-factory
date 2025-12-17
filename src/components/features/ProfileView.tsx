import React from 'react';
import { Card } from '../ui/Card';
import { Trophy, History, BookOpen, GraduationCap, Zap, Star, Shield, Award } from 'lucide-react';
import type { UserStats } from '../../hooks/useUserStats';

interface ProfileViewProps {
    stats: UserStats;
}

export const ProfileView: React.FC<ProfileViewProps> = ({ stats }) => {
    return (
        <div className="max-w-5xl mx-auto p-8 space-y-12">
            {/* Header / XP Progress */}
            <div className="flex flex-col md:flex-row items-center gap-10">
                <div className="relative">
                    <div className="w-32 h-32 rounded-[2.5rem] bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center text-5xl font-black border-4 border-slate-900 shadow-2xl relative z-10">
                        JD
                    </div>
                    <div className="absolute -bottom-2 -right-2 bg-yellow-500 rounded-2xl p-2 border-4 border-slate-950 z-20 shadow-xl">
                        <Trophy className="w-6 h-6 text-slate-950 fill-current" />
                    </div>
                    {/* Animated glow */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-brand-500/20 rounded-full blur-[40px] animate-pulse-slow" />
                </div>
                <div className="flex-1 space-y-6 text-center md:text-left">
                    <div>
                        <h1 className="text-4xl font-display font-black text-white mb-2">Scholar John Doe</h1>
                        <div className="flex flex-wrap justify-center md:justify-start gap-3">
                            <span className="px-3 py-1 bg-brand-500/20 border border-brand-500/30 rounded-full text-[10px] font-bold text-brand-400 uppercase tracking-widest">
                                Master Architect
                            </span>
                            <span className="px-3 py-1 bg-purple-500/20 border border-purple-500/30 rounded-full text-[10px] font-bold text-purple-400 uppercase tracking-widest">
                                AI Pioneer
                            </span>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <div className="flex justify-between items-end">
                            <div className="text-sm font-bold text-slate-400">Level {stats.level}</div>
                            <div className="text-sm font-bold text-brand-400">{stats.xp} / {(stats.level * 10) ** 2 * 100} XP</div>
                        </div>
                        <div className="h-3 w-full bg-slate-800 rounded-full overflow-hidden border border-white/5">
                            <div
                                className="h-full bg-gradient-to-r from-brand-500 to-purple-500 shadow-[0_0_15px_rgba(14,165,233,0.5)] transition-all duration-1000"
                                style={{ width: `${(stats.xp % 1000) / 10}%` }}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: "XP Points", value: stats.xp, icon: Zap, color: "text-blue-400" },
                    { label: "Lessons Done", value: stats.lessonsFinished, icon: BookOpen, color: "text-green-400" },
                    { label: "Certificates", value: stats.coursesCompleted, icon: Award, color: "text-purple-400" },
                    { label: "Current Streak", value: `${stats.streak} Days`, icon: Star, color: "text-yellow-400" }
                ].map((stat, i) => (
                    <Card key={i} className="glass-panel p-6 border-white/5 hover:border-brand-500/20 transition-all group">
                        <div className="space-y-4">
                            <div className={`w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center ${stat.color} group-hover:scale-110 transition-transform`}>
                                <stat.icon className="w-5 h-5" />
                            </div>
                            <div>
                                <div className="text-2xl font-display font-extrabold text-white">{stat.value}</div>
                                <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{stat.label}</div>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>

            {/* Badges Section */}
            <div className="space-y-8">
                <h2 className="text-2xl font-display font-bold text-white flex items-center gap-3">
                    <Shield className="w-6 h-6 text-brand-400" />
                    Achievements & Recognition
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {stats.badges.map((badge) => (
                        <Card
                            key={badge.id}
                            className={`glass-panel p-6 border-white/5 transition-all group relative overflow-hidden ${badge.unlockedAt ? 'opacity-100 border-yellow-500/20' : 'opacity-40 grayscale'
                                }`}
                        >
                            {badge.unlockedAt && (
                                <div className="absolute -top-12 -right-12 w-24 h-24 bg-yellow-500/10 rounded-full blur-2xl group-hover:bg-yellow-500/20 transition-all" />
                            )}
                            <div className="text-4xl mb-4 group-hover:scale-125 transition-transform duration-500 inline-block">{badge.icon}</div>
                            <div className="space-y-1">
                                <h4 className="font-bold text-white">{badge.name}</h4>
                                <p className="text-xs text-slate-500">{badge.description}</p>
                            </div>
                            {badge.unlockedAt && (
                                <div className="mt-4 text-[10px] font-bold text-yellow-500 uppercase tracking-tighter">
                                    Unlocked {new Date(badge.unlockedAt).toLocaleDateString()}
                                </div>
                            )}
                        </Card>
                    ))}
                </div>
            </div>

            {/* Recent Activity */}
            <div className="space-y-8">
                <h2 className="text-2xl font-display font-bold text-white flex items-center gap-3">
                    <History className="w-6 h-6 text-purple-400" />
                    Recent Activity
                </h2>
                <Card className="glass-panel border-white/5 overflow-hidden">
                    <div className="divide-y divide-white/5">
                        {[
                            { action: "Finished Lesson", detail: "Intro to Neural Networks", time: "2 hours ago", icon: BookOpen },
                            { action: "Earned XP", detail: "Quiz Master Bonus (+50 XP)", time: "3 hours ago", icon: Zap },
                            { action: "Started Course", detail: "Advanced React Patterns", time: "Yesterday", icon: GraduationCap }
                        ].map((item, i) => (
                            <div key={i} className="flex items-center gap-4 p-4 hover:bg-white/[0.02] transition-colors">
                                <div className="w-10 h-10 rounded-lg bg-slate-900 border border-white/5 flex items-center justify-center text-slate-500">
                                    <item.icon className="w-5 h-5" />
                                </div>
                                <div className="flex-1">
                                    <div className="text-sm font-bold text-white">{item.action}</div>
                                    <div className="text-xs text-slate-500">{item.detail}</div>
                                </div>
                                <div className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">{item.time}</div>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>
        </div>
    );
};
