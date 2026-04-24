import { FaGithub, FaLinkedinIn, FaEnvelope, FaPhone } from "react-icons/fa6";
import "./styles/SocialIcons.css";
import { TbNotes } from "react-icons/tb";
import { useEffect, useRef } from "react";
import HoverLinks from "./HoverLinks";

const links = [
  { icon: FaGithub,    href: "https://github.com/ABDULDANISH2907",    external: true },
  { icon: FaLinkedinIn,href: "https://linkedin.com/in/danish2129",   external: true },
  { icon: FaEnvelope,  href: "mailto:danishabdul928@gmail.com",       external: true },
  { icon: FaPhone,     href: "tel:+919284487947",                      external: false },
];

const SocialIcons = () => {
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const social = document.getElementById("social");
    if (!social) return;
    const spans = social.querySelectorAll<HTMLElement>("span");
    const state = Array.from(spans).map((item) => {
      const link = item.querySelector("a") as HTMLElement;
      const rect = item.getBoundingClientRect();
      return {
        item,
        link,
        cx: rect.width / 2,
        cy: rect.height / 2,
        curX: rect.width / 2,
        curY: rect.height / 2,
      };
    });

    const onMove = (e: MouseEvent) => {
      state.forEach((s) => {
        const r = s.item.getBoundingClientRect();
        const x = e.clientX - r.left, y = e.clientY - r.top;
        const inside = x > 5 && x < 45 && y > 0 && y < 45;
        s.cx = inside ? x : r.width / 2;
        s.cy = inside ? y : r.height / 2;
      });
    };

    const loop = () => {
      state.forEach((s) => {
        s.curX += (s.cx - s.curX) * 0.1;
        s.curY += (s.cy - s.curY) * 0.1;
        s.link.style.setProperty("--siLeft", `${s.curX}px`);
        s.link.style.setProperty("--siTop",  `${s.curY}px`);
      });
      rafRef.current = requestAnimationFrame(loop);
    };

    document.addEventListener("mousemove", onMove);
    rafRef.current = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafRef.current);
      document.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <div className="icons-section">
      <div className="social-icons" data-cursor="icons" id="social">
        {links.map(({ icon: Icon, href, external }, i) => (
          <span key={i}>
            <a href={href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined}>
              <Icon />
            </a>
          </span>
        ))}
      </div>
      <a className="resume-button" href="https://drive.google.com/file/d/1B0WAwJb17l21XddDflhHzYC8GSrycwDl/view?usp=drive_link" target="_blank" rel="noreferrer">
        <HoverLinks text="RESUME" />
        <span><TbNotes /></span>
      </a>
    </div>
  );
};

export default SocialIcons;
