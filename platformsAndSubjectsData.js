export const CERTIFICATION_PROVIDERS = [
  {
    name: 'AWS – Amazon Web Services',
    brand: 'aws',
    intro: 'The world’s most widely adopted cloud platform, offering role-based cloud certifications trusted by startups and Fortune 500 employers alike.',
    certifications: [
      'AWS Certified Cloud Practitioner (Foundational)',
      'AWS Certified AI Practitioner (Foundational)',
      'AWS Certified Solutions Architect – Associate',
      'AWS Certified Developer – Associate',
    ],
    skills: ['Cloud architecture', 'IAM & security', 'EC2, S3, Lambda, RDS', 'Cloud billing & well-architected design'],
    relevance: 'Signals immediate cloud readiness for Cloud Engineer, DevOps, and Full-Stack Backend roles.',
    officialUrl: 'https://aws.amazon.com/certification/',
    registerUrl: 'https://aws.amazon.com/certification/',
  },
  {
    name: 'Microsoft Azure',
    brand: 'azure',
    intro: 'Microsoft’s enterprise cloud ecosystem with strong student discount programs and clear Fundamentals-to-Associate pathways via Microsoft Learn.',
    certifications: [
      'Microsoft Certified: Azure Fundamentals (AZ-900)',
      'Microsoft Certified: Azure AI Fundamentals (AI-900)',
      'Microsoft Certified: Azure Data Fundamentals (DP-900)',
      'Microsoft Certified: Azure Administrator Associate (AZ-104)',
    ],
    skills: ['Cloud computing models', 'Azure compute & storage', 'AI services & cognitive APIs', 'Identity & governance'],
    relevance: 'Highly valued by enterprise IT consultancies, SaaS companies, and campus recruiters using Microsoft stacks.',
    officialUrl: 'https://learn.microsoft.com/credentials/',
    registerUrl: 'https://learn.microsoft.com/credentials/',
  },
  {
    name: 'IBM (IBM SkillsBuild & Professional Credentials)',
    brand: 'ibm',
    intro: 'IBM offers free, structured, industry-recognized digital badges and certifications through IBM SkillsBuild covering AI, Cloud, Data Science, and Cybersecurity.',
    certifications: [
      'IBM SkillsBuild: Artificial Intelligence Fundamentals',
      'IBM SkillsBuild: Cybersecurity Fundamentals',
      'IBM Cloud Essentials / Enterprise Data Science Badges',
    ],
    skills: ['Generative AI & prompt engineering', 'Data analytics', 'Cybersecurity principles', 'Cloud & containers'],
    relevance: '100% free student learning paths with verifiable Credly digital badges you can feature directly on LinkedIn.',
    officialUrl: 'https://skillsbuild.org/',
    registerUrl: 'https://skillsbuild.org/',
  },
  {
    name: 'Google Cloud',
    brand: 'gcp',
    intro: 'Google Cloud certifications validate expertise in cloud infrastructure, Kubernetes, data engineering, and applied generative AI.',
    certifications: [
      'Google Cloud Digital Leader',
      'Google Cloud Certified: Associate Cloud Engineer',
      'Google Cloud Certified: Generative AI Leader / ML tracks',
    ],
    skills: ['Compute Engine & GKE (Kubernetes)', 'BigQuery & data pipelines', 'Vertex AI', 'Cloud IAM & networking'],
    relevance: 'Strong differentiator for students targeting Cloud, Data Engineering, and AI/ML engineering roles.',
    officialUrl: 'https://cloud.google.com/learn/certification',
    registerUrl: 'https://cloud.google.com/learn/certification',
  },
  {
    name: 'Oracle (Oracle University)',
    brand: 'oracle',
    intro: 'Oracle University provides industry-respected certifications in Oracle Cloud Infrastructure (OCI), enterprise databases, and Java programming.',
    certifications: [
      'Oracle Cloud Infrastructure (OCI) Foundations Associate',
      'OCI Generative AI Professional',
      'Oracle Certified Associate / Professional: Java SE',
    ],
    skills: ['Core Java & OOP mastery', 'SQL & relational databases', 'OCI networking & compute', 'Enterprise cloud security'],
    relevance: 'Oracle Java certifications and OCI credentials stand out strongly for Java backend and database-heavy interviews.',
    officialUrl: 'https://education.oracle.com/oracle-certification',
    registerUrl: 'https://education.oracle.com/oracle-certification',
  },
  {
    name: 'Infosys Springboard',
    brand: 'infosys',
    intro: 'Infosys’s flagship digital learning platform providing free, corporate-aligned technical courses, assessments, and partner pathways for Indian engineering students.',
    certifications: [
      'Infosys Certified Python / Java Programming tracks',
      'Full Stack & Web Development Skill Tracks',
      'Cloud, AI, and Cybersecurity Foundations (with AWS & Microsoft partner modules)',
    ],
    skills: ['Programming fundamentals', 'Software engineering', 'Aptitude & communication', 'Cloud & agile delivery'],
    relevance: 'Directly aligned with campus placement expectations and widely recognized during Indian engineering recruitment drives.',
    officialUrl: 'https://infyspringboard.onwingspan.com/',
    registerUrl: 'https://infyspringboard.onwingspan.com/',
  },
];

