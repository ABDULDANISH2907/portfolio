import { useEffect, useRef } from "react";
import "./styles/WhatIDo.css";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const skills = [
  {
    tag: "⚔ Data Science & ML",
    title: "Conjuring Insight from Chaos",
    desc: "End-to-end machine learning solutions — from raw data wrangling and EDA to model training and evaluation, focused on real-world business impact.",
    tools: ["Python","SQL","Scikit-learn","Pandas","NumPy","Statistics"],
  },
  {
    tag: "🔮 Analyse & Visualise",
    title: "Revealing Hidden Patterns",
    desc: "Interactive dashboards and data apps that transform complex analysis into clear, compelling narratives for decision-makers.",
    tools: ["Tableau","Streamlit","Matplotlib","Seaborn","EDA","GitHub"],
  },
];

function toggleCard(container: HTMLDivElement) {
  container.classList.toggle("what-content-active");
  const siblings = Array.from(container.parentElement?.children ?? []);
  siblings.forEach((s) => {
    if (s !== container) {
      s.classList.remove("what-content-active");
      s.classList.toggle("what-sibling");
    }
  });
}

const WhatIDo = () => {
  const refsRef = useRef<(HTMLDivElement | null)[]>([]);
  const handlersRef = useRef<((e: Event) => void)[]>([]);

  useEffect(() => {
    if (!ScrollTrigger.isTouch) return;
    const refs = refsRef.current;
    handlersRef.current = refs.map((el) => {
      if (!el) return () => {};
      const handler = () => toggleCard(el);
      el.addEventListener("click", handler);
      return handler;
    });
    return () => {
      refs.forEach((el, i) => {
        if (el) el.removeEventListener("click", handlersRef.current[i]);
      });
    };
  }, []);

  return (
    <div className="whatIDO">
      <div className="what-box">
        <h2 className="title">
          W<span className="hat-h2">HAT</span>
          <div>I<span className="do-h2"> DO</span></div>
        </h2>
      </div>
      <div className="what-box">
        <div className="what-box-in">
          <div className="what-border2">
            <svg width="100%">
              <line x1="0" y1="0" x2="0" y2="100%" stroke="rgba(185,28,28,0.35)" strokeWidth="1" strokeDasharray="6,6" />
              <line x1="100%" y1="0" x2="100%" y2="100%" stroke="rgba(185,28,28,0.35)" strokeWidth="1" strokeDasharray="6,6" />
            </svg>
          </div>

          {skills.map((s, i) => (
            <div
              key={i}
              className="what-content what-noTouch"
              ref={(el) => { refsRef.current[i] = el; }}
            >
              <div className="what-border1">
                <svg height="100%">
                  <line x1="0" y1={i === 0 ? "0" : "100%"} x2="100%" y2={i === 0 ? "0" : "100%"} stroke="rgba(185,28,28,0.35)" strokeWidth="1" strokeDasharray="5,5" />
                  <line x1="0" y1="100%" x2="100%" y2="100%" stroke="rgba(185,28,28,0.35)" strokeWidth="1" strokeDasharray="5,5" />
                </svg>
              </div>
              <div className="what-corner" />
              <div className="what-content-in">
                <h3>{s.tag}</h3>
                <h4>{s.title}</h4>
                <p>{s.desc}</p>
                <h5>Arsenal &amp; Tools</h5>
                <div className="what-content-flex">
                  {s.tools.map((t) => <div className="what-tags" key={t}>{t}</div>)}
                </div>
                <div className="what-arrow" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WhatIDo;
