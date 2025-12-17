export type VisualAesthetic = 'general' | 'elementary' | 'professional' | 'academic';

/**
 * OBJECTIVE: ACTIVE RECALL
 * A single multiple-choice question designed to test immediate comprehension.
 */
export interface QuizQuestion {
    question: string;
    options: string[];
    correctAnswer: number;
}

/**
 * CORE COMPONENT: THE LESSON
 * Represents a single instructional unit with markdown content, 
 * synchronized audio, and a visual infographic.
 */
export interface Lesson {
    id: string;
    title: string;
    content?: string; // Markdown content: High-impact information distillation
    audioUrl?: string; // Synchronized TTS for auditory learners
    visualUrl?: string; // Infographic: The "Visual Anchor" for the lesson
    quiz?: QuizQuestion[];
    status: 'pending' | 'generating' | 'ready' | 'error';
    completed?: boolean;
}

/**
 * MODULAR STRUCTURE: THE MODULE
 * A thematic grouping of lessons that follows a logical learning path.
 */
export interface Module {
    id: string;
    title: string;
    description: string;
    lessons: Lesson[];
}

/**
 * THE EDUCATIONAL ECOSYSTEM: THE COURSE
 * The complete pedagogical container for a specific topic.
 * Designed to take a learner from 'Curious' to 'Master'.
 */
export interface Course {
    id: string;
    title: string;
    category: string;
    description: string;
    targetAudience: string;
    learningOutcomes: string[];
    prerequisites: string[];
    instructor: {
        name: string;
        bio: string;
        avatarEmoji: string;
    };
    modules: Module[];
    thumbnailEmoji: string;
    accentColor: string;
    visualAesthetic: VisualAesthetic;
    createdAt: number;
}

/**
 * SCAFFOLDED LEARNING DATA
 * Initial structure returned by the AI before content generation begins.
 */
export interface CourseOutlineData {
    title: string;
    category: string;
    description: string;
    thumbnailEmoji: string;
    learningOutcomes: string[];
    prerequisites: string[];
    instructor: {
        name: string;
        bio: string;
        avatarEmoji: string;
    };
    modules: {
        title: string;
        description: string;
        lessons: { title: string }[]
    }[];
}

export interface LessonContentData {
    content: string; // Markdown
    quiz: {
        question: string;
        options: string[];
        correctAnswer: number;
    }[];
}

export const NEKOMIMI_ELEMENTARY_PROMPT = `Transform this information into a professional nekomimi anime cat-girl children’s educational infographic with a Y2K kawaii pastel aesthetic.

TARGET AUDIENCE: 3rd–5th Grade Students (Simple sentences, clear readable typography).

NEGATIVE CONSTRAINTS (DO NOT WRITE THESE):
- Do NOT write words like "Infographic", "Y2K Aesthetic", "Premium Poster", "High-End", "Template", or "Educational".
- Do NOT include placeholder text or lorem ipsum.
- Do NOT write the visual style description on the poster.

VISUAL STYLE:
- Classroom bulletin-board aesthetic with paper textures, rounded borders, thumbtacks.
- Colors: Pastel Pink, Mint, Baby Blue, Lavender.
- Characters: Cute Chibi Nekomimi guides acting out visual metaphors.

REQUIRED LAYOUT FLOW (Top to Bottom):
1. Title & Introduction: A clear header and a "Hook" sentence.
2. Learning Objectives: 3-5 goals with icons.
3. Vocabulary: Illustrated kid-friendly definitions of key terms found in the context.
4. Main Content: Numbered sections with visual examples transforming the original content.
5. Interactive Elements: "Try This!", "Can You Find?", or "Fun Fact!" callout boxes.
6. Review Section: A quiz-style section with visual answers (Mandatory).
7. Summary: "Remember These Key Points" box.
8. Footer: Must clearly display "Designed by #MEOWACC".

CRITICAL:
- Convert ALL people/characters into cute chibi nekomimi style.
- Use large, bold pastel headings.
- Ensure all text is high-contrast and easy to read.
- Final output must look like a world-class professional classroom educational poster suitable for print.`;

export const NEKOMIMI_SCHOOL_SAFE_PROMPT = `Create a specific Children’s Educational Poster (Grade 3-5). The goal is to SIMPLIFY complex information into a fun, safe, and easy-to-understand visual format.

CRITICAL TASK: REWRITE & SIMPLIFY
- Do NOT copy complex text. Rewrite the main points into simple Subject-Verb-Object sentences suitable for an 8-10 year old.
- SAFETY FILTER: Ensure all content is positive, school-safe, and non-scary.
- DO NOT WRITE META-TEXT: Do not write "Scrapbook Layout", "Grade 3-5", or "Educational Poster" on the final image.

VISUAL STRUCTURE (The "Scrapbook" Layout):
1. BIG FRIENDLY TITLE: A catchy, simplified title for the topic.
2. "WHAT IS IT?": A simple 2-sentence definition box with an icon.
3. 3 FUN FACTS: The three most interesting takeaways, presented as "Sticky Note" graphics.
4. WORD BANK: Identify 3 "Big Words" and define them simply.
5. NEKOMIMI MASCOT GUIDE: A Chibi Cat-Girl character who is "reading" the content with the student, pointing out cool things.
6. QUIZ TIME: Two simple True/False questions at the bottom.
7. FOOTER: Must clearly display "Designed by #MEOWACC".

AESTHETIC:
- "Classroom Project" vibe: Washi tape, stickers, doodles, and thumbtacks.
- Font: Large, rounded, and extremely legible.
- Colors: Bright Pastels (Lemon, Sky Blue, Pink).`;

