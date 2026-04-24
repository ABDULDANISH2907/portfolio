import { lazy, PropsWithChildren, Suspense, useEffect, useRef, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import About from "./About";
import Career from "./Career";
import Contact from "./Contact";
import Cursor from "./Cursor";
import Landing from "./Landing";
import Navbar from "./Navbar";
import SocialIcons from "./SocialIcons";
import WhatIDo from "./WhatIDo";
import Work from "./Work";
import setSplitText from "./utils/splitText";
import { setProgress } from "./utils/loadingProgress";
import { setAllTimeline, setCharTimeline } from "./utils/GsapScroll";
import { setSmoother } from "./utils/smootherStore";
import { useLoading } from "../context/loadingContext";

const TechStack = lazy(() => import("./TechStack"));

/* ── Debounce helper ── */
function debounce<T extends (...args: unknown[]) => void>(fn: T, ms = 150) {
  let t: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), ms);
  };
}

const MainContainer = ({ children }: PropsWithChildren) => {
  const [isDesktopView, setIsDesktopView] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const { setLoading } = useLoading();
  const smootherRef = useRef<ScrollSmoother | null>(null);
  const initRef = useRef(false);

  /* ── 1. Screen size detection ── */
  useEffect(() => {
    const check = () => setIsDesktopView(window.innerWidth > 1024);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  /* ── 2. Wait for ALL content to load before initializing GSAP ── */
  useEffect(() => {
    const progress = setProgress(setLoading);

    const waitForAllContent = async () => {
      // Show fake progress bar (completes independently)
      await progress.loaded();

      // Now wait for ACTUAL content to load
      await Promise.all([
        // Wait for window.load (all images, fonts, resources)
        new Promise<void>((resolve) => {
          if (document.readyState === "complete") {
            resolve();
          } else {
            window.addEventListener("load", () => resolve(), { once: true });
          }
        }),

        // Wait for web fonts to load (uses FontFaceSet API)
        (document.fonts as any).ready?.catch?.(() => {}) || Promise.resolve(),

        // Give browser time to paint and layout
        new Promise<void>((resolve) => {
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              requestAnimationFrame(() => resolve());
            });
          });
        }),
      ]);

      // Small delay to ensure all async operations settle
      await new Promise<void>((resolve) => {
        setTimeout(resolve, 100);
      });

      // NOW set ready for GSAP to initialize
      setIsReady(true);
    };

    waitForAllContent();

    return () => progress.clear();
  }, [setLoading]);

  /* ── 3. Initialize GSAP ONLY after all content is ready ── */
  useEffect(() => {
    if (!isReady || initRef.current) return;
    initRef.current = true;

    // Kill orphaned triggers
    ScrollTrigger.getAll().forEach((t) => t.kill());
    ScrollSmoother.get()?.kill?.();

    // Create ScrollSmoother (desktop only)
    let smoother: ScrollSmoother | null = null;
    if (window.innerWidth > 1024) {
      smoother = ScrollSmoother.create({
        wrapper: "#smooth-wrapper",
        content: "#smooth-content",
        smooth: 1.6,
        speed: 1.6,
        effects: true,
        autoResize: true,
        ignoreMobileResize: true,
      });
      smoother.scrollTop(0);
      smoother.paused(true);
      setSmoother(smoother);
      smootherRef.current = smoother;
    }

    // First refresh to establish baseline
    ScrollTrigger.refresh(true);

    // Create timelines
    setCharTimeline();
    setAllTimeline();
    setSplitText();

    // Refresh after DOM mutations
    requestAnimationFrame(() => {
      ScrollTrigger.refresh(true);
      if (smoother) smoother.refresh(true);
    });

    // Intersection observer for reveals
    const revealEls = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));

    // Debounced resize handler
    const onResize = debounce(() => {
      ScrollTrigger.refresh(true);
      if (smoother) smoother.refresh(true);
      setSplitText();
    }, 200);
    window.addEventListener("resize", onResize);

    // Visibility change handler
    const onVis = () => {
      if (!document.hidden) {
        requestAnimationFrame(() => ScrollTrigger.refresh(true));
      }
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVis);
      ScrollTrigger.getAll().forEach((t) => t.kill());
      if (smoother) {
        smoother.kill();
        setSmoother(null);
        smootherRef.current = null;
      }
    };
  }, [isReady]);

  return (
    <div className="container-main">
      <Cursor />
      <Navbar />
      <SocialIcons />

      {isDesktopView && children}

      <div id="smooth-wrapper">
        <div id="smooth-content">
          <Landing>{!isDesktopView && children}</Landing>

          <section data-reveal>
            <About />
          </section>

          <section data-reveal>
            <WhatIDo />
          </section>

          <section data-reveal>
            <Career />
          </section>

          <section data-reveal>
            <Work />
          </section>

          <section data-reveal>
            <Suspense fallback={<div className="loader">Loading Tech...</div>}>
              <TechStack />
            </Suspense>
          </section>

          <section data-reveal>
            <Contact />
          </section>
        </div>
      </div>
    </div>
  );
};

export default MainContainer;

