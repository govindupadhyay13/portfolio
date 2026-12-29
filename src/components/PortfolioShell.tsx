"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { projects } from "@/content/projects";
import { timelineItems } from "@/content/timeline";
import type { Project, TimelineItem } from "@/lib/content-schema";
import { useReducedMotionPreference } from "@/lib/motion";
import { getProgressForSection } from "@/lib/scroll-progress";
import { soundEngine } from "@/lib/sound";
import { SiteNav } from "@/components/navigation/SiteNav";
import { IntroSection } from "@/components/intro/IntroSection";
import { ContractPrologue } from "@/components/intro/ContractPrologue";
import { JourneyController } from "@/components/journey/JourneyController";
import { AchievementsSection } from "@/components/sections/AchievementsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ResearchSection } from "@/components/sections/ResearchSection";
import { LeadershipSection } from "@/components/sections/LeadershipSection";
import { FinalGoalSection } from "@/components/sections/FinalGoalSection";
import { ProjectDetail } from "@/components/project/ProjectDetail";
import { Footer } from "@/components/shared/Footer";

const OBSERVED_SECTIONS = [
  "top",
  "decision",
  "timeline",
  "achievements",
  "projects",
  "research",
  "leadership",
  "contact",
];

export function PortfolioShell() {
  const { reducedMotion, toggleLowMotion } = useReducedMotionPreference();
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [activeSection, setActiveSection] = useState("top");
  const [journeyProgress, setJourneyProgress] = useState(0);
  const [activeMilestone, setActiveMilestone] = useState<TimelineItem>(
    timelineItems[0]
  );

  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const detailTriggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute(
      "data-reduced-motion",
      reducedMotion ? "true" : "false"
    );
  }, [reducedMotion]);

  // Synchronise active navigation highlight with visible section
  useEffect(() => {
    const elements = OBSERVED_SECTIONS.map((id) =>
      document.getElementById(id)
    ).filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -45% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const navigateToSection = useCallback(
    (sectionId: string) => {
      setActiveSection(sectionId);
      setJourneyProgress(getProgressForSection(sectionId));

      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({
          behavior: reducedMotion ? "auto" : "smooth",
          block: "start",
        });
      }
    },
    [reducedMotion]
  );

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    soundEngine.setEnabled(next);
    if (next) {
      soundEngine.playMilestoneTick();
    }
  };

  const handleOpenProjectDetail = (
    project: Project,
    triggerEl: HTMLElement | null
  ) => {
    detailTriggerRef.current = triggerEl;
    setSelectedProject(project);
  };

  const handleCloseProjectDetail = () => {
    setSelectedProject(null);
    window.requestAnimationFrame(() => {
      detailTriggerRef.current?.focus();
    });
  };

  const handleSelectLinkedProject = (projectId: string) => {
    const match = projects.find((p) => p.id === projectId);
    if (match) {
      setSelectedProject(match);
    } else {
      navigateToSection("projects");
    }
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)] stadium-atmosphere">
      <SiteNav
        activeSection={activeSection}
        journeyProgress={journeyProgress}
        activeMilestoneLabel={activeMilestone?.shortLabel}
        onNavigateSection={navigateToSection}
        reducedMotion={reducedMotion}
        onToggleReducedMotion={toggleLowMotion}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
      />

      <main id="main-content">
        <IntroSection
          reducedMotion={reducedMotion}
          onSkipIntro={() => navigateToSection("decision")}
          onJumpToProjects={() => navigateToSection("projects")}
          onKickoff={() => {
            soundEngine.playKickoff();
            navigateToSection("decision");
          }}
        />

        <ContractPrologue
          onEnterTimeline={() => {
            soundEngine.playKickoff();
            navigateToSection("timeline");
          }}
        />

        <JourneyController
          items={timelineItems}
          reducedMotion={reducedMotion}
          onProgressChange={setJourneyProgress}
          onActiveMilestoneChange={setActiveMilestone}
          onJumpToProjects={() => navigateToSection("projects")}
          onSelectLinkedProject={handleSelectLinkedProject}
        />

        <AchievementsSection />

        <ProjectsSection
          onOpenDetail={handleOpenProjectDetail}
          onJumpToEnd={() => navigateToSection("contact")}
        />

        <ResearchSection />

        <LeadershipSection />

        <FinalGoalSection reducedMotion={reducedMotion} />
      </main>

      <Footer />

      <ProjectDetail
        project={selectedProject}
        onClose={handleCloseProjectDetail}
      />
    </div>
  );
}
