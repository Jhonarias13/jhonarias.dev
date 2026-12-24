"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import ParticleField from "@/components/ParticleField";
import CopyEmailButton from "@/components/CopyEmailButton";
import {
  caseStudies,
  experience,
  focusAreas,
  impactAreas,
  navSections,
  site,
  socials,
  stack,
} from "@/lib/content";

function revealSection(el: Element) {
  el.classList.add("section-revealed");
}

export default function Home() {
  const [isDark, setIsDark] = useState(false);
  const [activeSection, setActiveSection] = useState("intro");
  const [themeReady, setThemeReady] = useState(false);
  const sectionsRef = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const stored = window.localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const nextDark = stored ? stored === "dark" : prefersDark;
    setIsDark(nextDark);
    setThemeReady(true);
  }, []);

  useEffect(() => {
    if (!themeReady) return;
    document.documentElement.classList.toggle("dark", isDark);
    window.localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark, themeReady]);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      document.documentElement.classList.add("reveal-ready");
      sectionsRef.current.forEach((section) => {
        if (section) revealSection(section);
      });
    }

    const scrollspy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { threshold: 0.2, rootMargin: "0px 0px -20% 0px" }
    );

    // Trigger early so content is fully opaque before it sits mid-viewport
    const reveal = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            reveal.unobserve(entry.target);
            revealSection(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px 12% 0px" }
    );

    const intro = sectionsRef.current[0];
    if (intro) revealSection(intro);

    sectionsRef.current.forEach((section) => {
      if (!section) return;
      scrollspy.observe(section);
      if (section.id === "intro") return;

      const rect = section.getBoundingClientRect();
      const alreadyVisible = rect.top < window.innerHeight * 0.92;
      if (alreadyVisible) {
        revealSection(section);
      } else {
        reveal.observe(section);
      }
    });

    return () => {
      scrollspy.disconnect();
      reveal.disconnect();
    };
  }, []);

  const toggleTheme = () => setIsDark((prev) => !prev);
  const whatsappHref = `https://wa.me/${site.phoneE164}?text=${encodeURIComponent(site.whatsappMessage)}`;

  return (
    <div className="relative min-h-screen bg-transparent text-foreground" style={{ zIndex: 2 }}>
      <ParticleField />

      <nav
        className="fixed left-6 top-1/2 z-20 hidden -translate-y-1/2 lg:block xl:left-8"
        aria-label="Section navigation"
      >
        <div className="flex flex-col gap-3">
          {navSections.map((section) => (
            <button
              key={section.id}
              type="button"
              onClick={() =>
                document
                  .getElementById(section.id)
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className={`group relative flex items-center gap-3 transition-all duration-500 ${
                activeSection === section.id ? "opacity-100" : "opacity-50 hover:opacity-90"
              }`}
              aria-label={`Navigate to ${section.label}`}
              aria-current={activeSection === section.id ? "true" : undefined}
            >
              <span
                className={`h-7 w-1.5 rounded-full transition-all duration-500 ${
                  activeSection === section.id
                    ? "bg-highlight"
                    : "bg-muted-foreground/35 group-hover:bg-muted-foreground/70"
                }`}
              />
              <span className="pointer-events-none absolute left-5 translate-x-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
                {section.label}
              </span>
            </button>
          ))}
        </div>
      </nav>

      <main className="relative mx-auto max-w-5xl px-5 sm:px-8 lg:px-12" style={{ zIndex: 2 }}>
        {/* ── INTRO ─────────────────────────────────────────── */}
        <header
          id="intro"
          ref={(el) => {
            sectionsRef.current[0] = el;
          }}
          className="flex min-h-[100svh] items-center py-20 sm:py-24"
        >
          <div className="grid w-full gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="space-y-8 lg:col-span-7">
              <div className="space-y-4">
                <p
                  className="reveal-el font-mono text-xs uppercase tracking-[0.22em] text-muted-foreground"
                  style={{ transitionDelay: "0ms" }}
                >
                  Portfolio / {new Date().getFullYear()}
                </p>

                <h1 className="text-[2.75rem] font-light leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
                  <span className="inline-block overflow-hidden align-bottom">
                    <span className="reveal-word" style={{ transitionDelay: "60ms" }}>
                      Jhon
                    </span>
                  </span>{" "}
                  <span className="text-muted-foreground">
                    <span className="inline-block overflow-hidden align-bottom">
                      <span className="reveal-word" style={{ transitionDelay: "140ms" }}>
                        Freiman
                      </span>
                    </span>{" "}
                    <span className="inline-block overflow-hidden align-bottom">
                      <span className="reveal-word" style={{ transitionDelay: "220ms" }}>
                        Arias
                      </span>
                    </span>
                  </span>
                </h1>

                <p
                  className="reveal-el text-lg text-foreground/90 sm:text-xl"
                  style={{ transitionDelay: "300ms" }}
                >
                  {site.role}
                  <span className="text-muted-foreground"> · {site.tagline}</span>
                </p>
              </div>

              <p
                className="reveal-el max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
                style={{ transitionDelay: "380ms" }}
              >
                {site.valueProp}
              </p>

              <div
                className="reveal-el flex flex-col gap-4 sm:flex-row sm:items-center"
                style={{ transitionDelay: "460ms" }}
              >
                <div className="flex flex-wrap items-center gap-3">
                  <CopyEmailButton />
                  <Link
                    href={socials[0].url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-full border border-hairline bg-card/70 px-5 py-2.5 text-sm transition-colors duration-300 hover:border-highlight/40 hover:text-highlight"
                  >
                    View GitHub
                  </Link>
                  <Link
                    href={`mailto:${site.email}`}
                    className="inline-flex items-center justify-center rounded-full px-2 py-2.5 text-sm text-muted-foreground transition-colors duration-300 hover:text-foreground"
                  >
                    Or email me
                  </Link>
                </div>
              </div>

              <div
                className="reveal-el flex flex-col gap-2 text-sm text-muted-foreground sm:flex-row sm:items-center sm:gap-5"
                style={{ transitionDelay: "540ms" }}
              >
                <div className="flex items-center gap-2">
                  <span className="availability-dot inline-block h-2 w-2 rounded-full bg-emerald-500/90" />
                  {site.availability}
                </div>
                <div className="font-mono text-xs tracking-wide">{site.location}</div>
              </div>
            </div>

            <aside className="flex flex-col justify-end gap-6 lg:col-span-5">
              <div
                className="reveal-el surface-card rounded-2xl p-5 sm:p-6"
                style={{ transitionDelay: "280ms" }}
              >
                <div className="mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  Currently
                </div>
                <div className="space-y-1.5">
                  <div className="text-lg text-foreground">CTO</div>
                  <a
                    href="https://pharmarket.co"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline text-muted-foreground transition-colors hover:text-foreground"
                  >
                    @ Pharmarket AI S.A.S.
                  </a>
                  <div className="pt-1 font-mono text-xs text-muted-foreground">
                    2021 — Present · previously Software Engineer
                  </div>
                </div>
              </div>

              <div
                className="reveal-el space-y-3"
                style={{ transitionDelay: "400ms" }}
              >
                <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  Snapshot
                </div>
                <div className="flex flex-wrap gap-2">
                  {focusAreas.map((item, i) => (
                    <span
                      key={item}
                      className="reveal-el rounded-full border border-hairline bg-card/60 px-3 py-1.5 text-xs text-muted-foreground transition-colors duration-300 hover:border-highlight/35 hover:text-foreground"
                      style={{ transitionDelay: `${460 + i * 50}ms` }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </header>

        {/* ── EXPERIENCE ────────────────────────────────────── */}
        <section
          id="experience"
          ref={(el) => {
            sectionsRef.current[1] = el;
          }}
          className="border-t border-hairline py-20 sm:py-28"
        >
          <div className="space-y-12 sm:space-y-16">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="space-y-3">
                <p className="reveal-el font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  Experience
                </p>
                <h2 className="text-3xl font-light tracking-tight sm:text-4xl">
                  <span className="inline-block overflow-hidden align-bottom">
                    <span className="reveal-word">Selected</span>
                  </span>{" "}
                  <span className="inline-block overflow-hidden align-bottom">
                    <span className="reveal-word" style={{ transitionDelay: "80ms" }}>
                      path
                    </span>
                  </span>
                </h2>
              </div>
              <div
                className="reveal-el font-mono text-xs text-muted-foreground"
                style={{ transitionDelay: "120ms" }}
              >
                2021 — 2026
              </div>
            </div>

            <div className="space-y-0">
              {experience.map((job, index) => (
                <article
                  key={`${job.period}-${job.role}`}
                  className="group reveal-el grid gap-4 border-b border-hairline py-7 transition-colors duration-500 last:border-b-0 sm:gap-6 sm:py-9 lg:grid-cols-12"
                  style={{ transitionDelay: `${40 + index * 35}ms` }}
                >
                  <div className="lg:col-span-3">
                    <time className="font-mono text-sm text-muted-foreground transition-colors duration-500 group-hover:text-highlight">
                      {job.period}
                    </time>
                  </div>
                  <div className="space-y-3 lg:col-span-5">
                    <div>
                      <h3 className="text-lg font-medium tracking-tight sm:text-xl">
                        {job.role}
                      </h3>
                      {job.companyUrl ? (
                        <a
                          href={job.companyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link-underline text-muted-foreground"
                        >
                          {job.company}
                        </a>
                      ) : (
                        <div className="text-muted-foreground">{job.company}</div>
                      )}
                    </div>
                    <p className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                      {job.description}
                    </p>
                  </div>
                  <div className="flex flex-wrap content-start gap-2 lg:col-span-4 lg:justify-end">
                    {job.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-transparent px-2 py-1 font-mono text-[11px] text-muted-foreground transition-colors duration-500 group-hover:border-hairline"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── SELECTED PROJECTS / CASE STUDIES ──────────────── */}
        <section
          id="projects"
          ref={(el) => {
            sectionsRef.current[2] = el;
          }}
          className="border-t border-hairline py-20 sm:py-28"
        >
          <div className="space-y-10 sm:space-y-14">
            <div className="space-y-3">
              <p className="reveal-el font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                Case studies
              </p>
              <h2 className="text-3xl font-light tracking-tight sm:text-4xl">
                <span className="inline-block overflow-hidden align-bottom">
                  <span className="reveal-word">Selected</span>
                </span>{" "}
                <span className="inline-block overflow-hidden align-bottom">
                  <span className="reveal-word" style={{ transitionDelay: "60ms" }}>
                    projects
                  </span>
                </span>
              </h2>
              <p
                className="reveal-el max-w-2xl text-muted-foreground"
                style={{ transitionDelay: "90ms" }}
              >
                A few recent platforms and systems — public where possible, private where required.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
              {caseStudies.map((study, i) => {
                const cardClass =
                  "surface-card reveal-el group flex h-full flex-col rounded-2xl p-5 sm:p-6";
                const body = (
                  <>
                    <div className="mb-4 flex items-start justify-between gap-3">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] ${
                          study.badgeTone === "live"
                            ? "border-highlight/30 bg-highlight/8 text-highlight"
                            : "border-hairline bg-muted/40 text-muted-foreground"
                        }`}
                      >
                        {study.badgeTone === "private" ? (
                          <svg
                            className="h-3 w-3 shrink-0 opacity-80"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            aria-hidden
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6l7-3z"
                            />
                          </svg>
                        ) : (
                          <span
                            className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500"
                            aria-hidden
                          />
                        )}
                        {study.badge}
                      </span>
                      {study.url ? (
                        <span
                          aria-hidden
                          className="text-muted-foreground transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-highlight"
                        >
                          ↗
                        </span>
                      ) : null}
                    </div>

                    <h3 className="text-lg font-medium tracking-tight sm:text-xl">
                      {study.title}
                    </h3>
                    <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-muted-foreground">
                      <span>{study.timeframe}</span>
                      <span aria-hidden>·</span>
                      <span>{study.role}</span>
                    </div>
                    <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {study.description}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {study.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-hairline px-2 py-1 font-mono text-[11px] text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </>
                );

                return study.url ? (
                  <a
                    key={study.title}
                    href={study.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cardClass}
                    style={{ transitionDelay: `${100 + i * 50}ms` }}
                  >
                    {body}
                  </a>
                ) : (
                  <div
                    key={study.title}
                    className={cardClass}
                    style={{ transitionDelay: `${100 + i * 50}ms` }}
                  >
                    {body}
                  </div>
                );
              })}
            </div>

            <p
              className="reveal-el text-sm text-muted-foreground"
              style={{ transitionDelay: "280ms" }}
            >
              <a
                href="https://github.com/Jhonarias13"
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline text-foreground/80"
              >
                More public code and experiments on GitHub
              </a>
            </p>
          </div>
        </section>

        {/* ── CRAFT ─────────────────────────────────────────── */}
        <section
          id="craft"
          ref={(el) => {
            sectionsRef.current[3] = el;
          }}
          className="border-t border-hairline py-20 sm:py-28"
        >
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="space-y-4 lg:col-span-4">
              <p className="reveal-el font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                Capabilities
              </p>
              <h2 className="text-3xl font-light tracking-tight sm:text-4xl">
                <span className="inline-block overflow-hidden align-bottom">
                  <span className="reveal-word">Stack</span>
                </span>{" "}
                <span className="inline-block overflow-hidden align-bottom">
                  <span className="reveal-word" style={{ transitionDelay: "80ms" }}>
                    & impact
                  </span>
                </span>
              </h2>
              <p
                className="reveal-el text-muted-foreground"
                style={{ transitionDelay: "120ms" }}
              >
                Bridges business needs, UX, and engineering execution — with a
                product-owner lens when the work calls for it.
              </p>
            </div>

            <div className="space-y-10 lg:col-span-8">
              <div className="grid gap-6 sm:grid-cols-2">
                {Object.entries(stack).map(([group, items], i) => (
                  <div
                    key={group}
                    className="reveal-el space-y-3"
                    style={{ transitionDelay: `${160 + i * 70}ms` }}
                  >
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                      {group}
                    </h3>
                    <ul className="flex flex-wrap gap-2">
                      {items.map((item) => (
                        <li
                          key={item}
                          className="rounded-md border border-hairline bg-card/50 px-2.5 py-1 text-xs text-foreground/80"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div
                className="reveal-el space-y-4 border-t border-hairline pt-8"
                style={{ transitionDelay: "520ms" }}
              >
                <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                  Impact areas
                </h3>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {impactAreas.map((area) => (
                    <li
                      key={area}
                      className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
                    >
                      <span
                        aria-hidden
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-highlight"
                      />
                      {area}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ── CONNECT ───────────────────────────────────────── */}
        <section
          id="connect"
          ref={(el) => {
            sectionsRef.current[4] = el;
          }}
          className="border-t border-hairline py-20 sm:py-28"
        >
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="space-y-6 sm:space-y-8">
              <div className="space-y-3">
                <p className="reveal-el font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  Contact
                </p>
                <h2 className="text-3xl font-light tracking-tight sm:text-4xl">
                  <span className="inline-block overflow-hidden align-bottom">
                    <span className="reveal-word">Let&apos;s</span>
                  </span>{" "}
                  <span className="inline-block overflow-hidden align-bottom">
                    <span className="reveal-word" style={{ transitionDelay: "80ms" }}>
                      connect
                    </span>
                  </span>
                </h2>
              </div>

              <p
                className="reveal-el max-w-md text-lg leading-relaxed text-muted-foreground"
                style={{ transitionDelay: "140ms" }}
              >
                Open to thoughtful collaborations around AI systems, product
                platforms, and automation — especially where engineering and
                business outcomes meet.
              </p>

              <div className="space-y-3">
                <Link
                  href={`mailto:${site.email}`}
                  className="group reveal-el flex items-center gap-3 text-foreground"
                  style={{ transitionDelay: "220ms" }}
                >
                  <span className="link-underline text-base sm:text-lg">{site.email}</span>
                  <span
                    aria-hidden
                    className="text-muted-foreground transition-transform duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </Link>
                <Link
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group reveal-el flex items-center gap-3 text-foreground"
                  style={{ transitionDelay: "300ms" }}
                >
                  <span className="link-underline text-base sm:text-lg">
                    Let&apos;s talk: {site.phoneDisplay}
                  </span>
                  <span
                    aria-hidden
                    className="text-muted-foreground transition-transform duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </Link>
              </div>
            </div>

            <div className="space-y-5">
              <div
                className="reveal-el font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground"
                style={{ transitionDelay: "100ms" }}
              >
                Elsewhere
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {socials.map((social, i) => (
                  <Link
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="surface-card reveal-el group rounded-xl p-4"
                    style={{ transitionDelay: `${180 + i * 70}ms` }}
                  >
                    <div className="text-foreground transition-colors duration-300 group-hover:text-highlight">
                      {social.name}
                    </div>
                    <div className="mt-1 font-mono text-xs text-muted-foreground">
                      {social.handle}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        <footer className="border-t border-hairline py-10 sm:py-14">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div className="space-y-1">
              <div className="text-sm text-muted-foreground">
                © {new Date().getFullYear()} {site.name}
              </div>
              <div className="font-mono text-[11px] text-muted-foreground/80">
                Built with care in Colombia
              </div>
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              className="group inline-flex items-center gap-2 rounded-full border border-hairline px-4 py-2.5 text-sm text-muted-foreground transition-colors duration-300 hover:border-highlight/40 hover:text-foreground"
              aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
            >
              {isDark ? (
                <svg
                  className="h-4 w-4"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  aria-hidden
                >
                  <path
                    fillRule="evenodd"
                    d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z"
                    clipRule="evenodd"
                  />
                </svg>
              ) : (
                <svg
                  className="h-4 w-4"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  aria-hidden
                >
                  <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                </svg>
              )}
              <span>{isDark ? "Light" : "Dark"}</span>
            </button>
          </div>
        </footer>
      </main>

      <div
        className="pointer-events-none fixed bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-background via-background/70 to-transparent"
        style={{ zIndex: 3 }}
        aria-hidden
      />
    </div>
  );
}
