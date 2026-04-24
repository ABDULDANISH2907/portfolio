import { useEffect, useState } from "react";
import HoverLinks from "./HoverLinks";
import { gsap } from "gsap";
import "./styles/Navbar.css";
import { getSmoother } from "./utils/smootherStore";

const sectionIds = ["about", "work", "career", "contact"];

const Navbar = () => {
  const [activeSection, setActiveSection] = useState("about");
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const smoother = getSmoother();
    let navTicker: (() => void) | null = null;
    let scrollHandler: (() => void) | null = null;
    const clickHandlers: Array<() => void> = [];

    const getClosest = () => {
      let closest = "about";
      let minDist = Infinity;
      sectionIds.forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        const dist = Math.abs(el.getBoundingClientRect().top - 140);
        if (dist < minDist) {
          minDist = dist;
          closest = id;
        }
      });
      return closest;
    };

    // ── Nav click smooth-scroll (only when smoother exists) ──
    if (smoother) {
      document.querySelectorAll(".header ul a").forEach((el) => {
        const handler = (e: Event) => {
          e.preventDefault();
          const href = (e.currentTarget as HTMLAnchorElement).getAttribute("data-href");
          if (href) smoother.scrollTo(href, true, "top top");
        };
        el.addEventListener("click", handler);
        clickHandlers.push(() => el.removeEventListener("click", handler));
      });

      // Poll via gsap.ticker for accurate scroll position
      navTicker = () => {
        setIsScrolled(smoother.scrollTop() > 20);
        setActiveSection(getClosest());
      };
      gsap.ticker.add(navTicker);
      navTicker(); // run once immediately
    } else {
      // Mobile / no-smooth fallback
      scrollHandler = () => {
        setIsScrolled(window.scrollY > 20);
        setActiveSection(getClosest());
      };
      scrollHandler();
      window.addEventListener("scroll", scrollHandler, { passive: true });
    }

    return () => {
      clickHandlers.forEach((h) => h());
      if (navTicker) gsap.ticker.remove(navTicker);
      if (scrollHandler) window.removeEventListener("scroll", scrollHandler);
    };
  }, []);

  return (
    <>
      <div className={`header${isScrolled ? " header-scrolled" : ""}`}>
        <a href="/#" className="navbar-title" data-cursor="disable">
          DA
        </a>
        <a
          href="https://linkedin.com/in/danish2129"
          className="navbar-connect"
          data-cursor="disable"
          target="_blank"
          rel="noreferrer"
        >
          danishabdul928@gmail.com
        </a>
        <ul>
          {[
            { id: "about", label: "ABOUT" },
            { id: "work", label: "QUESTS" },
            { id: "contact", label: "CONTACT" },
          ].map(({ id, label }) => (
            <li key={id}>
              <a
                data-href={`#${id}`}
                href={`#${id}`}
                className={activeSection === id ? "nav-active" : ""}
              >
                <HoverLinks text={label} />
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="landing-circle1" />
      <div className="landing-circle2" />
      <div className="nav-fade" />
    </>
  );
};

export default Navbar;

