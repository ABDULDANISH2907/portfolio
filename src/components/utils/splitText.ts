import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { SplitText } from "gsap/SplitText";

interface ParaElement extends HTMLElement {
  _gsapAnim?: gsap.core.Animation;
  _gsapSplit?: SplitText;
}

gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);

let splitTextCtx: gsap.Context | null = null;

export default function setSplitText() {
  ScrollTrigger.config({ ignoreMobileResize: true });

  // Skip on small screens where text splitting is unnecessary
  if (window.innerWidth < 900) return;

  // ── Revert previous split-text animations ──
  if (splitTextCtx) {
    splitTextCtx.revert();
    splitTextCtx = null;
  }

  const paras: NodeListOf<ParaElement> = document.querySelectorAll(".para");
  const titles: NodeListOf<ParaElement> = document.querySelectorAll(".title");

  const TriggerStart = window.innerWidth <= 1024 ? "top 60%" : "20% 60%";
  const ToggleAction = "play pause resume reverse";

  splitTextCtx = gsap.context(() => {
    paras.forEach((para: ParaElement) => {
      para.classList.add("visible");

      // Kill + revert any previous split on this element
      if (para._gsapAnim) {
        para._gsapAnim.progress(1).kill();
        para._gsapAnim = undefined;
      }
      if (para._gsapSplit) {
        para._gsapSplit.revert();
        para._gsapSplit = undefined;
      }

      para._gsapSplit = new SplitText(para, {
        type: "lines,words",
        linesClass: "split-line",
      });

      para._gsapAnim = gsap.fromTo(
        para._gsapSplit.words,
        { autoAlpha: 0, y: 60 },
        {
          autoAlpha: 1,
          scrollTrigger: {
            trigger: para.closest("section") || para.parentElement?.parentElement,
            toggleActions: ToggleAction,
            start: TriggerStart,
          },
          duration: 0.9,
          ease: "power3.out",
          y: 0,
          stagger: 0.02,
        }
      );
    });

    titles.forEach((title: ParaElement) => {
      if (title._gsapAnim) {
        title._gsapAnim.progress(1).kill();
        title._gsapAnim = undefined;
      }
      if (title._gsapSplit) {
        title._gsapSplit.revert();
        title._gsapSplit = undefined;
      }

      title._gsapSplit = new SplitText(title, {
        type: "chars,lines",
        linesClass: "split-line",
      });

      title._gsapAnim = gsap.fromTo(
        title._gsapSplit.chars,
        { autoAlpha: 0, y: 60, rotate: 6 },
        {
          autoAlpha: 1,
          scrollTrigger: {
            trigger: title.closest("section") || title.parentElement?.parentElement,
            toggleActions: ToggleAction,
            start: TriggerStart,
          },
          duration: 0.7,
          ease: "power2.inOut",
          y: 0,
          rotate: 0,
          stagger: 0.03,
        }
      );
    });
  });
}

