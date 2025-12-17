import { useState } from 'react';
import { ApiKeyModal } from './components/features/ApiKeyModal';
import { Sidebar } from './components/layout/Sidebar';
import { Dashboard } from './components/features/Dashboard';
import { LessonPlayer } from './components/features/LessonPlayer';
import { useAudioPlayer } from './hooks/useAudioPlayer';
import { useCourseManager } from './hooks/useCourseManager';

import { CourseOverview } from './components/features/CourseOverview';

function App() {
  const [hasKey, setHasKey] = useState(false);

  const {
    course,
    courses,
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
  } = useCourseManager();

  const {
    isPlaying,
    play: playAudio,
    stop: stopAudio
  } = useAudioPlayer();

  const activeLessonModulePair = activeLessonId && course
    ? course.modules.flatMap(m => m.lessons.map(l => ({ l, mTitle: m.title }))).find(p => p.l.id === activeLessonId)
    : null;

  const allLessons = course ? course.modules.flatMap(m => m.lessons) : [];
  const currentIndex = allLessons.findIndex(l => l.id === activeLessonId);
  const nextLessonId = currentIndex >= 0 && currentIndex < allLessons.length - 1 ? allLessons[currentIndex + 1].id : null;
  const prevLessonId = currentIndex > 0 ? allLessons[currentIndex - 1].id : null;

  if (!hasKey) {
    return <ApiKeyModal onSuccess={() => setHasKey(true)} />;
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex overflow-hidden selection:bg-brand-500/30">

      {/* Conditional Layout */}
      {course ? (
        <>
          <Sidebar
            course={course}
            activeLessonId={activeLessonId}
            onSelectLesson={(id) => {
              stopAudio();
              setActiveLessonId(id);
            }}
            onGenerateLesson={generateLesson}
            onAutoGenerateAll={autoGenerateAll}
            autoGenerationProgress={autoGenerationProgress}
            onBackToDashboard={() => {
              stopAudio();
              setActiveCourseId(null);
              setActiveLessonId(null);
            }}
          />

          <main className="flex-1 overflow-y-auto relative custom-scrollbar bg-slate-950">
            {/* Background Gradient Mesh */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-900/10 rounded-full blur-[120px]" />
              <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-900/10 rounded-full blur-[100px]" />
            </div>

            <div className="relative z-0">
              {activeLessonModulePair ? (
                <LessonPlayer
                  lesson={activeLessonModulePair.l}
                  moduleTitle={activeLessonModulePair.mTitle}
                  isPlaying={isPlaying}
                  onTogglePlay={() => playAudio(activeLessonModulePair.l)}
                  onMarkComplete={(isComplete: boolean) => setLessonCompleted(activeLessonModulePair.l.id, isComplete)}
                  onBackToOverview={() => {
                    stopAudio();
                    setActiveLessonId(null);
                  }}
                  onNextLesson={nextLessonId ? () => {
                    stopAudio();
                    setActiveLessonId(nextLessonId);
                  } : undefined}
                  onPrevLesson={prevLessonId ? () => {
                    stopAudio();
                    setActiveLessonId(prevLessonId);
                  } : undefined}
                />
              ) : (
                <CourseOverview
                  course={course}
                  onStartLesson={(id) => {
                    setActiveLessonId(id);
                  }}
                />
              )}
            </div>
          </main>
        </>
      ) : (
        <Dashboard
          courses={courses}
          onSelectCourse={(id) => setActiveCourseId(id)}
          onDeleteCourse={deleteCourse}
          onGenerate={generateOutline}
          isGenerating={isGeneratingOutline}
        />
      )}
    </div>
  );
}

export default App;

