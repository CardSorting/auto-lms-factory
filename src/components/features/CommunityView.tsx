import React from 'react';
import { Card } from '../ui/Card';
import { MessageSquare, Users, TrendingUp, Trophy, Star, Heart } from 'lucide-react';

export const CommunityView: React.FC = () => {
    const discussions = [
        { id: 1, user: "Alex Porter", topic: "Best way to optimize neural weights?", replies: 24, likes: 156, category: "Neural Networks" },
        { id: 2, user: "Sarah Chen", topic: "Just finished the Architecture Masterclass!", replies: 12, likes: 89, category: "Architecture" },
        { id: 3, user: "Marco Rossi", topic: "Study group for Advanced React next week?", replies: 45, likes: 67, category: "Development" },
    ];

    const leaders = [
        { rank: 1, name: "Dr. Knowledge", xp: "15,400", avatar: "👨‍🔬" },
        { rank: 2, name: "Code Queen", xp: "14,200", avatar: "👩‍💻" },
        { rank: 3, name: "Pixel Master", xp: "12,900", avatar: "🎨" },
        { rank: 4, name: "Silent Learner", xp: "11,500", avatar: "🥷" },
    ];

    return (
        <div className="max-w-6xl mx-auto p-8 space-y-12">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div>
                    <h1 className="text-4xl font-display font-black text-white">Global Community</h1>
                    <p className="text-slate-500">Learn, share, and compete with 1.2M scholars worldwide.</p>
                </div>
                <div className="flex gap-4">
                    <div className="px-6 py-3 bg-white/5 rounded-2xl border border-white/5 flex items-center gap-3">
                        <Users className="w-5 h-5 text-brand-400" />
                        <div>
                            <div className="text-lg font-bold text-white">12,402</div>
                            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Online Now</div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-12">
                {/* Main Discussion Feed */}
                <div className="lg:col-span-2 space-y-8">
                    <h2 className="text-2xl font-display font-bold text-white flex items-center gap-3">
                        <MessageSquare className="w-6 h-6 text-purple-400" />
                        Active Discussions
                    </h2>
                    <div className="space-y-4">
                        {discussions.map((d) => (
                            <Card key={d.id} className="glass-panel p-6 border-white/5 hover:border-brand-500/20 transition-all cursor-pointer group">
                                <div className="space-y-4">
                                    <div className="flex justify-between items-start">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center border border-white/5 text-xs text-slate-400">
                                                {d.user[0]}
                                            </div>
                                            <div className="text-sm font-bold text-white">{d.user}</div>
                                            <span className="text-[10px] font-bold px-2 py-0.5 bg-brand-500/10 text-brand-400 rounded-full uppercase tracking-tighter border border-brand-500/20">
                                                {d.category}
                                            </span>
                                        </div>
                                        <span className="text-[10px] font-bold text-slate-600 uppercase">2h ago</span>
                                    </div>
                                    <h3 className="text-lg font-bold text-slate-200 group-hover:text-brand-400 transition-colors">{d.topic}</h3>
                                    <div className="flex items-center gap-6 pt-2">
                                        <div className="flex items-center gap-2 text-xs text-slate-500">
                                            <MessageSquare className="w-4 h-4" />
                                            {d.replies} replies
                                        </div>
                                        <div className="flex items-center gap-2 text-xs text-slate-500">
                                            <Heart className="w-4 h-4" />
                                            {d.likes} likes
                                        </div>
                                        <div className="flex items-center gap-2 text-xs text-slate-500">
                                            <TrendingUp className="w-4 h-4" />
                                            Hot Thread
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>

                {/* Leaderboard Sidebar */}
                <div className="space-y-8">
                    <h2 className="text-2xl font-display font-bold text-white flex items-center gap-3">
                        <Trophy className="w-6 h-6 text-yellow-400" />
                        Leaderboard
                    </h2>
                    <Card className="glass-panel border-white/5 overflow-hidden">
                        <div className="divide-y divide-white/5">
                            {leaders.map((l) => (
                                <div key={l.rank} className="p-4 flex items-center gap-4 hover:bg-white/[0.02] transition-colors">
                                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm ${l.rank === 1 ? 'bg-yellow-500/20 text-yellow-500 border border-yellow-500/30' :
                                            l.rank === 2 ? 'bg-slate-300/20 text-slate-300 border border-slate-300/30' :
                                                l.rank === 3 ? 'bg-orange-800/20 text-orange-800 border border-orange-800/30' :
                                                    'bg-slate-800 text-slate-500'
                                        }`}>
                                        {l.rank}
                                    </div>
                                    <div className="text-2xl">{l.avatar}</div>
                                    <div className="flex-1 min-w-0">
                                        <div className="text-sm font-bold text-white truncate">{l.name}</div>
                                        <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{l.xp} XP</div>
                                    </div>
                                    {l.rank <= 3 && <Star className={`w-4 h-4 ${l.rank === 1 ? 'text-yellow-500 fill-current' : 'text-slate-600'}`} />}
                                </div>
                            ))}
                        </div>
                        <div className="p-4 bg-slate-900/50 border-t border-white/5 text-center">
                            <button className="text-xs font-bold text-brand-400 hover:text-brand-300 transition-colors uppercase tracking-widest">
                                View Full Rankings
                            </button>
                        </div>
                    </Card>

                    {/* Community Stats */}
                    <Card className="glass-panel p-6 border-white/5 space-y-6">
                        <h4 className="text-sm font-bold text-white uppercase tracking-widest text-slate-500">Community Stats</h4>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center">
                                <span className="text-xs text-slate-400">Total Courses Created</span>
                                <span className="text-sm font-bold text-white">842,501</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-xs text-slate-400">Total Lessons Finished</span>
                                <span className="text-sm font-bold text-white">12.5M</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-xs text-slate-400">Global Learning Time</span>
                                <span className="text-sm font-bold text-white">450 Years</span>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};