export const VTU_SUBJECTS = [
  {
    name: 'Python Programming',
    code: 'Core Language',
    intro: 'A versatile, readable, high-level language powering web backends, automation scripts, data science, and AI/ML systems.',
    concepts: ['Variables & data types', 'Lists, tuples, sets, dictionaries', 'Functions, lambdas & comprehensions', 'OOP, modules & file I/O'],
    whyImportant: 'Python lets you write clean solutions rapidly in coding rounds and serves as the primary language for AI/ML and backend APIs.',
    applications: ['Machine learning pipelines (PyTorch, Scikit-Learn)', 'FastAPI/Django backend servers', 'Automation & data scraping scripts'],
    interviewTopics: ['Mutable vs immutable types', 'List vs tuple performance', 'Decorators & generators', 'Shallow vs deep copy'],
    approach: 'Write 15–20 small scripts weekly instead of just reading slides; build a mini CLI or Flask/FastAPI project.',
  },
  {
    name: 'Java Programming',
    code: 'Enterprise OOP',
    intro: 'A statically typed, platform-independent object-oriented language running on the JVM, foundational to enterprise systems and Android.',
    concepts: ['JVM, JRE & JDK architecture', 'OOP (Abstraction, Encapsulation, Inheritance, Polymorphism)', 'Collections Framework & Generics', 'Exception handling & Multithreading'],
    whyImportant: 'Most service and product companies test OOP design and DSA using Java; Spring Boot remains an industry standard.',
    applications: ['Banking & e-commerce backend microservices', 'Android mobile applications', 'Distributed enterprise platforms'],
    interviewTopics: ['String vs StringBuilder', 'HashMap internal working', 'Interface vs Abstract class', 'Java 8 Streams & Lambdas'],
    approach: 'Draw memory diagrams (Stack vs Heap) when learning OOP and implement core DSA structures cleanly in Java.',
  },
  {
    name: 'Operating Systems (OS)',
    code: 'Systems Core',
    intro: 'The system software layer managing CPU scheduling, memory, processes, threads, filesystems, and hardware resources.',
    concepts: ['Process vs Thread & PCB', 'CPU Scheduling (FCFS, SJF, Round Robin)', 'Deadlocks & Banker’s Algorithm', 'Paging, Segmentation & Virtual Memory'],
    whyImportant: 'Product company interviews heavily test OS concepts to ensure you understand how your code actually executes on hardware.',
    applications: ['Linux server administration & Docker containers', 'Multithreaded backend performance tuning', 'Embedded & real-time systems'],
    interviewTopics: ['Mutex vs Semaphore', 'Thrashing & Page replacement (LRU/FIFO)', 'Context switching overhead', '4 necessary conditions for Deadlock'],
    approach: 'Practice scheduling numericals by hand and install Linux (Ubuntu/WSL) to experience processes, `top`, and permissions firsthand.',
  },
  {
    name: 'Computer Networks (CN)',
    code: 'Systems Core',
    intro: 'Explains how data travels reliably across local networks and the global Internet through layered protocols.',
    concepts: ['OSI 7-Layer vs TCP/IP 4-Layer models', 'IPv4/IPv6 addressing & Subnetting', 'TCP vs UDP (3-way handshake)', 'HTTP/HTTPS, DNS, DHCP, ARP'],
    whyImportant: 'Every web app, cloud microservice, and REST API runs over Computer Networks—crucial for backend, cloud, and SRE roles.',
    applications: ['REST & WebSocket web applications', 'Cloud VPCs, load balancers & CDNs', 'Cybersecurity & packet analysis'],
    interviewTopics: ['What happens when you type a URL in the browser?', 'TCP flow & congestion control', 'HTTP status codes & SSL/TLS handshake', 'Subnet mask calculation'],
    approach: 'Use browser DevTools Network tab and `ping` / `traceroute` / `nslookup` commands to observe protocols in action.',
  },
  {
    name: 'Database Management Systems (DBMS)',
    code: 'Data Core',
    intro: 'Covers structured data modeling, relational algebra, SQL querying, ACID transactions, and indexing.',
    concepts: ['ER Diagrams & Relational Model', 'Normalization (1NF, 2NF, 3NF, BCNF)', 'SQL Joins, Group By & Subqueries', 'ACID properties, Indexing & Concurrency'],
    whyImportant: 'Virtually every software interview includes SQL queries and schema design questions.',
    applications: ['E-commerce inventory & order databases (PostgreSQL, MySQL)', 'Banking transaction ledgers', 'Analytics warehouses'],
    interviewTopics: ['INNER vs LEFT JOIN', 'Primary vs Foreign vs Unique keys', '2nd highest salary SQL query', 'B-Tree indexing & SQL vs NoSQL'],
    approach: 'Install MySQL or PostgreSQL locally, design a 4-table student/event schema, and write 30+ real queries.',
  },
  {
    name: 'Data Structures & Algorithms (DSA)',
    code: 'Problem Solving',
    intro: 'The study of organizing data efficiently and designing algorithms with optimal time and space complexity.',
    concepts: ['Arrays, Strings, Linked Lists, Stacks & Queues', 'Trees, BSTs, Heaps & Graphs', 'Sorting, Searching & Two-Pointer patterns', 'Recursion, Backtracking & Dynamic Programming'],
    whyImportant: 'The #1 filter in technical coding rounds across product startups and major tech companies.',
    applications: ['Search autocomplete (Tries)', 'Maps shortest path routing (Dijkstra/BFS)', 'Database indexing (B+ Trees)'],
    interviewTopics: ['Time & Space Complexity (Big-O)', 'Detect cycle in Linked List / Graph', 'Binary Search variants', 'Sliding Window & HashMap optimizations'],
    approach: 'Master one pattern per week on LeetCode/HackerRank; always analyze brute-force first before optimizing.',
  },
  {
    name: 'Artificial Intelligence (AI)',
    code: 'Emerging Tech',
    intro: 'Explores intelligent agents, heuristic search, knowledge representation, reasoning, and modern generative AI.',
    concepts: ['State-space search (BFS, DFS, A*)', 'Adversarial search (Minimax, Alpha-Beta)', 'Propositional & First-Order Logic', 'LLMs, Prompting & Agentic workflows'],
    whyImportant: 'AI literacy is now expected across software roles, enabling you to build intelligent features and automate workflows.',
    applications: ['AI chatbots & RAG knowledge assistants', 'Game playing & pathfinding engines', 'Automated decision support systems'],
    interviewTopics: ['Informed vs Uninformed search', 'How A* heuristic works', 'Difference between AI, ML, and Deep Learning', 'Hallucination & RAG concepts'],
    approach: 'Implement BFS/A* on a simple grid puzzle, then experiment with an LLM API to build a small Q&A assistant.',
  },
  {
    name: 'Machine Learning (ML)',
    code: 'Emerging Tech',
    intro: 'Teaches computers to learn patterns from historical data to make predictions or discover structure without explicit rules.',
    concepts: ['Supervised vs Unsupervised vs Reinforcement Learning', 'Linear/Logistic Regression, Decision Trees, SVM, K-Means', 'Bias-Variance tradeoff & Overfitting', 'Evaluation metrics (Accuracy, Precision, Recall, F1)'],
    whyImportant: 'Essential for Data Science, ML Engineer, and AI Product roles; also common in final-year engineering major projects.',
    applications: ['Credit fraud detection & medical diagnosis', 'Movie/product recommendation engines', 'Predictive maintenance in IoT'],
    interviewTopics: ['Precision vs Recall (when to prioritize which)', 'Preventing overfitting (Regularization, Cross-validation)', 'Random Forest vs XGBoost', 'Train/Validation/Test split'],
    approach: 'Start with Scikit-Learn on a clean CSV dataset (Kaggle), focus on data cleaning and evaluation before complex neural nets.',
  },
];

