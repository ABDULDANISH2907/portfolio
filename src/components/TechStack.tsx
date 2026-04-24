import { SiPython, SiMysql, SiStreamlit, SiPandas, SiNumpy, SiScikitlearn } from "react-icons/si";
import { FaDatabase, FaChartBar, FaChartPie, FaChartArea, FaCode } from "react-icons/fa";
import { MdInsights } from "react-icons/md";

const skills = [
  { name: "Python",           icon: SiPython },
  { name: "SQL",              icon: SiMysql },
  { name: "Machine Learning", icon: SiScikitlearn },
  { name: "Data Analysis",    icon: FaChartBar },
  { name: "Streamlit",        icon: SiStreamlit },
  { name: "Pandas",           icon: SiPandas },
  { name: "NumPy",            icon: SiNumpy },
  { name: "Statistics",       icon: MdInsights },
  { name: "Databases",        icon: FaDatabase },
  { name: "GitHub",           icon: FaCode },
  { name: "Tableau",          icon: FaChartPie },
  { name: "EDA",              icon: FaChartArea },
];

const TechStack = () => (
  <div className="techstack">
    <h2>Arsenal</h2>
    <p className="techstack-subtitle">⚔ Skills &amp; Technologies Mastered ⚔</p>
    <div className="tech-grid">
      {skills.map(({ name, icon: Icon }, i) => (
        <div className="tech-card" key={name} style={{ animationDelay: `${0.06 * i}s` }}>
          <Icon className="tech-icon" />
          <h3>{name}</h3>
        </div>
      ))}
    </div>
  </div>
);

export default TechStack;
