import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Sparkles, KeyRound } from 'lucide-react';
import { setApiKey } from '../../services/geminiService';

interface ApiKeyModalProps {
    onSuccess: () => void;
}

export const ApiKeyModal: React.FC<ApiKeyModalProps> = ({ onSuccess }) => {
    const [key, setKey] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!key.trim()) return;

        setLoading(true);
        // Simulate verification or just set it
        setApiKey(key);
        setTimeout(() => {
            onSuccess();
            setLoading(false);
        }, 500);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
            <Card variant="glass" className="w-full max-w-md space-y-8 p-10 relative overflow-hidden">
                {/* Decorative background glow */}
                <div className="absolute -top-20 -right-20 w-64 h-64 bg-brand-500/20 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />

                <div className="relative text-center space-y-4">
                    <div className="w-20 h-20 bg-gradient-to-tr from-brand-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto shadow-2xl shadow-brand-500/30 transform rotate-3">
                        <Sparkles className="w-10 h-10 text-white" />
                    </div>
                    <div>
                        <h2 className="text-3xl font-display font-bold text-white tracking-tight">Auto LMS Factory</h2>
                        <p className="text-slate-400 mt-2">Enter the Studio to begin creating world-class courses.</p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="relative space-y-6">
                    <div className="space-y-4">
                        <Input
                            label="Gemini API Key"
                            type="password"
                            placeholder="AIzaSy..."
                            value={key}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setKey(e.target.value)}
                            className="bg-black/20 border-white/10 focus:border-brand-500/50"
                        />
                        <p className="text-xs text-slate-500 text-center">
                            Your key is stored in memory only and never sent to our servers.
                        </p>
                    </div>
                    <Button
                        type="submit"
                        className="w-full py-4 text-base font-bold bg-gradient-to-r from-brand-600 to-purple-600 hover:from-brand-500 hover:to-purple-500 border-0 shadow-xl shadow-brand-900/50"
                        disabled={!key}
                        isLoading={loading}
                    >
                        <KeyRound className="w-4 h-4" />
                        Access Studio
                    </Button>
                </form>
            </Card>
        </div>
    );
};