export const EMAIL_TEMPLATES = [
  {
    id: 'job-apply',
    title: '1. Applying for a Job (Fresher / Entry-Level)',
    subject: 'Application for [Role Title, e.g., Junior Software Engineer] – [Your Full Name]',
    body: `Dear [Hiring Manager's Name / Recruitment Team],

I hope this email finds you well.

I am writing to express my strong interest in the [Role Title] position at [Company Name], as listed on [Platform / Company Careers Page]. I am a final-year B.E. Information Science and Engineering student at [Your College Name] with hands-on experience in [Top 3 Skills, e.g., React.js, Node.js, and Java].

During my academic projects, I built [Project Name], where I [1-line measurable achievement, e.g., engineered role-based access control and real-time tracking using React and MongoDB]. I have also solved [X]+ algorithmic problems on LeetCode/HackerRank and hold certifications in [Relevant Certification].

I have attached my resume for your review. I would welcome the opportunity to discuss how my skills align with your engineering team's goals.

Thank you for your time and consideration.

Best regards,
[Your Full Name]
[Phone Number] | [Email Address]
LinkedIn: [Your LinkedIn URL] | GitHub: [Your GitHub URL]`,
  },
  {
    id: 'sending-resume',
    title: '2. Sending a Resume via Referral or Direct Contact',
    subject: 'Resume for [Role / Internship Title] – [Your Full Name] ([Graduation Year])',
    body: `Dear [Recipient's Name],

Thank you for connecting with me and offering to review my profile.

As discussed, please find attached my updated resume for the [Role / Internship Title] opportunity at [Company Name]. Here is a quick snapshot of my background:
• Degree: B.E. in [Branch], [College Name] (CGPA: [Your CGPA])
• Core Stack: [Languages & Frameworks]
• Key Project: [Project Title] – [1-line impact]

Please let me know if any additional details or project links would be helpful. I truly appreciate your guidance and support.

Warm regards,
[Your Full Name]
[Phone Number] | [LinkedIn URL] | [GitHub URL]`,
  },
  {
    id: 'internship-request',
    title: '3. Requesting an Internship (Cold Outreach)',
    subject: 'Internship Inquiry: [Domain, e.g., Web Development / Cloud] – [Your Full Name]',
    body: `Dear [Name / Engineering Lead],

I hope you are having a productive week. I have been following [Company Name]'s recent work on [mention specific product or engineering blog], and I deeply admire how your team approaches [specific problem].

I am currently a [Semester/Year] engineering student specializing in [Branch] with practical experience in [Tech Stack]. Recently, I developed [Project Name], which [briefly describe what it solves or automates].

I am seeking a [Duration, e.g., 8-week / 6-month] internship starting [Month] and would be thrilled to contribute to your team while learning from experienced engineers. My resume and GitHub portfolio are linked below for your reference.

Would you have 10 minutes for a brief conversation, or could you direct me to the appropriate person handling student internships?

Sincerely,
[Your Full Name]
[College Name] | [Phone Number]
GitHub: [URL] | LinkedIn: [URL]`,
  },
  {
    id: 'interview-followup',
    title: '4. Following Up After an Interview',
    subject: 'Following up: [Role Title] Interview – [Your Full Name]',
    body: `Dear [Interviewer's Name / Recruiter Name],

I hope you are doing well.

I am writing to politely follow up regarding my [Technical / HR] interview for the [Role Title] position held on [Interview Date]. I truly enjoyed our discussion about [mention a specific topic or project discussed] and remain very enthusiastic about joining [Company Name].

Please let me know if there are any updates regarding the next steps or if you need any further information from my end.

Thank you again for your time.

Best regards,
[Your Full Name]
[Phone Number] | [Email Address]`,
  },
  {
    id: 'asking-info',
    title: '5. Asking for Information (Hackathon / Event / Faculty / Mentor)',
    subject: 'Inquiry Regarding [Event / Research / Program Name] – [Your Full Name]',
    body: `Dear [Sir / Madam / Recipient's Name],

I hope this message finds you well.

I am [Your Full Name], a [Year/Semester] [Branch] student at [College Name]. I am writing to request clarification regarding [specific topic, e.g., submission guidelines for the upcoming hackathon / prerequisites for the certification workshop].

Specifically, could you please confirm:
1. [First concise question]
2. [Second concise question]

Thank you for your time and assistance. I look forward to your reply.

Respectfully,
[Your Full Name]
[USN / Student ID, if applicable] | [Phone Number]`,
  },
  {
    id: 'sending-project',
    title: '6. Sending Project Details to a Mentor or Evaluator',
    subject: 'Project Submission & Demo Links: [Project Title] – [Your Name / Team Name]',
    body: `Dear [Mentor / Professor / Evaluator Name],

Please find below the complete details and deliverables for our project, "[Project Title]":

• Problem Statement: [1–2 sentence summary]
• Tech Stack: [e.g., React.js, Node.js, Express, MongoDB]
• Key Implemented Features: [Bullet 1, Bullet 2, Bullet 3]
• GitHub Repository: [GitHub Link]
• Live Demo / Video Walkthrough: [Demo Link]

We have also attached the project documentation/report for your review. We look forward to your valuable feedback.

Warm regards,
[Your Full Name]
[Team Members, if applicable]
[Contact Number]`,
  },
  {
    id: 'thank-you',
    title: '7. Thank-You Email After an Interview',
    subject: 'Thank you for the interview – [Role Title] ([Your Full Name])',
    body: `Dear [Interviewer's Name],

Thank you very much for taking the time to speak with me today about the [Role Title] opportunity at [Company Name].

I especially appreciated learning about [mention a specific technical challenge, team culture detail, or product goal discussed during the interview]. Our conversation further strengthened my excitement about contributing my skills in [Skill 1] and [Skill 2] to your team.

Thank you once again for the engaging discussion. I look forward to staying in touch.

Best regards,
[Your Full Name]
[Phone Number] | [LinkedIn URL]`,
  },
];

