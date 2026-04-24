import { useState, useCallback } from "react";
import "./styles/Work.css";
import WorkImage from "./WorkImage";
import { MdArrowBack, MdArrowForward } from "react-icons/md";

const projects = [
  {
    title: "Book Recommender System",
    desc: "A recommendation engine forged using collaborative and content-based filtering on 70k+ data points. Deployed as an interactive Streamlit dashboard with similarity metrics and matrix factorization.",
    stack: "Python · Streamlit · Pandas · Scikit-learn · Collaborative Filtering",
    image: "/images/book.png",
    github: "https://github.com/ABDULDANISH2907",
  },
  {
    title: "Customer Segmentation",
    desc: "RFM analysis and K-Means clustering to identify customer behavior segments — high-value, churn-risk, and discount-sensitive. Clusters visualized using PCA and silhouette score metrics.",
    stack: "K-Means · PCA · Python · NumPy · Scikit-learn · RFM Analysis",
    image: "/images/customer.png",
    github: "https://github.com/ABDULDANISH2907",
  },
  {
    title: "Sales Data Analysis",
    desc: "Excavated revenue trends and seasonal patterns hidden within raw sales datasets. Built powerful visualizations to surface insights that drive business decision-making.",
    stack: "Pandas · Matplotlib · SQL · Statistics · Data Visualization",
    image: "/images/broki.png",
    github: "https://github.com/ABDULDANISH2907",
  },
  {
    title: "Netflix Data Analysis",
    desc: "Exploratory analysis on the Netflix dataset to uncover content patterns across genres, regions, and release years. Revealed viewer preference trends through rich visualizations.",
    stack: "EDA · Python · Pandas · Matplotlib · Seaborn",
    image: "/images/orrdr.png",
    github: "https://github.com/ABDULDANISH2907",
  },
];

const Work = () => {
  const [idx, setIdx] = useState(0);

  const go = useCallback((direction: number) => {
    setIdx((prev) => {
      let target = prev + direction;
      if (target < 0) target = projects.length - 1;
      if (target >= projects.length) target = 0;
      return target;
    });
  }, []);

  const project = projects[idx];

  const cardMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const rx = ((e.clientY - r.top - r.height / 2) / r.height) * -8;
    const ry = ((e.clientX - r.left - r.width / 2) / r.width) * 8;
    e.currentTarget.style.setProperty("--card-rotate-x", `${rx}deg`);
    e.currentTarget.style.setProperty("--card-rotate-y", `${ry}deg`);
  };

  const cardReset = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.setProperty("--card-rotate-x", "0deg");
    e.currentTarget.style.setProperty("--card-rotate-y", "0deg");
  };

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Quests</span>
        </h2>

        <div className="quest-display">
          <button
            className="quest-arrow quest-arrow-left"
            onClick={() => go(-1)}
            aria-label="Previous Quest"
            data-cursor="disable"
          >
            <MdArrowBack />
          </button>

          <div className="quest-content"
            onMouseMove={cardMove}
            onMouseLeave={cardReset}
          >
            <div className="quest-number">0{idx + 1}</div>
            <div className="quest-info">
              <h3>{project.title}</h3>
              <p className="quest-description">{project.desc}</p>
              <div className="quest-arsenal">
                <span className="arsenal-label">Arsenal Used</span>
                <p>{project.stack}</p>
              </div>
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="github-button"
                data-cursor="disable"
              >
                View on GitHub
              </a>
            </div>
            <div className="quest-image">
              <WorkImage
                image={project.image}
                alt={project.title}
                link={project.github}
              />
            </div>
          </div>

          <button
            className="quest-arrow quest-arrow-right"
            onClick={() => go(1)}
            aria-label="Next Quest"
            data-cursor="disable"
          >
            <MdArrowForward />
          </button>
        </div>

        <div className="quest-tabs">
          {projects.map((_, i) => (
            <button
              key={i}
              className={`quest-tab${i === idx ? " quest-tab-active" : ""}`}
              onClick={() => setIdx(i)}
              aria-label={`Quest ${i + 1}`}
              data-cursor="disable"
            >
              0{i + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;

