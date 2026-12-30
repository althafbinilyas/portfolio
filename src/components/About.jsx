import { UserCheck } from 'lucide-react';
import { aboutContent } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container reveal">
        <div className="section-header">
          <span className="section-eyebrow">
            <UserCheck size={15} />
            About Me
          </span>
          <h2 className="section-title">Building a Strong Foundation in Data Analytics</h2>
          <p className="section-subtitle">
            Combining a Bachelor of Computer Applications background with practical curiosity for data.
          </p>
        </div>

        <div className="about-grid">
          <div className="glass-card about-card">
            {aboutContent.paragraphs.map((text, index) => (
              <p key={index} className="about-text">
                {text}
              </p>
            ))}
          </div>

          <div className="glass-card highlights-card">
            {aboutContent.highlights.map((item) => (
              <div key={item.label} className="highlight-item">
                <span className="highlight-label">{item.label}</span>
                <span className="highlight-value">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
