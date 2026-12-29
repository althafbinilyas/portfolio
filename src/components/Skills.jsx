import { BarChart3, Code2, Database, FileSpreadsheet, Layers } from 'lucide-react';
import { skillsData } from '../data/portfolioData';

const iconMap = {
  excel: FileSpreadsheet,
  sql: Database,
  powerbi: BarChart3,
  python: Code2,
};

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container reveal">
        <div className="section-header">
          <span className="section-eyebrow">
            <Layers size={15} />
            Technical Skills
          </span>
          <h2 className="section-title">Analytical Toolkit</h2>
          <p className="section-subtitle">
            Core tools and technologies I use to organize, query, and present data clearly.
          </p>
        </div>

        <div className="skills-grid">
          {skillsData.map((skill) => {
            const IconComponent = iconMap[skill.id] || Layers;
            return (
              <article key={skill.id} className="glass-card skill-card">
                <div className="skill-top">
                  <div className="skill-icon-box">
                    <IconComponent size={22} />
                  </div>
                  <span className="skill-badge">{skill.level}</span>
                </div>

                <div>
                  <h3 className="skill-name">{skill.name}</h3>
                  <p className="skill-category">{skill.category}</p>
                </div>

                <p className="skill-desc">{skill.description}</p>

                <div className="skill-topics">
                  {skill.topics.map((topic) => (
                    <span key={topic} className="topic-chip">
                      {topic}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
