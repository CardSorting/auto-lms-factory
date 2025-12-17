import { useState } from 'react';

import { LessonSidebar } from './components/layout/LessonSidebar';
import { Dashboard } from './components/features/Dashboard';
import { LessonPlayer } from './components/features/LessonPlayer';
import { useAudioPlayer } from './hooks/useAudioPlayer';
import { useCourseManager } from './hooks/useCourseManager';
import { useUserStats } from './hooks/useUserStats';
import { CourseOverview } from './components/features/CourseOverview';
import { AppSidebar } from './components/layout/AppSidebar';

import { ProfileView } from './components/features/ProfileView';
import { CommunityView } from './components/features/CommunityView';

function App() {

  const [activeTab, setActiveTab] = useState('dashboard');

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

  const { stats } = useUserStats(courses);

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



  // Determine what to show in the main area based on activeTab and activeCourse
  const renderMainContent = () => {
    if (course) {
      if (activeLessonModulePair) {
        return (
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
        );
      }
      return (
        <CourseOverview
          course={course}
          onStartLesson={(id) => {
            setActiveLessonId(id);
          }}
        />
      );
    }

    switch (activeTab) {
      case 'dashboard':
        return (
          <Dashboard
            courses={courses}
            stats={stats}
            onSelectCourse={(id) => setActiveCourseId(id)}
            onDeleteCourse={deleteCourse}
            onGenerate={generateOutline}
            isGenerating={isGeneratingOutline}
          />
        );

      case 'community':
      case 'leaderboard':
        return <CommunityView />;
      case 'my-learning':
        return (
          <Dashboard
            courses={courses}
            stats={stats}
            onSelectCourse={(id) => setActiveCourseId(id)}
            onDeleteCourse={deleteCourse}
            onGenerate={generateOutline}
            isGenerating={isGeneratingOutline}
          />
        );
      case 'settings':
        return <ProfileView stats={stats} />;
      default:
        return (
          <Dashboard
            courses={courses}
            stats={stats}
            onSelectCourse={(id) => setActiveCourseId(id)}
            onDeleteCourse={deleteCourse}
            onGenerate={generateOutline}
            isGenerating={isGeneratingOutline}
          />
        );
    }
  };

  return (
    <div className={`min-h-screen bg-slate-950 text-slate-100 flex selection:bg-brand-500/30 ${course ? 'overflow-hidden' : ''}`}>

      {!course && (
        <AppSidebar activeTab={activeTab} onTabChange={setActiveTab} />
      )}

      {course && (
        <LessonSidebar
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
      )}

      <main className={`flex-1 transition-all duration-300 ${!course ? 'pl-20 md:pl-64' : ''} overflow-y-auto relative custom-scrollbar bg-slate-950`}>
        {/* Background Gradient Mesh */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-900/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-900/10 rounded-full blur-[100px]" />
        </div>

        <div className="relative z-0">
          {renderMainContent()}
        </div>
      </main>
    </div>
  );
}

export default App;


