import '../App.css';

const projects = [
  {
    title: "Multi-Step Regression & Classification for Employee Attrition & Salary Estimation",
    description:
      "Addresses employee attrition prediction and estimates the financial loss associated with employee exits. Structured in multiple parts using machine learning techniques including classification and regression to predict attrition risk and salary loss.",
    tags: ["Python", "Scikit-learn", "Machine Learning", "Regression", "Classification"],
    github: "https://github.com/anvicode05/Multi-Step-Regression-Classification-for-Employee-Attrition-Salary-Estimation",
    status: "completed",
  },
  {
    title: "Gene Expression Cancer Classification",
    description:
      "Deep neural network implementation for classifying 33 cancer types from the TCGA PANCAN gene expression dataset. Implemented ANN baseline, LeNet architecture adaptation, and GoogLeNet (Inception) in TensorFlow/Keras on Google Colab.",
    tags: ["Python", "TensorFlow", "Keras", "NumPy", "scikit-learn", "Google Colab"],
    github: "https://github.com/anvicode05/gene-expression-cancer-classification",
    status: "completed",
  },
  {
    title: "COVID-19 Sentiment Analysis",
    description:
      "NLP pipeline for analysing public sentiment in COVID-19 tweets using VADER for lexicon-based scoring, spaCy for named-entity recognition, and YAKE for unsupervised keyword extraction. Includes data cleaning, visualisation, and insight generation.",
    tags: ["Python", "VADER", "spaCy", "YAKE", "Pandas", "Matplotlib"],
    github: "https://github.com/anvicode05/sentiment-analysis",
    status: "completed",
  },
  {
    title: "Last Mile Delivery App",
    description:
      "A full-stack application focused on optimizing last-mile delivery logistics. Currently in active development, targeting route optimization and real-time tracking for delivery operations.",
    tags: ["React", "Node.js", "SQL", "Logistics", "Optimization"],
    github: "https://github.com/anvicode05/last-mile-delivery",
    status: "progress",
  },
];

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577
        0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756
        -1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304
        3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931
        0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322
        3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404
        2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84
        1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823
        2.222 0 1.606-.015 2.896-.015 3.286 0 .315.216.69.825.57C20.565 21.795
        24 17.295 24 12c0-6.63-5.37-12-12-12z"/>
    </svg>
  );
}

function Projects() {
  return (
    <div className="projects-container">
      <div className="projects-header">
        <p className="section-label">My Work</p>
        <h1>Projects</h1>
        <p>A collection of data science and software projects.</p>
      </div>

      <div className="projects-grid">
        {projects.map((project, i) => (
          <div className="project-card" key={i}>
            <span className={`project-status ${project.status === 'completed' ? 'status-completed' : 'status-progress'}`}>
              {project.status === 'completed' ? '● Completed' : '● In Progress'}
            </span>
            <h2 className="project-title">{project.title}</h2>
            <p className="project-desc">{project.description}</p>
            <div className="project-tags">
              {project.tags.map(tag => (
                <span key={tag} className="project-tag">{tag}</span>
              ))}
            </div>
            {project.github ? (
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="github-link">
                <GitHubIcon /> View on GitHub
              </a>
            ) : (
              <span className="no-link">
                {project.status === 'progress' ? 'GitHub link coming soon...' : 'GitHub link not available'}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects;
