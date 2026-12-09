export const personalInfo = {
  fullName: 'Mapengo Blessed',
  title: 'Informatics Student & Aspiring Full-Stack Python Developer',
  shortIntro: 'I’m a second-year Informatics student at NUST. I enjoy building web applications with Python and working with relational databases.',
  attachment: 'Available for Year 3 industrial attachment.',
  fullBio: [
    'I study Informatics at the National University of Science and Technology in Zimbabwe. I’m interested in how software can solve practical problems, from keeping track of community savings contributions to comparing delivery routes.',
    'I’m focusing on full-stack Python development, especially Flask and SQL. For my industrial attachment, I’m looking for a team where I can contribute to real projects, learn from other developers, and improve how I build and test software.',
  ],
  contact: {
    email: 'mapengoblessed@gmail.com',
    phone: '+263784709833',
    github: 'https://github.com/mapengoblessed-bee',
    linkedin: 'https://www.linkedin.com/in/mapengoblessed',
    cvFileName: 'Mapengo Blessed – Industrial Attachment CV.pdf',
    cvDownloadPath: '/Mapengo%20Blessed%20%E2%80%93%20Industrial%20Attachment%20CV.pdf',
  },
  avatar: { imageSrc: '/profile.jpeg' },
};

export const navLinks = ['Home', 'About', 'Skills', 'Projects', 'Education', 'Contact'].map(label => ({
  label,
  href: `#${label.toLowerCase()}`,
}));

export const skillCategories = [
  { title: 'Programming', used: 'Python, JavaScript, Java (coursework)' },
  { title: 'Web Development', used: 'Flask, HTML, CSS', learning: 'React (used in this portfolio)' },
  { title: 'Databases', used: 'SQLite, SQL', learning: 'PostgreSQL' },
  { title: 'Developer Tools', used: 'Git, GitHub, Visual Studio Code on Windows' },
  { title: 'Data Analytics', used: 'Microsoft Excel, Power BI' },
];

export const projectsData = [
  {
    id: 'dandaro',
    image: { src: '/projects/dandaro.webp', alt: 'DANDARO’s Mukando savings landing page', width: 1200, height: 780 },
    title: 'DANDARO',
    status: 'Featured project · SIA 2214 group prototype',
    featured: true,
    description: 'DANDARO helps existing Zimbabwean Mukando groups keep a shared record of USD contributions, verify entries, and coordinate rotating payouts. It gives members and organisers a way to see what was agreed and what has been recorded.',
    contribution: 'I prepared the initial prototype for our group to review.',
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'React', 'TypeScript', 'Vite', 'Docker'],
    details: 'The prototype covers group and member management, contribution review, payout scheduling, missed contributions and disputes, and participation history. Members can view visual summaries, see how reliability assessments are calculated, and download PDF or CSV reports. This is a demonstration and testing platform. Contributions and payouts happen outside the platform. DANDARO does not process payments, hold funds, or provide lending services.',
    demo: 'https://dandaro-zjhz.onrender.com',
  },
  {
    id: 'bstms',
    image: { src: '/projects/bstms.webp', alt: 'BSTMS dashboard with simulated traffic and processing metrics', width: 1200, height: 780 },
    title: 'Bulawayo Smart Traffic Monitoring System (BSTMS)',
    status: 'Academic prototype · SIA 2202',
    description: 'I built a dashboard that shows simulated speeds, vehicle counts, and congestion across four Bulawayo road corridors. Java worker threads analyse each corridor concurrently, and the dashboard compares parallel and sequential processing times.',
    stack: ['Java', 'Java HttpServer', 'HTML', 'CSS', 'JavaScript'],
    demo: 'https://bstms-bulawayo.onrender.com/',
  },
  {
    id: 'logistics',
    image: { src: '/projects/logistics.webp', alt: 'Logistics dashboard with route and fuel cost inputs', width: 1200, height: 780 },
    title: 'Logistics Route Optimisation System',
    status: 'Academic decision support system',
    description: 'This tool compares delivery sequences to help managers reduce distance and fuel costs. It models a single vehicle returning to its depot as a travelling salesperson problem and uses known road distances, fuel consumption, and fuel prices to support decisions under certainty.',
    stack: ['Python', 'Flask', 'Google OR-Tools', 'SQLite', 'JavaScript'],
    demo: 'https://logistics-route-dss.onrender.com/',
  },
  {
    id: 'raindrop',
    image: { src: '/projects/raindrop.webp', alt: 'Raindrop Technologies website homepage', width: 1200, height: 780 },
    title: 'Raindrop Technologies',
    status: 'Full-stack website',
    description: 'A responsive company website that presents services and projects and captures enquiries. Flask renders the dynamic pages, and SQLite stores project records and validated contact submissions.',
    stack: ['Python', 'Flask', 'SQLite', 'HTML', 'CSS', 'JavaScript'],
    github: `${personalInfo.contact.github}/raindrop-technologies`,
    demo: 'https://mapengblessed5002.pythonanywhere.com/',
  },
];

