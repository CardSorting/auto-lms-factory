import { useState, useCallback, useRef, useEffect } from 'react';
import type { Course } from '../types';
import { generateCourseOutline, generateLessonContent, generateSpeech, generateExplainerImage } from '../services/geminiService';
import { mapOutlineToCourse } from '../services/mappers/courseMapper';

const STORAGE_KEY = 'auto_lms_courses';

export const useCourseManager = () => {
    const [courses, setCourses] = useState<Course[]>([]);
    const [activeCourseId, setActiveCourseId] = useState<string | null>(null);
    const [isGeneratingOutline, setIsGeneratingOutline] = useState(false);
    const [activeLessonId, setActiveLessonId] = useState<string | null>(null);
    const [autoGenerationProgress, setAutoGenerationProgress] = useState<{ current: number, total: number } | null>(null);

    // Load courses on mount
    useEffect(() => {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            try {
                setCourses(JSON.parse(saved));
            } catch (e) {
                console.error("Failed to load courses", e);
            }
        }
    }, []);

    // Save courses on change
    useEffect(() => {
        if (courses.length > 0) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(courses));
        }
    }, [courses]);

    const course = courses.find(c => c.id === activeCourseId) || null;
    const courseRef = useRef<Course | null>(null);
    useEffect(() => {
        courseRef.current = course;
    }, [course]);

    const generateOutline = useCallback(async (topic: string, audience: string, aesthetic: any = 'general') => {
        setIsGeneratingOutline(true);
        try {
            const data = await generateCourseOutline(topic, audience, aesthetic);
            const newCourse = mapOutlineToCourse(data, audience, aesthetic);
            setCourses(prev => [...prev, newCourse]);
            setActiveCourseId(newCourse.id);
        } catch (e) {
            console.error("Failed to generate outline:", e);
            alert("Failed to generate outline: " + e);
        } finally {
            setIsGeneratingOutline(false);
        }
    }, []);

    const processLessonGeneration = useCallback(async (courseId: string, modIdx: number, lesIdx: number) => {
        try {
            const currentCourse = courseRef.current;
            if (!currentCourse || currentCourse.id !== courseId) return;

            const module = currentCourse.modules[modIdx];
            const lesson = module.lessons[lesIdx];
            const aesthetic = currentCourse.visualAesthetic || 'general';

            // 1. Content
            const contentData = await generateLessonContent(currentCourse.title, module.title, lesson.title, aesthetic);

            // 2. Audio
            let audioUrl = undefined;
            try {
                const audioBase64 = await generateSpeech(contentData.content.slice(0, 4000));
                audioUrl = `raw-pcm:${audioBase64}`;
            } catch (e) {
                console.error("Audio failed", e);
            }

            // 3. Visual
            let visualUrl = undefined;
            try {
                visualUrl = await generateExplainerImage(lesson.title, contentData.content, aesthetic);
            } catch (e) {
                console.error("Visual failed", e);
            }

            setCourses(prev => prev.map(c => {
                if (c.id !== courseId) return c;
                const updatedCourse = { ...c };
                updatedCourse.modules = [...c.modules];
                updatedCourse.modules[modIdx] = { ...c.modules[modIdx] };
                updatedCourse.modules[modIdx].lessons = [...c.modules[modIdx].lessons];
                updatedCourse.modules[modIdx].lessons[lesIdx] = {
                    ...c.modules[modIdx].lessons[lesIdx],
                    content: contentData.content,
                    quiz: contentData.quiz,
                    audioUrl,
                    visualUrl,
                    status: 'ready'
                };
                return updatedCourse;
            }));

        } catch (e) {
            console.error(e);
            setCourses(prev => prev.map(c => {
                if (c.id !== courseId) return c;
                const failedCourse = { ...c };
                failedCourse.modules = [...c.modules];
                failedCourse.modules[modIdx] = { ...c.modules[modIdx] };
                failedCourse.modules[modIdx].lessons = [...c.modules[modIdx].lessons];
                failedCourse.modules[modIdx].lessons[lesIdx] = {
                    ...c.modules[modIdx].lessons[lesIdx],
                    status: 'error'
                };
                return failedCourse;
            }));
        }
    }, []);

    const generateLesson = useCallback(async (modIdx: number, lesIdx: number) => {
        const currentCourse = courseRef.current;
        if (!currentCourse) return;

        // Optimistic update
        setCourses(prev => prev.map(c => {
            if (c.id !== currentCourse.id) return c;
            const newCourse = { ...c };
            newCourse.modules = [...c.modules];
            newCourse.modules[modIdx] = { ...c.modules[modIdx] };
            newCourse.modules[modIdx].lessons = [...c.modules[modIdx].lessons];
            newCourse.modules[modIdx].lessons[lesIdx] = {
                ...c.modules[modIdx].lessons[lesIdx],
                status: 'generating'
            };
            return newCourse;
        }));

        await processLessonGeneration(currentCourse.id, modIdx, lesIdx);
    }, [processLessonGeneration]);

    const autoGenerateAll = useCallback(async () => {
        const currentCourse = courseRef.current;
        if (!currentCourse) return;

        const pendingLessons: { m: number, l: number }[] = [];
        for (let m = 0; m < currentCourse.modules.length; m++) {
            for (let l = 0; l < currentCourse.modules[m].lessons.length; l++) {
                if (currentCourse.modules[m].lessons[l].status === 'pending') {
                    pendingLessons.push({ m, l });
                }
            }
        }

        if (pendingLessons.length === 0) return;

        setAutoGenerationProgress({ current: 0, total: pendingLessons.length });

        for (let i = 0; i < pendingLessons.length; i++) {
            const { m, l } = pendingLessons[i];
            await generateLesson(m, l);
            setAutoGenerationProgress({ current: i + 1, total: pendingLessons.length });
        }

        setAutoGenerationProgress(null);
    }, [generateLesson]);

    const setLessonCompleted = useCallback((lessonId: string, completed: boolean) => {
        setCourses(prev => prev.map(c => {
            if (c.id !== activeCourseId) return c;
            const newCourse = structuredClone(c);
            for (const mod of newCourse.modules) {
                const lesson = mod.lessons.find(l => l.id === lessonId);
                if (lesson) {
                    lesson.completed = completed;
                    break;
                }
            }
            return newCourse;
        }));
    }, [activeCourseId]);

    const deleteCourse = useCallback((id: string) => {
        setCourses(prev => prev.filter(c => c.id !== id));
        if (activeCourseId === id) setActiveCourseId(null);
    }, [activeCourseId]);

    return {
        course,
        courses,
        activeCourseId,
        setActiveCourseId,
        isGeneratingOutline,
        activeLessonId,
        setActiveLessonId,
        autoGenerationProgress,
        generateOutline,
        generateLesson,
        autoGenerateAll,
        setLessonCompleted,
        deleteCourse
    };
};
