import { useEffect, useState } from "react";
import "./styles/Loading.css";
import { useLoading } from "../context/loadingContext";
import Marquee from "react-fast-marquee";

const Loading = ({ percent }: { percent: number }) => {
  const { setIsLoading } = useLoading();
  const [loaded,   setLoaded]   = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [clicked,  setClicked]  = useState(false);

  useEffect(() => {
    if (percent >= 100 && !loaded) {
      const t1 = setTimeout(() => {
        setLoaded(true);
        const t2 = setTimeout(() => setIsLoaded(true), 700);
        return () => clearTimeout(t2);
      }, 400);
      return () => clearTimeout(t1);
    }
  }, [percent, loaded]);

  useEffect(() => {
    if (!isLoaded) return;
    import("./utils/initialFX").then((mod) => {
      setClicked(true);
      setTimeout(() => { mod.initialFX?.(); setIsLoading(false); }, 900);
    });
  }, [isLoaded]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mouse-x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - r.top}px`);
  };

  return (
    <>
      <div className="loading-header">
        <a href="/#" className="loader-title" data-cursor="disable">DA</a>
        <div className={`loaderGame${clicked ? " loader-out" : ""}`}>
          <div className="loaderGame-container">
            <div className="loaderGame-in" />
          </div>
        </div>
      </div>

      <div className="loading-screen">
        <div className="loading-marquee" aria-hidden="true">
          <Marquee speed={36} gradient={false}>
            <span>Data Scientist</span>
            <span>AI Engineer</span>
            <span>ML Alchemist</span>
            <span>Data Mage</span>
            <span>Data Scientist</span>
            <span>AI Engineer</span>
            <span>ML Alchemist</span>
            <span>Data Mage</span>
          </Marquee>
        </div>

        <div
          className={`loading-wrap${clicked ? " loading-clicked" : ""}`}
          onMouseMove={handleMouseMove}
        >
          <div className="loading-hover" />
          <div className={`loading-button${loaded ? " loading-complete" : ""}`}>
            <div className="loading-container">
              <div className="loading-content">
                <div className="loading-content-in">
                  Summoning <span>{percent}%</span>
                </div>
              </div>
              <div className="loading-box" />
            </div>
            <div className="loading-content2">
              <span>Enter Realm</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Loading;