export const BUILD_DOMAINS = [
  {
    id: 'ai-ml',
    title: '1. Artificial Intelligence & Machine Learning (AI/ML)',
    intro: 'Build intelligent software solutions that automate decisions, extract insights from messy data, or assist users via natural language and computer vision.',
    problems: [
      'Students struggle to map campus syllabi to real interview readiness.',
      'Small clinics or rural citizens lack fast triage for preliminary medical reports.',
      'Manual resume screening creates bottlenecks and misses genuine project skill.',
    ],
    ideas: [
      'Smart Syllabus-to-Interview Gap Analyzer using RAG & LLM quizzes',
      'Multilingual Voice Assistant for local civic/healthcare queries',
      'Automated Code Review & Viva Practice Companion for engineering labs',
    ],
    technologies: ['Python', 'FastAPI / Flask', 'Scikit-Learn / PyTorch', 'Gemini API / OpenAI', 'React.js'],
    expectedSolution: 'A working pipeline accepting real user input (text, CSV, PDF, or image), running inference or grounded LLM logic, and displaying clear, explainable outputs.',
    guidance: 'Start with a single narrow user flow. Use pre-trained APIs or lightweight Scikit-Learn models first so you can ship a reliable live demo within hackathon time limits.',
  },
  {
    id: 'education',
    title: '2. Education & Skill Development',
    intro: 'Design platforms that make technical learning interactive, personalized, accessible across languages, and aligned with industry careers.',
    problems: [
      'Passive video lectures rarely verify whether a student actually understood concepts.',
      'First-generation engineering students lack structured roadmaps for hackathons and placements.',
      'Peer study groups are fragmented across chat threads without shared trackers.',
    ],
    ideas: [
      'Interactive Code-Visualizer & Concept Flashcard Studio for VTU subjects',
      'Peer-to-Peer Mock Interview & Project Feedback Arena',
      'Gamified Micro-Learning Tracker linking daily DSA streaks to internship readiness',
    ],
    technologies: ['React.js / Next.js', 'Node.js & Express', 'PostgreSQL / MongoDB', 'WebSockets', 'Tailwind / CSS3'],
    expectedSolution: 'An intuitive web or mobile app with interactive learning modules, instant feedback/scoring, and persistent progress tracking.',
    guidance: 'Pre-populate 1–2 polished sample modules so judges can test the interactive learning loop in 30 seconds without creating dummy content first.',
  },
  {
    id: 'civic-safety',
    title: '3. Civic Engagement & Public Safety',
    intro: 'Create citizen-centric applications that improve urban transparency, emergency response, campus safety, and community coordination.',
    problems: [
      'Broken streetlights, potholes, or waste overflows go unreported due to clunky municipal portals.',
      'Night commuters and campus students lack quick SOS sharing with verified local responders.',
      'Disaster relief volunteers struggle to match real-time supply needs with local shelters.',
    ],
    ideas: [
      'Geo-Tagged Civic Issue Reporter with duplicate clustering and status tracking',
      'One-Tap Campus & Commuter Safety Beacon with live location sharing',
      'Community Resource & Blood/Disaster Relief Coordination Dashboard',
    ],
    technologies: ['React.js / React Native', 'Geolocation API / Leaflet Maps', 'Node.js', 'Firebase / MongoDB', 'Push Notifications'],
    expectedSolution: 'A responsive location-aware application showing live reporting, map visualization, role-based triage (Citizen vs Authority), and status updates.',
    guidance: 'Simulate real geolocation coordinates cleanly during your pitch and demonstrate both the citizen reporting screen and the authority resolution dashboard.',
  },
  {
    id: 'ar-vr',
    title: '4. Extended Reality (AR/VR)',
    intro: 'Blend 3D digital models with physical or virtual environments for immersive engineering visualization, campus navigation, and hands-on training.',
    problems: [
      'Students struggle to visualize 3D hardware circuits, engines, or molecular structures from 2D textbooks.',
      'New campus visitors and freshers get lost finding specific labs and seminar halls.',
      'Physical lab equipment is expensive or limited in access outside lab hours.',
    ],
    ideas: [
      'WebAR 3D Engineering Hardware & Data Structure Visualizer in the browser',
      'Interactive Virtual Campus Tour & Lab Safety Simulator',
      'AR Interior / Product Prototype Placement Viewer for student innovators',
    ],
    technologies: ['Three.js / React Three Fiber', 'WebXR / AR.js / A-Frame', 'Unity (C#)', 'Blender (3D glTF models)'],
    expectedSolution: 'An interactive 3D/WebAR experience runnable directly on a smartphone browser or laptop without heavy installation barriers.',
    guidance: 'Use WebXR / Three.js with lightweight `.glb` models so judges can scan a QR code on their phone and experience your AR prototype immediately!',
  },
];
