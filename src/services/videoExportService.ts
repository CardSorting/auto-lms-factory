
import type { Lesson } from '../types';
import { decodeAudioBlob, processAudioTrack } from '../utils/audioProcessing';
import { drawFrame, CANVAS_SIZE } from '../utils/canvasRenderer';
// @ts-ignore
import * as Mp4Muxer from 'mp4-muxer';

// WebCodecs Type Declarations
declare class VideoEncoder {
    constructor(init: { output: (chunk: any, meta: any) => void; error: (e: any) => void });
    state: "configured" | "closed" | "unconfigured";
    encodeQueueSize: number;
    configure(config: { codec: string; width: number; height: number; bitrate: number; framerate: number }): void;
    encode(frame: VideoFrame, options?: { keyFrame: boolean }): void;
    flush(): Promise<void>;
    close(): void;
}

declare class VideoFrame {
    constructor(image: CanvasImageSource, init?: { timestamp: number });
    close(): void;
}

const FPS = 30;
const VIDEO_BITRATE = 4_000_000; // 4 Mbps
const AUDIO_BITRATE = 128_000;

export type ProgressCallback = (percent: number) => void;

/**
 * Renders a lesson into an MP4 Blob.
 */
export const renderLessonToVideo = async (
    lesson: Lesson,
    moduleTitle: string,
    onProgress: ProgressCallback
): Promise<Blob> => {

    // 1. Validation & Setup
    if (typeof VideoEncoder === 'undefined') {
        throw new Error("WebCodecs API not supported.");
    }

    if (!lesson.audioUrl) throw new Error("No audio available for this lesson.");

    // Fetch Audio Blob
    const audioResponse = await fetch(lesson.audioUrl);
    const audioBlob = await audioResponse.blob();

    onProgress(5);

    // 2. Decode Audio
    const audioBuffer = await decodeAudioBlob(audioBlob);

    // 3. Load Image
    let image: HTMLImageElement | null = null;
    if (lesson.visualUrl) {
        image = await new Promise((resolve) => {
            const img = new Image();
            img.crossOrigin = "anonymous";
            img.onload = () => resolve(img);
            img.onerror = () => resolve(null);
            img.src = lesson.visualUrl!;
        });
    }

    // 4. Setup Encoders & Muxer
    const muxer = new Mp4Muxer.Muxer({
        target: new Mp4Muxer.ArrayBufferTarget(),
        video: { codec: 'avc', width: CANVAS_SIZE, height: CANVAS_SIZE },
        audio: { codec: 'aac', numberOfChannels: audioBuffer.numberOfChannels, sampleRate: audioBuffer.sampleRate },
        fastStart: 'in-memory',
    });

    const videoEncoder = new VideoEncoder({
        output: (chunk, meta) => muxer.addVideoChunk(chunk, meta),
        error: (e) => console.error("VideoEncoder error", e)
    });

    // We need to use the AudioEncoder from standard lib or the polyfill types
    // The 'AudioEncoder' was declared in audioProcessing.ts, we need to ensure it's available here too or reuse the declaration
    // Since we are in a module, we can redeclare or trust the browser global.
    // @ts-ignore
    const audioEncoder = new AudioEncoder({
        output: (chunk, meta) => muxer.addAudioChunk(chunk, meta),
        error: (e) => console.error("AudioEncoder error", e)
    });

    try {
        videoEncoder.configure({
            codec: 'avc1.4d002a', // Main Profile Level 4.2
            width: CANVAS_SIZE,
            height: CANVAS_SIZE,
            bitrate: VIDEO_BITRATE,
            framerate: FPS
        });

        audioEncoder.configure({
            codec: 'mp4a.40.2',
            numberOfChannels: audioBuffer.numberOfChannels,
            sampleRate: audioBuffer.sampleRate,
            bitrate: AUDIO_BITRATE
        });

        onProgress(10);

        // 5. Encode Audio Track
        const signal = new AbortController().signal; // TODO: Implement proper abort support
        processAudioTrack(audioEncoder, audioBuffer, signal);

        // 6. Render & Encode Video Track
        const canvas = document.createElement('canvas'); // Not offscreen for wider compatibility if needed, but offscreen is faster.
        canvas.width = CANVAS_SIZE;
        canvas.height = CANVAS_SIZE;
        const ctx = canvas.getContext('2d', { alpha: false });
        if (!ctx) throw new Error("Could not create canvas context");

        const duration = audioBuffer.duration;
        const totalFrames = Math.ceil(duration * FPS);

        for (let frameIdx = 0; frameIdx < totalFrames; frameIdx++) {
            if (videoEncoder.state !== 'configured') throw new Error("VideoEncoder closed unexpectedly");

            // Backpressure
            if (videoEncoder.encodeQueueSize > 5) {
                await new Promise(r => setTimeout(r, 10));
            }

            const timeInSeconds = frameIdx / FPS;
            const timestampMicro = timeInSeconds * 1_000_000;

            // Draw
            drawFrame({ ctx, lesson, moduleTitle, timeInSeconds, image });

            // Encode
            // @ts-ignore
            const frame = new VideoFrame(canvas, { timestamp: timestampMicro });
            videoEncoder.encode(frame, { keyFrame: frameIdx % (FPS * 2) === 0 });
            frame.close();

            // Report Progress (10% -> 100%)
            if (frameIdx % 30 === 0) {
                onProgress(10 + (frameIdx / totalFrames) * 90);
            }
        }

        // 7. Flush & Finalize
        await audioEncoder.flush();
        await videoEncoder.flush();
        muxer.finalize();

        const buffer = muxer.target.buffer;
        return new Blob([buffer], { type: 'video/mp4' });

    } finally {
        // Cleanup
        if (videoEncoder.state !== 'closed') videoEncoder.close();
        if (audioEncoder.state !== 'closed') audioEncoder.close();
    }
};
