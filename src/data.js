const drive = id => `https://drive.google.com/file/d/${id}/view?usp=sharing`;
export const links = { github: 'https://github.com/sadvik-asus', linkedin: 'https://www.linkedin.com/in/sadvikkumar', email: 'vadlasadvik99@gmail.com' };
export const roles = ['AI/ML Engineer', 'Software Developer', 'Full-Stack Builder', 'Network Security Enthusiast'];
export const skills = [
  ['AI & ML', 'TensorFlow, PyTorch, Scikit-learn, Deep Learning, Federated Learning, NLP, Time-Series Forecasting, Anomaly Detection, OpenCV, Pandas, NumPy'],
  ['Generative AI', 'RAG, Embeddings, Groq Llama-3, Google Gemini, Sentence-Transformers'],
  ['Languages', 'Python, Java, JavaScript, TypeScript, SQL, HTML/CSS'],
  ['Web & APIs', 'React, Vite, Tailwind CSS, FastAPI, Flask, REST APIs'],
  ['Databases & Tools', 'MySQL, PostgreSQL, SQLite, Docker, Git/GitHub, GitHub Actions, Pytest'],
  ['Networking & Security', 'P4-16, SDN, TCP/IP, Mininet']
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
  { title: 'Code Unnati – Foundation', text: '2024–25 · Python, Data Analysis, AI, SAP Conversational AI', url: drive('1BL8gZgZWv_sgSXqIjZU9gX3Gklqok8lH') },
  { title: 'AI Club ECET · Event Lead', text: 'CIPHER STORM hackathon (Mar 2026) and IoT Workshop (Apr 2025).' }
];
export const stats = [
  { to: 9.26, dec: 2, label: 'CGPA' }, { to: 2, label: 'Internships' },
  { to: projects.length, label: 'Featured projects' }, { to: 2, label: 'Code Unnati courses' }
];
