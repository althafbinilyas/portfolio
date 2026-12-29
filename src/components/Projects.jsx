import { useState } from 'react';
import { CheckCircle2, Code, ExternalLink, FolderKanban, Github } from 'lucide-react';
import { projectsData } from '../data/portfolioData';

export default function Projects() {
  const [expandedSql, setExpandedSql] = useState(false);

  return (
    <section id="projects" className="section">
      <div className="container reveal">
        <div className="section-header">
          <span className="section-eyebrow">
            <FolderKanban size={15} />
            Projects
          </span>
          <h2 className="section-title">Featured Work &amp; Practice</h2>
          <p className="section-subtitle">
            Hands-on projects demonstrating frontend dashboard building and SQL data querying.
          </p>
        </div>

        <div className="projects-grid">
          {projectsData.map((project) => (
            <article key={project.id} className="glass-card project-card">
              <div className="project-header">
                <div>
                  <span className="project-category">{project.category}</span>
                  <h3 className="project-title">{project.title}</h3>
                </div>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="skill-icon-box"
                  aria-label={`View ${project.title} on GitHub`}
                >
                  <ExternalLink size={18} />
                </a>
              </div>

              <p className="project-desc">{project.description}</p>

              <ul className="project-features">
                {project.features.map((feature) => (
                  <li key={feature}>
                    <CheckCircle2 size={16} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {project.demoSnippet && (
                <div>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => setExpandedSql((prev) => !prev)}
                  >
                    <Code size={15} />
                    {expandedSql ? 'Hide Sample SQL Query' : 'Preview Sample SQL Query'}
                  </button>

                  {expandedSql && (
                    <pre className="code-preview" style={{ marginTop: '0.85rem' }}>
                      <code>{project.demoSnippet}</code>
                    </pre>
                  )}
                </div>
              )}

              <div className="project-stack">
                {project.stack.map((tech) => (
                  <span key={tech} className="stack-tag">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="project-footer">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm"
                >
                  <Github size={15} />
                  View on GitHub
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
