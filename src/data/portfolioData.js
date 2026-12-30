export const personalInfo = {
  fullName: 'Althaf Bin Ilyas',
  title: 'Aspiring Data Analyst',
  headline: 'Aspiring Data Analyst | Turning Data Into Insights',
  shortIntro:
    'BCA graduate (2026) with 3 months of internship experience at Febno Technologies. Familiar with Excel, SQL, Power BI, and Python, with an interest in data cleaning, analysis, and visualization. Passionate about turning raw data into meaningful insights and continuously developing my analytical skills.',
  email: 'althafpannur41@gmail.com',
  github: 'https://github.com/althafbinilyas',
  linkedin: 'https://www.linkedin.com/in/althaf-bin-ilyas-pk-aa8a67393/',
  location: 'Kerala, India',
  cvFileName: 'Althaf_Bin_Ilyas_CV.pdf',
};

export const aboutContent = {
  paragraphs: [
    'I am a BCA graduate (2026) with a strong interest in Data Analytics and turning raw data into meaningful insights.',
    'I completed a 3-month internship at Febno Technologies, Calicut, where I gained professional exposure. I am building my knowledge of Microsoft Excel, SQL, Power BI, and Python.',
    'I enjoy working with data, learning analytical techniques, and developing my problem-solving skills. My goal is to grow as a Data Analyst and contribute to data-driven decision-making.',
  ],
  highlights: [
    { label: 'Degree', value: 'BCA (2026)' },
    { label: 'Internship', value: '3 Months' },
    { label: 'Focus', value: 'Data Analytics' },
    { label: 'Availability', value: 'Fresher / Entry-Level' },
  ],
};

export const skillsData = [
  {
    id: 'excel',
    name: 'Microsoft Excel',
    level: 'Advanced',
    category: 'Spreadsheets & Reporting',
    description:
      'Building dynamic spreadsheets, cleaning datasets, and creating Pivot-driven business reports.',
    topics: [
      'Advanced formulas and functions',
      'Data cleaning and preparation',
      'Pivot Tables and Pivot Charts',
      'Power Query',
      'Data analysis and reporting',
    ],
    accent: 'cyan',
  },
  {
    id: 'sql',
    name: 'SQL',
    level: 'Advanced',
    category: 'Database Querying',
    description:
      'Writing complex analytical queries, joins, aggregations, and window functions for relational data.',
    topics: [
      'Complex SQL queries',
      'Joins and subqueries',
      'GROUP BY and HAVING',
      'Aggregate functions',
      'CASE WHEN',
      'Window functions',
    ],
    accent: 'blue',
  },
  {
    id: 'powerbi',
    name: 'Power BI',
    level: 'Advanced',
    category: 'Business Intelligence',
    description:
      'Designing interactive dashboards, data models, and DAX calculations for clear business reporting.',
    topics: [
      'Interactive dashboards',
      'Data visualization',
      'Data modelling',
      'DAX calculations',
      'Power Query',
      'Business reporting',
    ],
    accent: 'indigo',
  },
  {
    id: 'python',
    name: 'Python',
    level: 'Advanced',
    category: 'Data Analysis & Scripting',
    description:
      'Manipulating, analyzing, and visualizing structured datasets using Python, Pandas, and NumPy.',
    topics: [
      'Python programming',
      'Data manipulation',
      'Pandas and NumPy',
      'Data analysis',
      'Data visualization',
    ],
    accent: 'teal',
  },
  {
    id: 'ml',
    name: 'Machine Learning',
    level: 'Intermediate',
    category: 'Predictive Modeling',
    description:
      'Preparing features, training supervised and unsupervised models, and evaluating performance.',
    topics: [
      'Data preprocessing',
      'Supervised learning',
      'Unsupervised learning',
      'Model training',
      'Model evaluation',
    ],
    accent: 'cyan',
  },
];

export const projectsData = [
  {
    id: 'react-vite-dashboard',
    title: 'React / Vite Mini Dashboard',
    category: 'Frontend & Productivity App',
    stack: ['React', 'Vite', 'JavaScript', 'Local Storage'],
    description:
      'A clean task management dashboard built with React and Vite, designed to organize daily tasks with persistent browser storage.',
    features: [
      'Task management dashboard interface',
      'Task status filtering for organized tracking',
      'Local storage functionality to persist tasks across sessions',
    ],
    githubUrl: 'https://github.com/althafbinilyas',
    demoSnippet: null,
  },
  {
    id: 'sql-practice-projects',
    title: 'SQL Practice Projects',
    category: 'Data Querying & Analysis',
    stack: ['SQL', 'Relational Queries', 'Sales Data'],
    description:
      'A collection of structured SQL practice queries focused on exploring and summarizing sales datasets.',
    features: [
      'SELECT queries with WHERE filtering conditions',
      'GROUP BY, HAVING, and aggregate functions',
      'Conditional logic using CASE WHEN',
      'SQL JOIN operations for combining tables',
      'Sales data analysis practice',
    ],
    githubUrl: 'https://github.com/althafbinilyas',
    demoSnippet: `SELECT category,
  COUNT(*) AS total_orders,
  SUM(amount) AS total_sales,
  CASE
    WHEN SUM(amount) > 10000 THEN 'High'
    ELSE 'Standard'
  END AS sales_tier
FROM sales_data
GROUP BY category
HAVING COUNT(*) >= 5;`,
  },
];

export const experienceData = [
  {
    id: 'febno-intern',
    company: 'Febno Technologies',
    location: 'Calicut, Kerala',
    position: 'Intern',
    duration: '3 Months',
    // Add your actual internship responsibilities in this array when ready:
    responsibilities: [],
  },
];

export const educationData = [
  {
    id: 'bca-2026',
    degree: 'Bachelor of Computer Applications (BCA)',
    graduationYear: '2026',
    description:
      'Undergraduate program covering computer applications, programming fundamentals, database concepts, and software development.',
  },
];
