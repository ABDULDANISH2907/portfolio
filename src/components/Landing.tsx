import { PropsWithChildren } from "react";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  const name = "Danish Abdul";
  return (
    <>
      <div className="landing-section" id="landingDiv" data-reveal>
        <div className="landing-container">
          <div className="landing-intro">
            <div className="landing-class-badge">Danish Abdul</div>
            <h2 className="landing-name" aria-label={name}>
              {name.split("").map((ch, i) => (
                <span key={i} style={{ animationDelay: `${0.04 * i}s` }}>
                  {ch === " " ? "\u00A0" : ch}
                </span>
              ))}
            </h2>
            <h1 className="landing-subtitle">
              Data Scientist<br /><em>&</em> AI Engineer
            </h1>
            <p className="landing-tagline">Turning raw data into actionable insights</p>
            <a href="#work" className="landing-cta" data-cursor="disable">View Quests</a>
          </div>

          <div className="landing-info">
            <h3>Forged through data, fire &amp; algorithms</h3>
            <h2 className="landing-info-h2">
              <div className="landing-h2-1">Turning Data</div>
              <div className="landing-h2-2">into Intelligence</div>
            </h2>
            <h2>
              <div className="landing-h2-info">into Intelligence</div>
              <div className="landing-h2-info-1">Turning Data</div>
            </h2>
          </div>
        </div>

        <div className="scroll-indicator" aria-hidden="true"><span /></div>
        {children}
      </div>
    </>
  );
};

export default Landing;
