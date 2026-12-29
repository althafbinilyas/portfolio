import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Code,
  ExternalLink,
  FolderKanban,
  Github,
  LayoutDashboard,
  Plus,
  Trash2,
} from 'lucide-react';
import { projectsData } from '../data/portfolioData';

const DEMO_STORAGE_KEY = 'althaf_portfolio_mini_tasks';

const defaultDemoTasks = [
  { id: 1, title: 'Clean sales CSV dataset', status: 'completed' },
  { id: 2, title: 'Write GROUP BY & HAVING query', status: 'pending' },
  { id: 3, title: 'Practice SQL JOIN operations', status: 'pending' },
];

const sqlExamples = {
  'SELECT & WHERE': `SELECT order_id, customer_name, amount
FROM sales_data
WHERE region = 'South'
  AND amount >= 500
ORDER BY amount DESC;`,
  'GROUP BY & HAVING': `SELECT category,
  COUNT(*) AS total_orders,
  SUM(amount) AS total_sales
FROM sales_data
GROUP BY category
HAVING COUNT(*) >= 5;`,
  'CASE WHEN': `SELECT order_id, amount,
  CASE
    WHEN amount >= 1000 THEN 'High Value'
    WHEN amount >= 500 THEN 'Medium Value'
    ELSE 'Standard'
  END AS order_tier
FROM sales_data;`,
  'SQL JOIN': `SELECT c.customer_name,
  o.order_id,
  o.amount
FROM orders o
INNER JOIN customers c
  ON o.customer_id = c.customer_id;`,
};

export default function Projects() {
  const [showTaskDemo, setShowTaskDemo] = useState(false);
  const [showSqlDemo, setShowSqlDemo] = useState(false);
  const [sqlTab, setSqlTab] = useState('SELECT & WHERE');

  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem(DEMO_STORAGE_KEY);
      return saved ? JSON.parse(saved) : defaultDemoTasks;
    } catch {
      return defaultDemoTasks;
    }
  });
  const [taskFilter, setTaskFilter] = useState('all');
  const [newTask, setNewTask] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // ignore storage errors
    }
  }, [tasks]);

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    setTasks((prev) => [
      ...prev,
      { id: Date.now(), title: newTask.trim(), status: 'pending' },
    ]);
    setNewTask('');
  };

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, status: t.status === 'completed' ? 'pending' : 'completed' } : t
      )
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const filteredTasks = tasks.filter((t) => {
    if (taskFilter === 'all') return true;
    return t.status === taskFilter;
  });

  return (
    <section id="projects" className="section">
      <div className="container reveal">
        <div className="section-header">
          <span className="section-eyebrow">
            <FolderKanban size={15} />
            Projects
          </span>
          <h2 className="section-title">Featured Work &amp; Interactive Demos</h2>
          <p className="section-subtitle">
            Hands-on projects demonstrating frontend dashboard building and SQL data querying.
          </p>
        </div>

        <div className="projects-grid">
          {projectsData.map((project) => {
            const isDashboard = project.id === 'react-vite-dashboard';
            const isSql = project.id === 'sql-practice-projects';

            return (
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

                {isDashboard && (
                  <div>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => setShowTaskDemo((prev) => !prev)}
                    >
                      <LayoutDashboard size={15} />
                      {showTaskDemo ? 'Hide Interactive Demo' : 'Try Interactive Mini Dashboard'}
                    </button>

                    {showTaskDemo && (
                      <div className="interactive-demo-box" style={{ marginTop: '0.85rem' }}>
                        <form className="mini-task-input-row" onSubmit={handleAddTask}>
                          <input
                            type="text"
                            className="mini-task-input"
                            placeholder="Add a sample task..."
                            value={newTask}
                            onChange={(e) => setNewTask(e.target.value)}
                          />
                          <button type="submit" className="btn btn-primary btn-sm" aria-label="Add task">
                            <Plus size={14} />
                            Add
                          </button>
                        </form>

                        <div className="mini-filter-row">
                          {['all', 'pending', 'completed'].map((status) => (
                            <button
                              key={status}
                              type="button"
                              className={`console-tab ${taskFilter === status ? 'active' : ''}`}
                              onClick={() => setTaskFilter(status)}
                            >
                              {status.charAt(0).toUpperCase() + status.slice(1)}
                            </button>
                          ))}
                        </div>

                        <div className="mini-task-list">
                          {filteredTasks.length === 0 ? (
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                              No tasks in this filter.
                            </p>
                          ) : (
                            filteredTasks.map((task) => (
                              <div
                                key={task.id}
                                className={`mini-task-item ${task.status === 'completed' ? 'done' : ''}`}
                              >
                                <button
                                  type="button"
                                  onClick={() => toggleTask(task.id)}
                                  style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.5rem',
                                    color: 'inherit',
                                    textAlign: 'left',
                                    flex: 1,
                                  }}
                                >
                                  <CheckCircle2
                                    size={15}
                                    color={
                                      task.status === 'completed'
                                        ? '#34d399'
                                        : 'var(--text-muted)'
                                    }
                                  />
                                  <span>{task.title}</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => deleteTask(task.id)}
                                  aria-label={`Delete ${task.title}`}
                                  style={{ color: 'var(--text-muted)' }}
                                >
                                  <Trash2 size={14} />
                                </button>
                              </div>
                            ))
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {isSql && (
                  <div>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => setShowSqlDemo((prev) => !prev)}
                    >
                      <Code size={15} />
                      {showSqlDemo ? 'Hide SQL Explorer' : 'Explore SQL Practice Queries'}
                    </button>

                    {showSqlDemo && (
                      <div className="interactive-demo-box" style={{ marginTop: '0.85rem' }}>
                        <div className="mini-filter-row">
                          {Object.keys(sqlExamples).map((tab) => (
                            <button
                              key={tab}
                              type="button"
                              className={`console-tab ${sqlTab === tab ? 'active' : ''}`}
                              onClick={() => setSqlTab(tab)}
                            >
                              {tab}
                            </button>
                          ))}
                        </div>
                        <pre className="code-preview" style={{ margin: 0 }}>
                          <code>{sqlExamples[sqlTab]}</code>
                        </pre>
                      </div>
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
            );
          })}
        </div>
      </div>
    </section>
  );
}
