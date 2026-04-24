import { SplitText } from "gsap/SplitText";
import gsap from "gsap";
import { getSmoother } from "./smootherStore";

let initialFxCtx: gsap.Context | null = null;

export function initialFX() {
  // Revert any previous initialFX context (prevents duplicates on HMR)
  if (initialFxCtx) {
    initialFxCtx.revert();
    initialFxCtx = null;
  }

  document.body.style.overflowY = "auto";
  getSmoother()?.paused(false);
  const main = document.getElementsByTagName("main")[0];
  if (main) main.classList.add("main-active");

  initialFxCtx = gsap.context(() => {
    // Background color transition
    gsap.to("body", {
      backgroundColor: "#060202",
      duration: 0.5,
      delay: 1,
    });

    // Animate landing text chars
    try {
      const landingText = new SplitText(
        [".landing-info h3", ".landing-name"],
        { type: "chars,lines", linesClass: "split-line" }
      );
      gsap.fromTo(
        landingText.chars,
        { opacity: 0, y: 60, filter: "blur(4px)" },
        {
          opacity: 1,
          duration: 1,
          filter: "blur(0px)",
          ease: "power3.inOut",
          y: 0,
          stagger: 0.025,
          delay: 0.3,
        }
      );
    } catch {
      // SplitText may fail on mobile — fail gracefully
    }

    // Animate the cycling h2 text
    try {
      const TextProps = { type: "chars,lines" as const, linesClass: "split-h2" };
      const landingText2 = new SplitText(".landing-h2-info", TextProps);
      const landingText3 = new SplitText(".landing-h2-info-1", TextProps);
      const landingText4 = new SplitText(".landing-h2-1", TextProps);
      const landingText5 = new SplitText(".landing-h2-2", TextProps);

      gsap.fromTo(
        landingText2.chars,
        { opacity: 0, y: 60, filter: "blur(4px)" },
        {
          opacity: 1,
          duration: 1,
          filter: "blur(0px)",
          ease: "power3.inOut",
          y: 0,
          stagger: 0.025,
          delay: 0.3,
        }
      );

      gsap.fromTo(
        ".landing-info-h2",
        { opacity: 0, y: 20 },
        { opacity: 1, duration: 1, ease: "power1.inOut", y: 0, delay: 0.8 }
      );

      LoopText(landingText2, landingText3);
      LoopText(landingText4, landingText5);
    } catch {
      // Graceful fallback
    }

    // Fade in navbar + icons
    gsap.fromTo(
      [".header", ".icons-section", ".nav-fade"],
      { opacity: 0 },
      { opacity: 1, duration: 1, ease: "power1.inOut", delay: 0.1 }
    );
  });
}

function LoopText(Text1: SplitText, Text2: SplitText) {
  const tl = gsap.timeline({ repeat: -1, repeatDelay: 1 });
  const delay = 4;
  const delay2 = delay * 2 + 1;

  tl.fromTo(
    Text2.chars,
    { opacity: 0, y: 60 },
    {
      opacity: 1,
      duration: 1.2,
      ease: "power3.inOut",
      y: 0,
      stagger: 0.1,
      delay,
    },
    0
  )
    .fromTo(
      Text1.chars,
      { y: 60 },
      {
        duration: 1.2,
        ease: "power3.inOut",
        y: 0,
        stagger: 0.1,
        delay: delay2,
      },
      1
    )
    .fromTo(
      Text1.chars,
      { y: 0 },
      {
        y: -60,
        duration: 1.2,
        ease: "power3.inOut",
        stagger: 0.1,
        delay,
      },
      0
    )
    .to(
      Text2.chars,
      {
        y: -60,
        duration: 1.2,
        ease: "power3.inOut",
        stagger: 0.1,
        delay: delay2,
      },
      1
    );
}

