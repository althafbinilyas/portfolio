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
  summary:
    'I am a Bachelor of Computer Applications (BCA) graduate (2026) with a keen interest in data analytics and turning raw information into clear, structured insights. Through my academic background in computer applications and a 3-month internship at Febno Technologies in Calicut, Kerala, I have built a practical mindset for problem-solving and working with structured workflows.',
  learningMindset:
    'I am actively strengthening my skills in Microsoft Excel, SQL, Power BI, and Python, and I am eager to learn new analytical tools, data visualization techniques, and industry best practices in an entry-level Data Analyst role.',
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
    level: 'Core Tool',
    category: 'Spreadsheets & Analysis',
    description:
      'Organizing datasets, applying formulas, sorting, filtering, and preparing structured tables for reporting.',
    topics: ['Formulas & Functions', 'Data Cleaning', 'Sorting & Filtering', 'Tables'],
    accent: 'cyan',
  },
  {
    id: 'sql',
    name: 'SQL',
    level: 'Beginner',
    category: 'Database Querying',
    description:
      'Writing structured queries to retrieve, filter, group, and combine relational data for sales and business analysis.',
    topics: ['SELECT & WHERE', 'GROUP BY & HAVING', 'Aggregates & CASE WHEN', 'JOINs'],
    accent: 'blue',
  },
  {
    id: 'powerbi',
    name: 'Power BI',
    level: 'Beginner',
    category: 'Business Intelligence',
    description:
      'Learning to build clean visual reports and interactive dashboards to communicate data clearly.',
    topics: ['Data Loading', 'Visual Reports', 'Basic Dashboards', 'Data Formatting'],
    accent: 'indigo',
  },
  {
    id: 'python',
    name: 'Python',
    level: 'Programming',
    category: 'Scripting & Data',
    description:
      'Using Python fundamentals to write clean logic, work with structured data, and support analytical workflows.',
    topics: ['Core Syntax', 'Data Structures', 'File Handling', 'Problem Solving'],
    accent: 'teal',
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
