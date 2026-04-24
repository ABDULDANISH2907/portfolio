import "./styles/About.css";

const About = () => (
  <div className="about-section" id="about">
    <div className="about-me">
      <h3 className="title">About Me</h3>
      <p className="para">
        I'm a Data Scientist with over 9 months of battle-hardened experience in data
        manipulation, machine learning, visualization, and end-to-end project execution.
        I hold a B.E. in Electronics &amp; Telecommunication Engineering from P. R. Pote
        Patil Group of Educational Institutes, Amravati.
      </p>
      <p className="para">
        My arsenal includes Python, SQL, Tableau, and Streamlit — wielded across the
        full machine learning lifecycle to forge raw data into actionable insights that
        solve real-world business challenges.
      </p>
      <div className="about-badges">
        {["Python","SQL","Machine Learning","Tableau","Streamlit","EDA","Statistics","Data Cleaning","NumPy","Pandas"].map(s => (
          <span className="about-badge" key={s}>{s}</span>
        ))}
      </div>
    </div>
  </div>
);

export default About;