export const educationData = [
  {
    institution: 'National University of Science and Technology (NUST), Zimbabwe',
    qualification: 'Bachelor of Honours in Informatics',
    period: '2025 – Present',
    stage: 'Year 2 (2026/27) · Preparing for Year 3 industrial attachment',
    modules: [
      'Object-Oriented Programming (Java and Python)',
      'Database Systems and Relational Modelling (SQL, SQLite)',
      'Data Visualisation',
      'Data Analysis and Simulation',
      'Application Development',
      'Data Communication and Computer Networks',
      'Applied Statistics',
      'Discrete Mathematics',
    ],
  },
  {
    institution: 'Nhedziwa High School',
    qualification: 'Advanced Level',
    period: '2023',
    grades: { 'Pure Mathematics': 'A', Biology: 'A', 'Crop Science': 'A' },
  },
  {
    institution: 'Nhedziwa High School',
    qualification: 'Ordinary Level',
    period: '2021',
    grades: { Mathematics: 'A', Geography: 'A', English: 'B', 'Combined Science': 'B', Biology: 'B', History: 'A', Agriculture: 'B' },
  },
];
export const certificationsData = [
  {
    id: "cert-1",
    name: "[INSERT CERTIFICATE NAME — e.g., Python Programming Essentials]",
    issuer: "[INSERT ISSUING BODY — e.g., Cisco Networking Academy / Coursera]",
    completionDate: "[INSERT MONTH, YEAR]",
    credentialId: "[CREDENTIAL ID OR VERIFICATION CODE]",
    verificationUrl: "[INSERT VERIFICATION URL]",
    status: "Placeholder — Ready for Actual Credential",
    isPlaceholder: true,
    category: "Programming"
  },
  {
    id: "cert-2",
    name: "[INSERT CERTIFICATE NAME — e.g., Relational Database & SQL Fundamentals]",
    issuer: "[INSERT ISSUING BODY — e.g., freeCodeCamp / Sololearn / IBM]",
    completionDate: "[INSERT MONTH, YEAR]",
    credentialId: "[CREDENTIAL ID OR VERIFICATION CODE]",
    verificationUrl: "[INSERT VERIFICATION URL]",
    status: "Placeholder — Ready for Actual Credential",
    isPlaceholder: true,
    category: "Databases"
  },
  {
    id: "cert-3",
    name: "[INSERT CERTIFICATE NAME — e.g., Version Control with Git & GitHub]",
    issuer: "[INSERT ISSUING BODY — e.g., LinkedIn Learning / Coursera]",
    completionDate: "[INSERT MONTH, YEAR]",
    credentialId: "[CREDENTIAL ID OR VERIFICATION CODE]",
    verificationUrl: "[INSERT VERIFICATION URL]",
    status: "Placeholder — Ready for Actual Credential",
    isPlaceholder: true,
    category: "Developer Tools"
  }
];
