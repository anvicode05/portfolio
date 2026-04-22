import '../App.css';

function Home() {
  return (
    <div className="home-container">

      {/* ── HERO ── */}
      <section className="hero-section">
        <div className="hero-text">
          <p className="hero-tag">Portfolio · 2026</p>
          <h1 className="hero-name">Anvi <span>Holani</span></h1>
          <p className="hero-subtitle">
            Aspiring Data Science & Software Engineer with a passion for
            building intelligent systems and uncovering insights from data.
          </p>
          <a href="#contact" className="hero-cta">Get in Touch</a>
        </div>
        <div className="profile-pic-wrapper">
          {/* Replace src below with your actual photo path e.g. process.env.PUBLIC_URL + '/profile.jpg' */}
          <span className="profile-initials">AH</span>
        </div>
      </section>

      {/* ── ABOUT + RESEARCH ── */}
      <div className="section-grid">
        <div className="section-block">
          <p className="section-label">About Me</p>
          <p className="section-text">
            I'm Anvi Holani, a student at Mahindra University with a strong interest
            in data science, machine learning, and full-stack development. I enjoy
            turning complex problems into clean, practical solutions.
          </p>
        </div>
        <div className="section-block">
          <p className="section-label">Research Interests</p>
          <p className="section-text">
            My research interests lie in machine learning, predictive analytics,
            and applied AI — particularly in healthcare and business domains.
            I'm currently exploring deep learning architectures and last-mile
            logistics optimization.
          </p>
        </div>
      </div>

      {/* ── SKILLS ── */}
      <div className="section-grid">
        <div className="section-block">
          <p className="section-label">Skills</p>
          <div className="skills-list">
            {['Python', 'SQL', 'Machine Learning', 'React', 'Data Analysis', 'TensorFlow'].map(skill => (
              <span key={skill} className="skill-pill">{skill}</span>
            ))}
          </div>
        </div>

        {/* ── CONTACT ── */}
        <div id="contact" className="contact-section">
          <p className="section-label">Personal Details</p>
          <div className="contact-grid">
            <div className="contact-item">
              <label>Name</label>
              <p>Anvi Holani</p>
            </div>
            <div className="contact-item">
              <label>Phone</label>
              <p>+91 8262949868</p>
            </div>
            <div className="contact-item">
              <label>Personal Email</label>
              <p>holanianvi15@gmail.com</p>
            </div>
            <div className="contact-item">
              <label>College Email</label>
              <p>se23uari012@mahindrauniversity.edu.in</p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}

export default Home;
