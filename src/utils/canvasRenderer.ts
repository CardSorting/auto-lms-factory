
import type { Lesson } from '../types';

export const CANVAS_SIZE = 1080;
const FONT_FACE = 'Inter, system-ui, sans-serif';

interface DrawFrameOptions {
    ctx: OffscreenCanvasRenderingContext2D | CanvasRenderingContext2D;
    lesson: Lesson;
    moduleTitle: string;
    timeInSeconds: number;
    image: HTMLImageElement | null;
}

/**
 * Renders a single frame to the canvas context.
 */
export const drawFrame = ({ ctx, lesson, moduleTitle, timeInSeconds, image }: DrawFrameOptions) => {
    // Clear
    ctx.fillStyle = '#0f172a'; // slate-950
    ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

    // Draw Background Image
    if (image && image.width) {
        const scale = Math.max(CANVAS_SIZE / image.width, CANVAS_SIZE / image.height);
        const x = (CANVAS_SIZE / 2) - (image.width / 2) * scale;
        const y = (CANVAS_SIZE / 2) - (image.height / 2) * scale;

        ctx.globalAlpha = 0.6; // Darken it a bit
        ctx.drawImage(image, x, y, image.width * scale, image.height * scale);
        ctx.globalAlpha = 1;
    }

    // Gradient Overlay for Text Readability
    const gradient = ctx.createLinearGradient(0, 0, 0, CANVAS_SIZE);
    gradient.addColorStop(0, 'rgba(15, 23, 42, 0.4)');
    gradient.addColorStop(0.5, 'rgba(15, 23, 42, 0.1)');
    gradient.addColorStop(1, 'rgba(15, 23, 42, 0.9)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

    // Text Configuration
    ctx.textAlign = 'center';
    ctx.fillStyle = 'white';

    // Module Title (Top)
    ctx.font = `600 32px ${FONT_FACE}`;
    ctx.fillStyle = '#94a3b8'; // slate-400
    ctx.fillText(moduleTitle.toUpperCase(), CANVAS_SIZE / 2, 80);

    // Lesson Title (Center-ish)
    ctx.font = `800 60px ${FONT_FACE}`;
    ctx.fillStyle = '#f8fafc'; // slate-50
    drawWrappedText(ctx, lesson.title, CANVAS_SIZE / 2, CANVAS_SIZE / 2 - 50, CANVAS_SIZE - 200, 80);

    // Progress Bar (Bottom)
    // Optional: Based on time? We assume we receive total duration if we want a real progress bar.
    // For now, simple spinning element or static footer?
    // Let's just put a footer text.

    ctx.font = `400 24px ${FONT_FACE}`;
    ctx.fillStyle = '#64748b'; // slate-500
    ctx.fillText("Auto LMS Factory Generated Course", CANVAS_SIZE / 2, CANVAS_SIZE - 40);

    // Animated Elements (Simple Pulse)
    const pulse = Math.sin(timeInSeconds * 3) * 0.5 + 0.5; // 0 to 1
    ctx.beginPath();
    ctx.arc(CANVAS_SIZE / 2, CANVAS_SIZE - 120, 10 + pulse * 5, 0, Math.PI * 2);
    ctx.fillStyle = '#6366f1'; // brand-500
    ctx.fill();
};

/**
 * Draws text wrapped within a specific width.
 */
function drawWrappedText(
    ctx: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D,
    text: string,
    x: number,
    y: number,
    maxWidth: number,
    lineHeight: number
) {
    const words = text.split(' ');
    let line = '';
    const lines: string[] = [];

    for (let n = 0; n < words.length; n++) {
        const testLine = line + words[n] + ' ';
        const metrics = ctx.measureText(testLine);
        const testWidth = metrics.width;
        if (testWidth > maxWidth && n > 0) {
            lines.push(line);
            line = words[n] + ' ';
        } else {
            line = testLine;
        }
    }
    lines.push(line);

    let currentY = y - ((lines.length - 1) * lineHeight) / 2; // Vertically center the block around y

    for (let i = 0; i < lines.length; i++) {
        ctx.fillText(lines[i], x, currentY);
        currentY += lineHeight;
    }
}
