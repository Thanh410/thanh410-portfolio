"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import {
  ArrowRight,
  Award,
  Briefcase,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Globe,
  GraduationCap,
  Layers,
  Lock,
  Mail,
  MapPin,
  Maximize2,
  Menu,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";
import {
  ENGINEERING_PILLARS,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  UI_TEXT,
  type Locale,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/profile";
import { ArchitectureBlueprint } from "@/components/ArchitectureBlueprint";
import { HeroBlueprintDiagram } from "@/components/HeroBlueprintDiagram";

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 0.5C5.65 0.5 0.5 5.65 0.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 2.9-.39c.98 0 1.97.13 2.9.39 2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.07.78 2.15 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35 0.5 12 0.5z" />
    </svg>
  );
}

export function PortfolioClient() {
  const [locale, setLocale] = useState<Locale>("en");
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("all");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeScreenshotIdx, setActiveScreenshotIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [cvMenuOpen, setCvMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const cvMenuRef = useRef<HTMLDivElement>(null);
  const t = UI_TEXT[locale];

  const openProjectModal = (project: ProjectItem) => {
    setSelectedProject(project);
    setActiveScreenshotIdx(0);
    setLightboxOpen(false);
  };

  const closeProjectModal = () => {
    setLightboxOpen(false);
    setSelectedProject(null);
  };

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (cvMenuRef.current && !cvMenuRef.current.contains(event.target as Node)) {
        setCvMenuOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        if (lightboxOpen) {
          setLightboxOpen(false);
          return;
        }
        setSelectedProject(null);
        setCvMenuOpen(false);
        setMobileMenuOpen(false);
      } else if (lightboxOpen && selectedProject?.screenshots?.length) {
        const count = selectedProject.screenshots.length;
        if (event.key === "ArrowRight") {
          setActiveScreenshotIdx((idx) => (idx + 1) % count);
        } else if (event.key === "ArrowLeft") {
          setActiveScreenshotIdx((idx) => (idx - 1 + count) % count);
        }
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxOpen, selectedProject]);

  const filteredProjects =
    activeFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const getBadgeStyle = (color: ProjectItem["badgeColor"]) => {
    switch (color) {
      case "indigo":
        return "bg-indigo-600 text-white";
      case "slate":
        return "bg-slate-800 text-white";
      case "blue":
      default:
        return "bg-blue-600 text-white";
    }
  };

  return (
    <div className="min-h-screen flex flex-col blueprint-grid text-slate-900">
      {/* Top Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand Logo */}
          <a
            href="#overview"
            className="flex items-center gap-2.5 text-slate-900 transition-opacity hover:opacity-85"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white shadow-sm shadow-blue-600/20">
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="3" width="7" height="7" rx="1.5" />
                <rect x="14" y="3" width="7" height="7" rx="1.5" />
                <rect x="14" y="14" width="7" height="7" rx="1.5" />
                <path d="M10 6.5h4M17.5 10v4" />
              </svg>
            </span>
            <span className="text-base font-extrabold tracking-tight">
              {PROFILE.brand}
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
            <a
              href="#overview"
              className="text-slate-900 font-semibold transition-colors hover:text-blue-600"
            >
              {t.nav.overview}
            </a>
            <a
              href="#projects"
              className="transition-colors hover:text-blue-600"
            >
              {t.nav.projects}
            </a>
            <a
              href="#approach"
              className="transition-colors hover:text-blue-600"
            >
              {t.nav.approach}
            </a>
            <a
              href="#experience"
              className="transition-colors hover:text-blue-600"
            >
              {t.nav.experience}
            </a>
            <a
              href="#stack"
              className="transition-colors hover:text-blue-600"
            >
              {t.nav.stack}
            </a>
            <a
              href="#contact"
              className="transition-colors hover:text-blue-600"
            >
              {t.nav.contact}
            </a>
          </nav>

          {/* Right Controls: Language Switch + Download CV Dropdown */}
          <div className="hidden md:flex items-center gap-3">
            <div
              className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs font-semibold"
              role="group"
              aria-label="Language switcher"
            >
              <button
                type="button"
                onClick={() => setLocale("en")}
                className={`rounded-md px-2.5 py-1 transition-all cursor-pointer ${
                  locale === "en"
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLocale("vi")}
                className={`rounded-md px-2.5 py-1 transition-all cursor-pointer ${
                  locale === "vi"
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                VI
              </button>
            </div>

            <div className="relative" ref={cvMenuRef}>
              <button
                type="button"
                onClick={() => setCvMenuOpen((open) => !open)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition-all hover:bg-blue-700 cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                <span>{t.nav.downloadCv}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${
                    cvMenuOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {cvMenuOpen && (
                <div className="absolute right-0 mt-2 w-72 rounded-xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-900/10">
                  <a
                    href={PROFILE.cvFiles.fullstack.href}
                    download
                    onClick={() => setCvMenuOpen(false)}
                    className="flex items-start gap-3 rounded-lg p-2.5 transition-colors hover:bg-slate-50"
                  >
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                      <FileText className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="text-xs font-bold text-slate-900">
                        {PROFILE.cvFiles.fullstack.label[locale]}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {PROFILE.cvFiles.fullstack.subtitle[locale]}
                      </div>
                    </div>
                  </a>
                  <a
                    href={PROFILE.cvFiles.ai.href}
                    download
                    onClick={() => setCvMenuOpen(false)}
                    className="mt-1 flex items-start gap-3 rounded-lg p-2.5 transition-colors hover:bg-slate-50"
                  >
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                      <Sparkles className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="text-xs font-bold text-slate-900">
                        {PROFILE.cvFiles.ai.label[locale]}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {PROFILE.cvFiles.ai.subtitle[locale]}
                      </div>
                    </div>
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={() => setLocale(locale === "en" ? "vi" : "en")}
              className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700"
            >
              {locale === "en" ? "VI" : "EN"}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle Menu"
              className="rounded-lg border border-slate-200 bg-white p-2 text-slate-700"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
            <div className="flex flex-col gap-3 text-sm font-medium text-slate-700">
              <a href="#overview" onClick={() => setMobileMenuOpen(false)}>
                {t.nav.overview}
              </a>
              <a href="#projects" onClick={() => setMobileMenuOpen(false)}>
                {t.nav.projects}
              </a>
              <a href="#approach" onClick={() => setMobileMenuOpen(false)}>
                {t.nav.approach}
              </a>
              <a href="#experience" onClick={() => setMobileMenuOpen(false)}>
                {t.nav.experience}
              </a>
              <a href="#stack" onClick={() => setMobileMenuOpen(false)}>
                {t.nav.stack}
              </a>
              <a href="#contact" onClick={() => setMobileMenuOpen(false)}>
                {t.nav.contact}
              </a>
              <div className="mt-2 grid grid-cols-1 gap-2 border-t border-slate-100 pt-3">
                <a
                  href={PROFILE.cvFiles.fullstack.href}
                  download
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white"
                >
                  <Download className="h-3.5 w-3.5" />
                  {PROFILE.cvFiles.fullstack.label[locale]}
                </a>
                <a
                  href={PROFILE.cvFiles.ai.href}
                  download
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800"
                >
                  <Download className="h-3.5 w-3.5" />
                  {PROFILE.cvFiles.ai.label[locale]}
                </a>
              </div>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section
          id="overview"
          className="relative overflow-hidden border-b border-slate-200/70"
        >
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              {/* Left Column */}
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/90 bg-blue-50/80 px-3.5 py-1.5 text-xs font-semibold text-blue-700">
                  <span className="h-2 w-2 rounded-full bg-blue-600" />
                  <span>{t.hero.badge}</span>
                </div>

                <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[54px] lg:leading-[1.08]">
                  {PROFILE.fullName}
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                  {t.hero.subtitle}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-blue-600/25 transition-all hover:bg-blue-700 hover:shadow-md"
                  >
                    <span>{t.hero.ctaProjects}</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-800 shadow-xs transition-all hover:border-slate-300 hover:bg-slate-50"
                  >
                    <span>{t.hero.ctaContact}</span>
                  </a>
                </div>

                {/* Compact Trust Row */}
                <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-500 sm:text-sm">
                  <span className="inline-flex items-center gap-1.5">
                    <Briefcase className="h-3.5 w-3.5 text-blue-600" />
                    {t.hero.trustExp}
                  </span>
                  <span className="text-slate-300">·</span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-blue-600" />
                    {t.hero.trustLoc}
                  </span>
                  <span className="text-slate-300">·</span>
                  <span className="inline-flex items-center gap-1.5">
                    <Terminal className="h-3.5 w-3.5 text-blue-600" />
                    {t.hero.trustCert}
                  </span>
                </div>
              </div>

              {/* Right Column — Floating Blueprint Architecture Cards */}
              <div className="lg:col-span-6">
                <HeroBlueprintDiagram />
              </div>
            </div>
          </div>
        </section>

        {/* Featured Projects Section */}
        <section id="projects" className="py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <div className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-600">
                  {t.projects.eyebrow}
                </div>
                <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                  {t.projects.title}
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
                  {t.projects.subtitle}
                </p>
              </div>

              {/* Interactive Filter Pills */}
              <div className="inline-flex flex-wrap self-start rounded-xl border border-slate-200 bg-white p-1 shadow-xs">
                {(["all", "automation", "enterprise", "fullstack"] as const).map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveFilter(filter)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                      activeFilter === filter
                        ? "bg-blue-600 text-white shadow-xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {t.projects.filters[filter]}
                  </button>
                ))}
              </div>
            </div>

            {/* Elevated White Project Cards */}
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  onClick={() => openProjectModal(project)}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[0_8px_24px_-12px_rgba(15,23,42,0.08)] transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-[0_16px_36px_-14px_rgba(37,99,235,0.18)] cursor-pointer"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center rounded-full px-3 py-1 text-[11px] font-semibold ${getBadgeStyle(
                          project.badgeColor
                        )}`}
                      >
                        {project.badge[locale]}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[10.5px] font-medium ${
                          project.access === "public"
                            ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/80"
                            : "bg-slate-100 text-slate-600 ring-1 ring-slate-200/80"
                        }`}
                      >
                        {project.access === "public" ? (
                          <Globe className="h-3 w-3" />
                        ) : (
                          <Lock className="h-3 w-3" />
                        )}
                        <span>
                          {project.access === "public"
                            ? t.projects.accessPublic
                            : t.projects.accessPrivate}
                        </span>
                      </span>
                    </div>

                    <h3 className="mt-4 text-lg font-bold tracking-tight text-slate-900 transition-colors group-hover:text-blue-600">
                      {project.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {project.summary[locale]}
                    </p>

                    {project.benchmarks && (
                      <div className="mt-3.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                        {project.benchmarks.map((item) => (
                          <div
                            key={item.label}
                            className="rounded-lg border border-blue-100 bg-blue-50/50 px-2.5 py-1.5"
                          >
                            <div className="font-mono text-[10px] uppercase tracking-wide text-slate-500">
                              {item.label}
                            </div>
                            <div className="font-mono text-xs font-bold text-blue-700">
                              {item.value}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-slate-200/90 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4 text-xs">
                    <span className="inline-flex items-center gap-1.5 font-medium text-slate-500">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      {project.metric[locale]}
                    </span>
                    <div className="flex items-center gap-3">
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 rounded-md bg-blue-600 px-2.5 py-1 font-semibold text-white transition-colors hover:bg-blue-700"
                        >
                          <span>{t.projects.liveDemo}</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 font-semibold text-slate-700 transition-colors hover:text-blue-600"
                        >
                          <GitHubIcon className="h-3.5 w-3.5" />
                          <span>{t.projects.viewSource}</span>
                        </a>
                      )}
                      <span className="inline-flex items-center gap-1 font-semibold text-blue-600 transition-transform group-hover:translate-x-0.5">
                        {t.projects.viewDetails}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* How I Engineer & Ship Section */}
        <section
          id="approach"
          className="border-t border-slate-200/70 bg-white/85 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-600">
              {t.approach.eyebrow}
            </div>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              {t.approach.title}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
              {t.approach.subtitle}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {ENGINEERING_PILLARS.map((pillar) => (
                <div
                  key={pillar.id}
                  className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition-colors hover:border-blue-200"
                >
                  <span className="inline-flex rounded-md bg-blue-50 px-2 py-0.5 font-mono text-xs font-bold text-blue-600">
                    {pillar.code}
                  </span>
                  <h3 className="mt-3 text-sm font-bold text-slate-900">
                    {pillar.title[locale]}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {pillar.description[locale]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Experience Timeline Section */}
        <section
          id="experience"
          className="border-t border-slate-200/70 bg-white/70 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-600">
              {t.experience.eyebrow}
            </div>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              {t.experience.title}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
              {t.experience.subtitle}
            </p>

            <div className="mt-10 space-y-6">
              {EXPERIENCES.map((exp) => (
                <div
                  key={exp.id}
                  className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition-colors hover:border-blue-200"
                >
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                    <div>
                      <h3 className="text-base font-bold text-slate-900 sm:text-lg">
                        {exp.role[locale]}
                      </h3>
                      <div className="mt-1 flex flex-wrap items-center gap-2 text-sm font-medium text-blue-600">
                        <span>{exp.company}</span>
                        <span className="text-slate-300">·</span>
                        <span className="text-slate-500">{exp.location[locale]}</span>
                      </div>
                    </div>
                    <span className="inline-flex self-start rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-xs font-semibold text-slate-700">
                      {exp.period}
                    </span>
                  </div>

                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-600">
                    {exp.highlights[locale].map((line, index) => (
                      <li key={index} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-100 pt-4">
                    {exp.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-blue-50/70 px-2.5 py-0.5 font-mono text-[11px] font-medium text-blue-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Tech Stack, Education & Certificates */}
        <section
          id="stack"
          className="border-t border-slate-200/70 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-600">
              {t.stack.eyebrow}
            </div>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              {t.stack.title}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
              {t.stack.subtitle}
            </p>

            {/* Skill Matrix Grid */}
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {SKILL_GROUPS.map((group) => (
                <div
                  key={group.id}
                  className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs"
                >
                  <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                    <Layers className="h-4 w-4 text-blue-600" />
                    <span>{group.title[locale]}</span>
                  </div>
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Education & Verified Certificates */}
            <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Education Card */}
              <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs lg:col-span-5">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-blue-600">
                  <GraduationCap className="h-4 w-4" />
                  <span>{t.stack.educationTitle}</span>
                </div>
                <h3 className="mt-3 text-base font-bold text-slate-900">
                  {PROFILE.education.school}
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  {PROFILE.education.major[locale]}
                </p>
                <div className="mt-3 inline-flex rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-xs font-medium text-slate-600">
                  {PROFILE.education.period}
                </div>
              </div>

              {/* Certificates Card */}
              <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs lg:col-span-7">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-blue-600">
                  <Award className="h-4 w-4" />
                  <span>{t.stack.certificatesTitle}</span>
                </div>
                <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {PROFILE.certificates.map((cert) => (
                    <a
                      key={cert.name}
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-4 transition-all hover:border-blue-300 hover:bg-blue-50/40"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-sm font-bold text-slate-900 group-hover:text-blue-700">
                            {cert.name}
                          </span>
                          <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-400 group-hover:text-blue-600" />
                        </div>
                        <div className="mt-1 text-xs text-slate-500">
                          {cert.issuer}
                        </div>
                      </div>
                      <div className="mt-3 flex items-center justify-between text-[11px]">
                        <span className="font-mono text-slate-500">{cert.tag}</span>
                        <span className="font-semibold text-blue-600">
                          {t.stack.verifyLink}
                        </span>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact & Dual Resume Section */}
        <section
          id="contact"
          className="border-t border-slate-200/70 bg-white/80 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-[0_12px_36px_-16px_rgba(15,23,42,0.1)] sm:p-10 blueprint-grid-dense">
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <div className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-600">
                    {t.contact.eyebrow}
                  </div>
                  <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                    {t.contact.title}
                  </h2>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
                    {t.contact.subtitle}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition-all hover:bg-blue-700 cursor-pointer"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-4 w-4" />
                          <span>{t.contact.copied}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          <span>{t.contact.copyEmail} ({PROFILE.email})</span>
                        </>
                      )}
                    </button>

                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-all hover:border-slate-300 hover:bg-slate-50"
                    >
                      <GitHubIcon className="h-4 w-4" />
                      <span>{t.contact.githubBtn}</span>
                    </a>
                  </div>
                </div>

                {/* Targeted CV Downloads */}
                <div className="lg:col-span-5">
                  <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                    <div className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
                      {t.contact.cvHeading}
                    </div>
                    <div className="mt-3.5 space-y-2.5">
                      <a
                        href={PROFILE.cvFiles.fullstack.href}
                        download
                        className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/60 p-3.5 transition-all hover:border-blue-300 hover:bg-blue-50/40"
                      >
                        <div>
                          <div className="text-sm font-bold text-slate-900">
                            {PROFILE.cvFiles.fullstack.label[locale]}
                          </div>
                          <div className="text-xs text-slate-500">
                            {PROFILE.cvFiles.fullstack.subtitle[locale]}
                          </div>
                        </div>
                        <Download className="h-4 w-4 shrink-0 text-blue-600" />
                      </a>

                      <a
                        href={PROFILE.cvFiles.ai.href}
                        download
                        className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/60 p-3.5 transition-all hover:border-indigo-300 hover:bg-indigo-50/40"
                      >
                        <div>
                          <div className="text-sm font-bold text-slate-900">
                            {PROFILE.cvFiles.ai.label[locale]}
                          </div>
                          <div className="text-xs text-slate-500">
                            {PROFILE.cvFiles.ai.subtitle[locale]}
                          </div>
                        </div>
                        <Download className="h-4 w-4 shrink-0 text-indigo-600" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Clean Blueprint Footer Strip */}
      <footer className="border-t border-slate-200/90 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-5 gap-y-2 px-4 py-6 text-xs font-medium text-slate-500 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5">
            <GraduationCap className="h-3.5 w-3.5 text-slate-400" />
            {PROFILE.education.shortSchool} ({PROFILE.education.shortPeriod})
          </span>
          <span className="text-slate-300">·</span>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-blue-600"
          >
            <GitHubIcon className="h-3.5 w-3.5 text-slate-400" />
            {PROFILE.githubHandle}
          </a>
          <span className="text-slate-300">·</span>
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-blue-600"
          >
            <Mail className="h-3.5 w-3.5 text-slate-400" />
            {PROFILE.email}
          </a>
        </div>
      </footer>

      {/* Project Detail Modal */}
      {selectedProject && (() => {
        const screenshots = selectedProject.screenshots ?? [];
        const hasScreenshots = screenshots.length > 0;
        const safeScreenshotIdx =
          hasScreenshots && activeScreenshotIdx < screenshots.length
            ? activeScreenshotIdx
            : 0;
        const activeScreenshot = hasScreenshots
          ? screenshots[safeScreenshotIdx]
          : null;

        return (
          <>
            <div
              className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-xs"
              onClick={closeProjectModal}
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
            >
              <div
                className={`max-h-[88vh] w-full overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-7 ${
                  hasScreenshots ? "max-w-3xl" : "max-w-2xl"
                }`}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-[11px] font-semibold ${getBadgeStyle(
                        selectedProject.badgeColor
                      )}`}
                    >
                      {selectedProject.badge[locale]}
                    </span>
                    <h3
                      id="project-modal-title"
                      className="mt-3 text-xl font-extrabold tracking-tight text-slate-900"
                    >
                      {selectedProject.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={closeProjectModal}
                    aria-label={t.projects.close}
                    className="rounded-lg border border-slate-200 p-2 text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-900 cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-4 flex flex-wrap gap-4 border-y border-slate-100 py-3 text-xs text-slate-600">
                  <div>
                    <span className="font-mono text-slate-400">{t.projects.modalRole}: </span>
                    <span className="font-semibold text-slate-800">
                      {selectedProject.role[locale]}
                    </span>
                  </div>
                  <div>
                    <span className="font-mono text-slate-400">{t.projects.modalPeriod}: </span>
                    <span className="font-semibold text-slate-800">
                      {selectedProject.period}
                    </span>
                  </div>
                  <div>
                    <span className="font-mono text-slate-400">{t.projects.modalAccess}: </span>
                    <span className="font-semibold text-slate-800">
                      {selectedProject.access === "public"
                        ? t.projects.accessPublic
                        : t.projects.accessPrivate}
                    </span>
                  </div>
                </div>

                {activeScreenshot && (
                  <div className="mt-5">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-600">
                        {t.projects.modalScreenshots}
                      </h4>
                      <span className="font-mono text-[11px] text-slate-400">
                        {safeScreenshotIdx + 1} / {screenshots.length}
                      </span>
                    </div>

                    <div className="mt-2.5 overflow-hidden rounded-xl border border-slate-200/90 bg-slate-50 shadow-xs">
                      <button
                        type="button"
                        onClick={() => setLightboxOpen(true)}
                        aria-label={`${t.projects.expandScreenshot}: ${activeScreenshot.title[locale]}`}
                        className="group relative block w-full overflow-hidden bg-white text-left cursor-zoom-in"
                      >
                        <Image
                          src={activeScreenshot.src}
                          alt={activeScreenshot.alt[locale]}
                          width={1440}
                          height={900}
                          sizes="(max-width: 768px) 100vw, 720px"
                          className="h-auto w-full object-cover transition-transform duration-300 group-hover:scale-[1.01]"
                        />
                        <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg border border-slate-200/90 bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-slate-700 shadow-xs backdrop-blur-xs transition-colors group-hover:border-blue-300 group-hover:text-blue-600">
                          <Maximize2 className="h-3 w-3" />
                          <span>{t.projects.expandScreenshot}</span>
                        </span>
                      </button>

                      <div className="border-t border-slate-200/80 bg-white px-4 py-3">
                        <div className="font-mono text-xs font-bold text-slate-900">
                          {activeScreenshot.title[locale]}
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600">
                          {activeScreenshot.caption[locale]}
                        </p>
                      </div>
                    </div>

                    <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                      {screenshots.map((shot, idx) => {
                        const isActive = idx === safeScreenshotIdx;
                        return (
                          <button
                            key={shot.src}
                            type="button"
                            onClick={() => setActiveScreenshotIdx(idx)}
                            className={`group overflow-hidden rounded-xl border text-left transition-all cursor-pointer ${
                              isActive
                                ? "border-blue-500 bg-blue-50/40 ring-2 ring-blue-500/20"
                                : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/70"
                            }`}
                          >
                            <div className="overflow-hidden border-b border-slate-200/70 bg-white">
                              <Image
                                src={shot.src}
                                alt={shot.alt[locale]}
                                width={1440}
                                height={900}
                                sizes="(max-width: 640px) 100vw, 220px"
                                className="h-auto w-full object-cover"
                              />
                            </div>
                            <div className="px-2.5 py-2">
                              <div
                                className={`truncate font-mono text-[11px] font-semibold ${
                                  isActive
                                    ? "text-blue-700"
                                    : "text-slate-700 group-hover:text-slate-900"
                                }`}
                              >
                                {shot.title[locale]}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="mt-5">
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-600">
                    {t.projects.modalProblem}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {selectedProject.problem[locale]}
                  </p>
                </div>

                <div className="mt-5">
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-600">
                    {t.projects.modalArchitecture}
                  </h4>
                  <div className="mt-2.5">
                    <ArchitectureBlueprint steps={selectedProject.architecture} />
                  </div>
                </div>

                <div className="mt-5">
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-600">
                    {t.projects.modalHighlights}
                  </h4>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-700">
                    {selectedProject.details[locale].map((detail, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
                      {t.projects.modalStack}
                    </h4>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {selectedProject.tech.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs font-medium text-slate-700"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    {selectedProject.demoUrl && (
                      <a
                        href={selectedProject.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
                      >
                        <span>{t.projects.liveDemo}</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {selectedProject.repoUrl && (
                      <a
                        href={selectedProject.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-slate-800"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        <span>{t.projects.viewSource}</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {lightboxOpen && activeScreenshot && (
              <div
                className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-xs"
                onClick={() => setLightboxOpen(false)}
                role="dialog"
                aria-modal="true"
                aria-label={activeScreenshot.title[locale]}
              >
                <div
                  className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-slate-700/80 bg-white shadow-2xl"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-4 py-3">
                    <div className="min-w-0">
                      <div className="truncate font-mono text-xs font-bold text-slate-900">
                        {activeScreenshot.title[locale]}
                      </div>
                      <p className="mt-0.5 line-clamp-2 text-xs text-slate-600">
                        {activeScreenshot.caption[locale]}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1.5">
                      {screenshots.length > 1 && (
                        <>
                          <button
                            type="button"
                            onClick={() =>
                              setActiveScreenshotIdx(
                                (safeScreenshotIdx - 1 + screenshots.length) %
                                  screenshots.length
                              )
                            }
                            aria-label="Previous screenshot"
                            className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
                          >
                            <ChevronLeft className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setActiveScreenshotIdx(
                                (safeScreenshotIdx + 1) % screenshots.length
                              )
                            }
                            aria-label="Next screenshot"
                            className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
                          >
                            <ChevronRight className="h-4 w-4" />
                          </button>
                        </>
                      )}
                      <button
                        type="button"
                        onClick={() => setLightboxOpen(false)}
                        aria-label={t.projects.closeLightbox}
                        className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  <div className="overflow-auto bg-slate-100 p-2 sm:p-4">
                    <Image
                      src={activeScreenshot.src}
                      alt={activeScreenshot.alt[locale]}
                      width={1440}
                      height={900}
                      sizes="95vw"
                      className="mx-auto h-auto max-h-[76vh] w-auto rounded-lg border border-slate-200 bg-white object-contain shadow-sm"
                    />
                  </div>
                </div>
              </div>
            )}
          </>
        );
      })()}
    </div>
  );
}