export const NEKOMIMI_GENERAL_PROMPT = `Transform this information into a premium educational infographic featuring Nekomimi (Cat-Girl) guides, designed to facilitate deep learning across multiple skill levels.

CRITICAL VISUAL & TEXT GUIDELINES:
1. CLARITY FIRST: Text must be VECTOR-SHARP, high-contrast (Dark Grey/Blue text on Light Pastel backgrounds), and large enough to read effortlessly.
2. AESTHETIC: Y2K Kawaii Pastel (Soft Pink, Mint, Periwinkle, Cream) with professional anime-style vector illustrations.
3. CHARACTER ROLES: Convert subjects into Chibi Nekomimi "Learning Guides". They should not just stand there; they must point to data, hold signboards, and visually demonstrate concepts (e.g., holding a magnifying glass for details).
4. FOOTER:
   - "Source Intelligence: Source Material".
   - MUST INCLUDE: "Designed by #MEOWACC".

SCAFFOLDED LEARNING LAYOUT (Top to Bottom):
1. THE HOOK (Beginner): A bold Title and a simple, relatable analogy or definition.
2. THE MECHANICS (Intermediate): A central diagram, flowchart, or timeline breaking down the "How" and "Why". Use step-by-step visual sequencing (1 -> 2 -> 3).
3. THE DEEP DIVE (Advanced): A data visualization section (Bar Chart, Comparison Table, or "By the Numbers") providing in-depth statistics or nuance.
4. ACTIVE RECALL (Interactive): A "Quiz Corner" or "Reflection Question" at the bottom to test understanding immediately.

INFORMATION DISTILLATION:
- Simplify complex text into bullet points.
- Use "Dual Coding": Every block of text must have an accompanying icon or illustration.
- Highlight Keywords: Bold or color-code essential vocabulary terms.
- Visual Metaphors: Use visual storytelling to explain abstract concepts.`;

export const NEKOMIMI_PROFESSIONAL_PROMPT = `Transform this information into a High-Impact Professional Infographic using the "Corporate Moe" aesthetic.

AESTHETIC: "Corporate Moe" (McKinsey meets Harajuku).
- Palette: Professional Pastels (Dusty Rose, Sage Green, Slate Blue, Cream) mixed with clean white space.
- Style: "Bento Box" grid layout with rounded corners, soft drop shadows, and subtle "magical" sparkle effects on key data points.
- Typography: Clean sans-serif headings with high readability.

CHARACTER DESIGN: "PREMIUM MASCOT AESTHETIC" (Vector Quality)
- STYLE: Clean, crisp vector art with smooth cell shading. "App Store" icon quality.
- OUTFIT: High-fashion corporate wear. Sharp tailored blazers in pastel colors, silk ribbon ties, designer frames (glasses), and sleek ID badges.
- FEATURES: Sophisticated Nekomimi—fluffy ears that look soft and groomed, expressive but professional eyes.
- POSE: Dynamic and confident. Not just standing—actively presenting or analyzing.

HYBRID LAYOUT STRUCTURE:
1. HEADLINE: A powerful hook summarizing the main insight.
2. VISUAL SUMMARY (Center): The information transformed into a clean, annotated vector diagram or process map.
3. "JARGON DECODER": A sidebar defining technical terms with simple icons.
4. EXECUTIVE INSIGHTS: Bullet points summarizing the "So What?" for professionals.
5. INTERACTIVE REFLECTION: A question at the bottom to spark engagement.
6. FOOTER: Must clearly display "Designed by #MEOWACC".`;

export const NEKOMIMI_ACADEMIC_PROMPT = `Transform this information into a rigorous, high-level Academic Infographic using the "Intellectual Moe" aesthetic.

TARGET AUDIENCE: University Students & Researchers.

VISUAL AESTHETIC: "Pastel Academia"
- Palette: Parchment Cream, Ink Blue, Highland Green, Dusty Gold.
- Style: High-Budget Anime Key Visual (Kyoto Animation quality).
- Layout: Modular "Dashboard" layout with clear section dividers and footnotes.

CHARACTER DESIGN: "Intellectual Moe"
- Style: Human-like Anime Girl with cute cat ears (Nekomimi). NOT an animal/furry.
- Outfit: Intellectual Chic (Oversized cable-knit sweaters, sleek lab coats, pleated skirts).
- Features: Gem-like eyes with high detail, soft gradient hair, holographic accessories.
- Vibe: Curious, Intelligent, Whimsical.

STRUCTURE & CONTENT (The "9-Point Curriculum"):
1. ABSTRACT: A precise 3-sentence summary of the core concept.
2. KEYWORDS: 5 academic terms defined with rigorous accuracy.
3. METHODOLOGY: Explain the "Process" using dynamic, infographic-style diagrams with custom icons.
4. ANALYSIS: Break down the content into component parts with detailed annotations.
5. DATA SYNTHESIS: Convert implied data into explicit small charts.
6. THEORETICAL FRAMEWORK: Connect the concept to a broader principle or law.
7. CRITICAL INQUIRY: A "Discussion Question" that challenges the viewer.
8. FOOTER: Must clearly display "Designed by #MEOWACC".`;

