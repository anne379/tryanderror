import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, Flame, LogOut, PencilLine, Sparkles, Target, UserCircle2 } from 'lucide-react';
import DashboardLayout from './dashboard/DashboardLayout';
import TopNav from './dashboard/TopNav';
import AskCard from './dashboard/AskCard';
import FocusCard from './dashboard/FocusCard';
import HeroTrackCard from './dashboard/HeroTrackCard';
import OverviewPanel from './dashboard/OverviewPanel';
import PracticeLibrary from './dashboard/PracticeLibrary';
import StreakCard from './dashboard/StreakCard';
import {
  courseCatalog,
  dashboardGoalLabelMap,
  dashboardHeroViews,
  dashboardMetrics,
  dashboardMockCards,
  dashboardNavItems,
  dashboardProgressCards,
  dashboardRecentActivities,
  dashboardShortcutItems,
  defaultDashboardProfile,
  defaultDashboardUser,
} from '../data/dashboardData';

const sectionTransition = {
  duration: 0.38,
  ease: [0.22, 1, 0.36, 1],
};

function ProgressSection({ progressCards, recentActivities }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={sectionTransition}
      className="rounded-[36px] border border-[var(--lumi-dash-border)] bg-[var(--lumi-dash-surface)] p-6 shadow-[var(--lumi-dash-shadow)] transition-colors duration-300 md:p-7"
    >
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--lumi-dash-text-soft)]">
            Progress View
          </p>
          <h2 className="text-[30px] font-semibold leading-[1.02] tracking-[-0.04em] text-[var(--lumi-dash-text)]">
            Your learning momentum
          </h2>
          <p className="mt-2 max-w-[54ch] text-sm leading-7 text-[var(--lumi-dash-text-muted)]">
            A cleaner snapshot of consistency, accuracy, and recent performance across your selected
            courses.
          </p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {progressCards.map((card, index) => {
          const Icon = card.icon;

          return (
            <motion.article
              key={card.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.28,
                delay: 0.08 + index * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="rounded-[30px] border border-[var(--lumi-dash-border)] bg-[var(--lumi-dash-surface-soft)] p-5 shadow-[var(--lumi-dash-shadow)] transition-colors duration-300"
            >
              <div className={`mb-5 inline-flex h-14 w-14 items-center justify-center rounded-[20px] bg-gradient-to-br text-white shadow-[var(--lumi-dash-shadow)] ${card.tileClass}`}>
                <Icon className="h-6 w-6" />
              </div>

              <div className="mb-2 flex items-start justify-between gap-4">
                <h3 className="text-lg font-semibold tracking-[-0.03em] text-[var(--lumi-dash-text)]">
                  {card.title}
                </h3>
                <span className="rounded-full bg-[var(--lumi-dash-accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--lumi-dash-accent)]">
                  {card.value}
                </span>
              </div>

              <p className="text-sm leading-7 text-[var(--lumi-dash-text-muted)]">{card.description}</p>
            </motion.article>
          );
        })}
      </div>

      <div className="mt-6 rounded-[30px] border border-[var(--lumi-dash-border)] bg-[var(--lumi-dash-surface-soft)] p-5 transition-colors duration-300 md:p-6">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--lumi-dash-text-soft)]">
              Recent activity
            </p>
            <h3 className="mt-1 text-xl font-semibold tracking-[-0.03em] text-[var(--lumi-dash-text)]">
              Latest practice signals
            </h3>
          </div>
        </div>

        <div className="space-y-3">
          {recentActivities.map((activity) => (
            <div
              key={activity.id}
              className="flex items-center justify-between gap-4 rounded-[24px] border border-[var(--lumi-dash-border)] bg-[var(--lumi-dash-surface)] px-4 py-3 transition-colors duration-300"
            >
              <div>
                <p className="font-medium text-[var(--lumi-dash-text)]">{activity.title}</p>
                <p className="text-sm text-[var(--lumi-dash-text-muted)]">{activity.date}</p>
              </div>
              <span className="rounded-full bg-[var(--lumi-dash-accent-soft)] px-3 py-1 text-sm font-semibold text-[var(--lumi-dash-accent)]">
                {activity.score}
              </span>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

export default function ExamPrepGhana({
  userData,
  onboardingProfile,
  onSubjectSelect,
  onMockExamStart,
  onLogout,
  onEditOnboarding,
  theme,
  onThemeToggle,
}) {
  const [activeItem, setActiveItem] = useState('home');
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const displayUser = {
    firstName: userData?.first_name || defaultDashboardUser.firstName,
    lastName: userData?.last_name || defaultDashboardUser.lastName,
    level: userData?.yearsOfStudy || defaultDashboardUser.level,
    subscription: userData?.subscription || defaultDashboardUser.subscription,
  };

  const profile = onboardingProfile || defaultDashboardProfile;
  const goalLabels = (profile.goals || [])
    .map((goalId) => dashboardGoalLabelMap[goalId])
    .filter(Boolean);

  const selectedCourses = courseCatalog.filter((course) =>
    (profile.courses || []).includes(course.name)
  );

  const practiceCourses = selectedCourses.length
    ? selectedCourses
    : courseCatalog.filter((course) => defaultDashboardProfile.courses.includes(course.name));

  const streakMessage =
    dashboardMetrics.streakCount > 0
      ? 'Keep your rhythm alive with one short focused revision session today.'
      : 'Start a fresh streak today with a quick high-value practice block.';

  const heroTrack = useMemo(() => {
    const baseTrack = dashboardHeroViews[activeItem];

    if (activeItem !== 'home') {
      return baseTrack;
    }

    return {
      ...baseTrack,
      level: displayUser.level,
      description: goalLabels[0]
        ? `Stay focused on ${goalLabels[0].toLowerCase()} with a calm study flow built around your selected courses.`
        : baseTrack.description,
      metadata: [
        `${practiceCourses.length} selected courses`,
        ...(goalLabels.length ? goalLabels.slice(0, 2) : []),
        'Focused daily practice',
      ].slice(0, 3),
    };
  }, [activeItem, displayUser.level, goalLabels, practiceCourses.length]);

  const shortcuts = useMemo(
    () =>
      dashboardShortcutItems.map((item) => ({
        ...item,
        isActive:
          (activeItem === 'home' && item.id === 'daily-practice') ||
          (activeItem === 'mock' && item.id === 'mock-hub') ||
          (activeItem === 'progress' && item.id === 'focus-goals'),
      })),
    [activeItem]
  );

  const overviewSummaryItems = useMemo(() => {
    const coursePreview = practiceCourses
      .slice(0, 2)
      .map((course) => course.shortLabel || course.name)
      .join(' / ');

    const modeSummary = {
      home: {
        value: 'Practice',
        detail: 'Best for regular revision and fast warm-up sessions.',
      },
      mock: {
        value: 'Mock Exams',
        detail: 'Best for simulating exam pressure and pacing.',
      },
      progress: {
        value: 'Progress',
        detail: 'Best for reviewing signals and choosing the next focus.',
      },
    };

    return [
      {
        id: 'primary-goal',
        label: 'Primary Goal',
        value: goalLabels[0] || 'Steady revision',
        detail:
          goalLabels.length > 1
            ? `${goalLabels.length} goals selected for this term.`
            : 'A single clear target makes study easier to sustain.',
        icon: Target,
        tone: 'accent',
      },
      {
        id: 'active-courses',
        label: 'Active Courses',
        value: `${practiceCourses.length} subjects`,
        detail: practiceCourses.length
          ? coursePreview + (practiceCourses.length > 2 ? ` +${practiceCourses.length - 2} more` : '')
          : 'Choose courses during onboarding to personalize this view.',
        icon: BookOpen,
        tone: 'success',
      },
      {
        id: 'study-streak',
        label: 'Current Streak',
        value: `${dashboardMetrics.streakCount} days`,
        detail:
          dashboardMetrics.streakCount > 0
            ? 'Protect it with one focused session today.'
            : 'Start a new streak with one short practice block.',
        icon: Flame,
        tone: 'warm',
      },
      {
        id: 'current-mode',
        label: 'Current Mode',
        value: modeSummary[activeItem].value,
        detail: modeSummary[activeItem].detail,
        icon: Sparkles,
        tone: 'neutral',
      },
    ];
  }, [activeItem, goalLabels, practiceCourses]);

  const handleShortcutSelect = (item) => {
    if (item.id === 'daily-practice') {
      setActiveItem('home');
      return;
    }

    if (item.id === 'mock-hub') {
      setActiveItem('mock');
      return;
    }

    if (item.id === 'focus-goals') {
      setActiveItem('progress');
      return;
    }

    if (item.id === 'premium-tools') {
      window.location.href = '/pricing';
      return;
    }

    if (item.id === 'revision-notes') {
      onEditOnboarding?.();
    }
  };

  const renderLowerSection = () => {
    if (activeItem === 'mock') {
      return (
        <PracticeLibrary
          eyebrow="Mock Exams"
          title="Timed practice and exam readiness"
          subtitle="Use guided simulations and structured review cards to build comfort before full mock sessions."
          buttonLabel="Start mock exam"
          onButtonClick={onMockExamStart}
          items={dashboardMockCards.map((card) => ({
            ...card,
            name: card.title,
            footerLabel: 'Open mock flow',
          }))}
          onItemClick={() => onMockExamStart?.()}
        />
      );
    }

    if (activeItem === 'progress') {
      return (
        <ProgressSection
          progressCards={dashboardProgressCards}
          recentActivities={dashboardRecentActivities}
        />
      );
    }

    return (
      <PracticeLibrary
        eyebrow="Practice Library"
        title="Your selected courses"
        subtitle="A focused set of subjects based on your onboarding choices, ready for quick daily revision."
        buttonLabel="Try mock hub"
        onButtonClick={() => setActiveItem('mock')}
        items={practiceCourses}
        onItemClick={onSubjectSelect}
      />
    );
  };

  const profileMenu = (
    <AnimatePresence>
      {showProfileMenu ? (
        <>
          <motion.button
            type="button"
            aria-label="Close profile menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40"
            style={{ backgroundColor: 'var(--lumi-dash-overlay)' }}
            onClick={() => setShowProfileMenu(false)}
          />

          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed right-6 top-[106px] z-50 w-[280px] rounded-[28px] border border-[var(--lumi-dash-border)] bg-[var(--lumi-dash-surface)] p-4 shadow-[var(--lumi-dash-shadow-strong)] transition-colors duration-300"
          >
            <div className="flex items-start gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-[18px] bg-[var(--lumi-dash-accent-soft)] text-[var(--lumi-dash-accent)]">
                <UserCircle2 className="h-6 w-6" />
              </span>

              <div className="min-w-0">
                <p className="truncate text-base font-semibold text-[var(--lumi-dash-text)]">
                  {displayUser.firstName} {displayUser.lastName}
                </p>
                <p className="mt-1 text-sm text-[var(--lumi-dash-text-muted)]">{displayUser.level}</p>
                <p className="mt-1 text-sm text-[var(--lumi-dash-text-soft)]">{displayUser.subscription}</p>
              </div>
            </div>

            <div className="my-4 h-px bg-[var(--lumi-dash-border)]" />

            <div className="space-y-2">
              <button
                type="button"
                onClick={() => {
                  setShowProfileMenu(false);
                  onEditOnboarding?.();
                }}
                className="lumi-dash-focus-ring inline-flex w-full items-center gap-3 rounded-[18px] px-3 py-3 text-left text-sm font-medium text-[var(--lumi-dash-text)] transition-colors duration-200 hover:bg-[var(--lumi-dash-surface-soft)]"
              >
                <PencilLine className="h-4 w-4 text-[var(--lumi-dash-accent)]" />
                <span>Edit onboarding</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowProfileMenu(false);
                  onLogout?.();
                }}
                className="lumi-dash-focus-ring inline-flex w-full items-center gap-3 rounded-[18px] px-3 py-3 text-left text-sm font-medium text-[#d14f5c] transition-colors duration-200 hover:bg-[rgba(209,79,92,0.08)]"
              >
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </button>
            </div>
          </motion.div>
        </>
      ) : null}
    </AnimatePresence>
  );

  return (
    <DashboardLayout
      topNav={
        <TopNav
          navItems={dashboardNavItems}
          activeItem={activeItem}
          onItemChange={setActiveItem}
          onPremiumClick={() => {
            window.location.href = '/pricing';
          }}
          streakCount={dashboardMetrics.streakCount}
          progressPercent={dashboardMetrics.progressPercent}
          theme={theme}
          onThemeToggle={onThemeToggle}
          onProfileClick={() => setShowProfileMenu((current) => !current)}
        />
      }
      sideRail={
        <>
          <FocusCard
            userName={displayUser.firstName}
            goals={goalLabels}
            courses={practiceCourses.map((course) => course.name)}
            onEdit={onEditOnboarding}
          />
          <AskCard onAsk={() => setActiveItem('home')} />
          <StreakCard
            streakCount={dashboardMetrics.streakCount}
            streakDays={dashboardMetrics.streakDays}
            message={streakMessage}
          />
        </>
      }
      hero={
        <HeroTrackCard
          track={heroTrack}
          onPrimaryAction={() => {
            if (activeItem === 'mock') {
              onMockExamStart?.();
              return;
            }

            if (activeItem === 'progress') {
              setActiveItem('progress');
              return;
            }

            if (practiceCourses[0]) {
              onSubjectSelect?.(practiceCourses[0]);
            }
          }}
        />
      }
      overviewSection={
        <OverviewPanel
          shortcuts={shortcuts}
          onShortcutSelect={handleShortcutSelect}
          summaryItems={overviewSummaryItems}
        />
      }
      lowerSection={renderLowerSection()}
      profileMenu={profileMenu}
    />
  );
}
