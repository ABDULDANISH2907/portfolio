import "./styles/Career.css";

const entries = [
  {
    role: "Data Science Intern",
    org: "Ai Variant, Bangalore",
    date: "May 2025 – Feb 2026",
    desc: "Waged war against unstructured data across e-commerce, financial, and marketing domains. Collaborated with stakeholders to forge end-to-end solutions — cleaning, EDA, modelling, visualization, and insight presentation.",
  },
  {
    role: "Project Development",
    org: "Personal & Academic Quests",
    date: "2024 – 2025",
    desc: "Built four battle-tested data science projects: Book Recommender System (70k+ points), Customer Segmentation via RFM + K-Means, Sales Data Analytics, and Netflix EDA — deployed with Python, SQL, and Streamlit.",
  },
  {
    role: "Certifications Unlocked",
    org: "Data Science · AIML · AWS Cloud",
    date: "2023 – 2024",
    desc: "Earned three powerful scrolls: Data Science (ExcelR), AIML Virtual Internship (Google for Developers), and AWS Academy Cloud Virtual Internship — cementing a strong theoretical and practical foundation.",
  },
  {
    role: "B.E. Electronics & Telecom",
    org: "P. R. Pote Patil, Amravati",
    date: "2021 – 2025",
    desc: "Origin story — pursued Electronics & Telecommunication Engineering while simultaneously mastering Python, SQL, machine learning, and data science through self-directed study and real-world projects.",
  },
];

const Career = () => (
  <div className="career-section section-container">
    <div className="career-container">
      <h2>My Quest <span>&amp;</span><br />Chronicles</h2>
      <div className="career-info">
        <div className="career-timeline">
          <div className="career-dot" />
        </div>
        <div>
          {entries.map((e, i) => (
            <div className="career-info-box" key={i}>
              <div className="career-info-in">
                <div className="career-role">
                  <h4>{e.role}</h4>
                  <h5>{e.org}</h5>
                </div>
                <h3>{e.date}</h3>
              </div>
              <p>{e.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default Career;
