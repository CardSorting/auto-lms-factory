import { useState, useEffect, useRef, useCallback } from 'react';
import type { Lesson } from '../types';
import { decodeAudioData } from '../utils/audioUtils';

const SAMPLE_RATE = 24000;

export const useAudioPlayer = () => {
    const [audioContext, setAudioContext] = useState<AudioContext | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const audioSourceRef = useRef<AudioBufferSourceNode | null>(null);

    // Initialize Audio Context interaction
    useEffect(() => {
        const handleInteract = () => {
            if (!audioContext) {
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
                if (AudioContextClass) {
                    setAudioContext(new AudioContextClass());
                }
            } else if (audioContext.state === 'suspended') {
                audioContext.resume();
            }
        };

        window.addEventListener('click', handleInteract);
        window.addEventListener('keydown', handleInteract);
        return () => {
            window.removeEventListener('click', handleInteract);
            window.removeEventListener('keydown', handleInteract);
        };
    }, [audioContext]);

    const stop = useCallback(() => {
        if (audioSourceRef.current) {
            try {
                audioSourceRef.current.stop();
            } catch (e) {
                // Ignore errors if already stopped
            }
            audioSourceRef.current = null;
        }
        setIsPlaying(false);
    }, []);

    const play = useCallback(async (lesson: Lesson) => {
        if (!lesson.audioUrl || !audioContext) return;

        if (isPlaying) {
            stop();
            return;
        }

        try {
            let buffer: AudioBuffer;
            if (lesson.audioUrl.startsWith('raw-pcm:')) {
                const base64 = lesson.audioUrl.replace('raw-pcm:', '');
                buffer = await decodeAudioData(base64, audioContext, SAMPLE_RATE);
            } else {
                // Handle other formats or skip
                return;
            }

            const source = audioContext.createBufferSource();
            source.buffer = buffer;
            source.connect(audioContext.destination);
            source.onended = () => setIsPlaying(false);
            source.start();
            audioSourceRef.current = source;
            setIsPlaying(true);
        } catch (e) {
            console.error("Play failed", e);
            setIsPlaying(false);
        }
    }, [audioContext, isPlaying, stop]);

    return {
        isPlaying,
        play,
        stop,
        audioContext
    };
};
