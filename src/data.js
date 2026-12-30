const drive = id => `https://drive.google.com/file/d/${id}/view?usp=sharing`;
export const links = { github: 'https://github.com/sadvik-asus', linkedin: 'https://www.linkedin.com/in/sadvikkumar', email: 'vadlasadvik99@gmail.com', instagram: 'https://www.instagram.com/blexed._sadvik' };
export const roles = ['AI/ML Engineer', 'Associate Software Developer', 'Full-Stack Builder', 'Network Security Enthusiast'];
export const heroSummary = 'Final-year B.Tech CSE (AI & ML) student seeking Associate Software Developer and AI/ML roles — building end-to-end ML pipelines, RAG systems, and full-stack apps with Python, FastAPI, React, and SQL.';
export const heroStacks = [
  { key: 'frontend', title: 'Frontend', group: 'Core & Web', items: 'React, Vite, TypeScript, Tailwind CSS' },
  { key: 'backend', title: 'Backend', group: 'Core & Web', items: 'FastAPI, Flask, REST APIs, Python' },
  { key: 'database', title: 'Databases', group: 'Data & Tools', items: 'PostgreSQL, pgvector, MySQL, SQLite' },
  { key: 'ai', title: 'AI & ML', group: 'AI & ML', items: 'TensorFlow, PyTorch, RAG, Gemini & Llama-3' }
];
export const education = [
  {
    degree: 'B.Tech in Computer Science & Engineering (AI & ML)',
    school: 'Ellenki College of Engineering and Technology',
    location: 'Hyderabad, Telangana',
    period: '2023 – 2027',
    score: 'CGPA: 9.26 / 10.0',
    highlights: 'Machine Learning, Deep Learning, Federated Learning, Computer Networks, Full-Stack Development'
  },
  {
    degree: 'Intermediate (Class XII)',
    school: 'Sri Chaitanya Junior College',
    period: '2021 – 2023',
    score: 'GPA: 9.5 / 10.0',
    highlights: 'Mathematics, Physics, Chemistry (MPC)'
  }
];
export const skills = [
  { name: 'Languages', group: 'Core & Web', list: 'Python, Java, JavaScript (ES6+), SQL, HTML/CSS' },
  { name: 'Backend & APIs', group: 'Core & Web', list: 'REST APIs, FastAPI, Flask, JSON' },
  { name: 'Web & Frontend', group: 'Core & Web', list: 'React, Vite, TypeScript, Tailwind CSS, Responsive Design, Dark/Light Theming' },
  { name: 'ML Frameworks', group: 'AI & ML', list: 'TensorFlow, PyTorch, Scikit-learn, Pandas, NumPy, OpenCV, PySyft / Flower, Librosa, Streamlit, Sentence-Transformers' },
  { name: 'Generative AI & ML', group: 'AI & ML', list: 'RAG, Embeddings, Groq Llama-3, Google Gemini, Deep Learning, Federated Learning, NLP, Time-Series Forecasting, Anomaly Detection' },
  { name: 'Databases', group: 'Data & Tools', list: 'MySQL, PostgreSQL (Supabase, pgvector), SQLite' },
  { name: 'Tools & Platforms', group: 'Data & Tools', list: 'Docker, Docker Compose, Git/GitHub, GitHub Actions, Pytest, Vercel, Render, Pega Platform, VS Code, PyCharm' },
  { name: 'Networking & Security', group: 'Networking', list: 'P4-16, SDN, TCP/IP, Mininet' }
];
export const timeline = [
  { when: 'Aug – Sep 2026', title: 'Pega National Internship Program · SmartBridge', text: 'Built a low-code Vehicle Service Management app with a five-stage case workflow and skill-based routing.', url: drive('1mavE6ymM54_nn-Lyel_hOkgKs6pSDA0D') },
  { when: 'Jun – Jul 2025', title: 'AI & ML Intern · AICTE-Edunet (IBM SkillsBuild)', text: 'Built and deployed an income classification pipeline with a Streamlit front end.', url: drive('13XDApCOIhZj9svfUs1TjbpZYjnz8cjfz') }
];
export const projects = [
  { name: 'CiteRight', cat: 'AI/ML', repo: 'CiteRight', text: 'Cited drafts from your documents, with a trust check on every claim.', tags: 'React, FastAPI, RAG, pgvector', live: 'https://cite-right-nine.vercel.app' },
  { name: 'Echo-Guard', cat: 'AI/ML', repo: 'Echo-Guard-Predictive-Maintenance', text: 'CNN on Mel-spectrograms to detect machine failure from vibration data.', tags: 'TensorFlow, Streamlit, Docker', live: 'https://echo-guard-predictive-maintenance.vercel.app' },
  { name: 'Self-Evolving AI Honeypot', cat: 'Security', repo: 'Self-Evolving-AI-HoneyPot', text: 'SSH honeypot that uses Gemini to fake realistic environments and log attackers.', tags: 'Python, Flask, SQLite' },
  { name: 'Neuro-Mimesis', cat: 'Security', repo: 'Neuro_Mimesis', text: 'Continuous identity verification from behavioral biometrics.', tags: 'React, TypeScript, Flask' },
  { name: 'Voice Cloning Detector', cat: 'AI/ML', repo: 'voice-cloning-detector', text: 'Team project for SIH 2026: detects cloned voices in calls.', tags: 'Wav2Vec2, FastAPI, React' },
  { name: 'Flood Forecasting', cat: 'AI/ML', repo: 'FloodForecasting_Using_FederatedLearning', text: 'Federated learning for the Krishna River Basin without sharing raw data.', tags: 'Federated Learning, Python' },
  { name: 'P4 DDoS Mitigation', cat: 'Networking', repo: 'P4-DDoS-Mitigation', text: 'Drops SYN floods inside the network data plane.', tags: 'P4, BMv2, Docker' },
  { name: 'In-Network FL Aggregation', cat: 'Networking', repo: 'P4-In-Network-FederatedLearning-Aggregation', text: 'Sums model gradients inside programmable switches.', tags: 'P4, Mininet, Scapy' },
  { name: 'Health Insurance Prediction', cat: 'AI/ML', repo: 'Health-insurance-prediction', text: 'Predicts which health insurance customers may want vehicle insurance.', tags: 'Jupyter, Machine Learning' }
];
export const certs = [
  { title: 'Pega National Internship Program · SmartBridge', text: 'Aug – Sep 2026 · Internship Completion Certificate · Low-code Vehicle Service Management', url: timeline[0].url },
  { title: 'AI & ML Internship · AICTE-Edunet (IBM SkillsBuild)', text: 'Jun – Jul 2025 · Internship Completion Certificate · Income Classification Pipeline', url: timeline[1].url },
  { title: 'Code Unnati – Advanced', text: '2025–26 · AI/ML, Deep Learning, Edge Computing, SAP Analytics Cloud, ABAP', url: drive('1-IhU5BV9PbYkVR6CU2JHJjpcnT5JHoeq') },
  { title: 'Code Unnati – Foundation', text: '2024–25 · Python, Data Analysis, AI, SAP Conversational AI', url: drive('1BL8gZgZWv_sgSXqIjZU9gX3Gklqok8lH') }
];
export const stats = [
  { to: 9.26, dec: 2, label: 'CGPA' }, { to: 2, label: 'Internships' },
  { to: projects.length, label: 'Featured projects' }, { to: 2, label: 'Code Unnati courses' }
];
