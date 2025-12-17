export interface QuizQuestion {
    question: string;
    options: string[];
    correctAnswer: number;
}

export interface Lesson {
    id: string;
    title: string;
    content?: string; // Markdown content
    audioUrl?: string; // Blob URL for TTS audio
    visualUrl?: string; // URL/Base64 for Infographic
    quiz?: QuizQuestion[];
    status: 'pending' | 'generating' | 'ready' | 'error';
    completed?: boolean;
}

export interface Module {
    id: string;
    title: string;
    description: string;
    lessons: Lesson[];
}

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
    createdAt: number;
}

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
