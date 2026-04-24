import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* ── Kill any existing triggers with our IDs before recreating ── */
function cleanTriggers(...ids: string[]) {
  ScrollTrigger.getAll().forEach((t) => {
    if (ids.includes(t.vars.id || "")) t.kill();
  });
}

export function setCharTimeline() {
  cleanTriggers("whatido-reveal", "landing-parallax");

  // WhatIDo section reveal
  const whatBoxIn = document.querySelector(".what-box-in");
  if (whatBoxIn) {
    gsap.timeline({
      scrollTrigger: {
        id: "whatido-reveal",
        trigger: whatBoxIn,
        start: window.innerWidth <= 1024 ? "top 75%" : "top 82%",
        once: true,
      },
    }).to(whatBoxIn, { display: "flex", duration: 0.01 });
  }

  // Landing parallax on scroll (desktop only)
  if (window.innerWidth > 1024) {
    const landingSection = document.querySelector(".landing-section");
    const landingContainer = document.querySelector(".landing-container");
    const aboutMe = document.querySelector(".about-me");

    if (landingSection && landingContainer && aboutMe) {
      gsap.timeline({
        scrollTrigger: {
          id: "landing-parallax",
          trigger: landingSection,
          start: "top top",
          end: "bottom top",
          scrub: true,
          invalidateOnRefresh: true,
        },
      })
        .to(landingContainer, { opacity: 0, y: "28%", duration: 0.8 }, 0)
        .fromTo(aboutMe, { y: "-38%" }, { y: "0%", duration: 0.8 }, 0);
    }
  }
}

export function setAllTimeline() {
  cleanTriggers("career-timeline", "career-parallax");

  const careerSection = document.querySelector(".career-section");
  if (!careerSection) return;

  const careerTimeline = careerSection.querySelector(".career-timeline");
  const careerBoxes = careerSection.querySelectorAll(".career-info-box");
  const careerDot = careerSection.querySelector(".career-dot");

  // Career timeline animation
  const tl = gsap.timeline({
    scrollTrigger: {
      id: "career-timeline",
      trigger: careerSection,
      start: "top 30%",
      end: "100% center",
      scrub: true,
      invalidateOnRefresh: true,
    },
  });

  if (careerTimeline) {
    tl.fromTo(
      careerTimeline,
      { maxHeight: "10%", opacity: 0 },
      { maxHeight: "100%", opacity: 1, duration: 0.5 },
      0
    );
  }

  if (careerBoxes.length) {
    tl.fromTo(
      careerBoxes,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, stagger: 0.12, duration: 0.5 },
      0.05
    );
  }

  if (careerDot) {
    tl.fromTo(
      careerDot,
      { animationIterationCount: "infinite" },
      { animationIterationCount: "1", delay: 0.3, duration: 0.1 },
      0
    );
  }

  // Parallax shift (desktop only)
  if (window.innerWidth > 1024) {
    gsap.timeline({
      scrollTrigger: {
        id: "career-parallax",
        trigger: careerSection,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
        invalidateOnRefresh: true,
      },
    }).fromTo(careerSection, { y: 0 }, { y: "18%", duration: 1 });
  }
}

