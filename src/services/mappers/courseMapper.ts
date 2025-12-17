import type { Course, CourseOutlineData, VisualAesthetic } from '../../types';

export const mapOutlineToCourse = (data: CourseOutlineData, audience: string, aesthetic: VisualAesthetic): Course => {
    return {
        id: crypto.randomUUID(),
        title: data.title,
        category: data.category,
        description: data.description,
        targetAudience: audience,
        learningOutcomes: data.learningOutcomes || [],
        prerequisites: data.prerequisites || [],
        instructor: data.instructor || {
            name: "AI Instructor",
            bio: "Expert automated educator.",
            avatarEmoji: "🤖"
        },
        thumbnailEmoji: data.thumbnailEmoji,
        accentColor: '#0ea5e9',
        visualAesthetic: aesthetic,
        createdAt: Date.now(),
        modules: data.modules.map((m, mIdx) => ({
            id: `mod-${mIdx}`,
            title: m.title,
            description: m.description,
            lessons: m.lessons.map((l, lIdx) => ({
                id: `les-${mIdx}-${lIdx}`,
                title: l.title,
                status: 'pending'
            }))
        }))
    };
};
