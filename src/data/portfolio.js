// All the text on the site lives in this file. Change it here, not in the components.
// Leave a link or photo as "" to hide it.

export const profile = {
  firstName: "Sankumba",
  lastName: "Balajo",
  headline: ["Building", "useful", "software"], // the middle word is highlighted
  intro:
    "Computer science student building software, securing systems and turning data into decisions.",
  about: [
    "I'm a computer science student at Albukhary International University in Malaysia, originally from The Gambia. I design and build software for practical problems, from a campus marketplace where students order ahead to my final year project, a platform that assesses how ready manufacturers are for Industry 4.0.",
    "My security training includes the Google Cybersecurity and Google IT Support Professional Certificates and New York University's Introduction to Cyber Security Specialization. I apply it in network design, in cryptography and in research on detecting social engineering attacks.",
    "I also lead. In 2025/26 I was President of the Gambian Students' Association and the executive member for community outreach on the School of Computing and Informatics committee. I'm looking for an internship from March 2027, in Malaysia or remote.",
  ],
  location: "Alor Setar, Malaysia",
  timeZone: "Asia/Kuala_Lumpur",
  status: "Internship, March 2027",
  avatar: "/photos/avatar.jpg", // small round picture in the menu bar
  photo: "/photos/profile.jpg", // large picture in the About section
  email: "sankungb8@gmail.com",
  studentEmail: "sankumba.balajo@student.aiu.edu.my",
  github: "https://github.com/sankungb8-bot",
  linkedin: "https://www.linkedin.com/in/sankumba-balajo-13b16a185/",
};

export const focusAreas = ["Software engineering", "Cybersecurity", "Data science and AI"];

// Each project gets a card, and a page that opens when the card is clicked.
export const projects = [
  {
    slug: "industry-4-readiness",
    title: "Industry 4.0 Readiness Platform",
    category: "Final year project",
    year: "Team of three, 2026/27",
    img: "/industry4-card.svg",
    imgPosition: "left top",
    heroImg: "/industry4.svg",
    tagline:
      "A web platform that measures how ready a manufacturer is for Industry 4.0, finds its digital gaps and turns them into a prioritised improvement roadmap.",
    features: [
      "Readiness is scored with Industry4WRD, Malaysia's national Industry 4.0 framework.",
      "Production maturity is assessed separately, and improvements are ranked with the Smart Industry Readiness Index (SIRI) Prioritisation Matrix.",
      "Assessors, managers and respondents each have their own access and approval steps.",
      "Reviewed recommendations become planned actions, a phased roadmap and a PDF report.",
    ],
    results: [
      "The scoring methods are tested against worked examples from published studies.",
      "Every calculation is stored with an audit record, so a result can be traced to its inputs.",
    ],
    stack: ["React", "TypeScript", "FastAPI", "Python", "PostgreSQL", "Docker", "GitHub Actions"],
    links: {},
  },
  {
    slug: "kalipeh-wallet",
    title: "Kalipeh Digital Wallet",
    category: "Mobile and fintech",
    year: "Contributor, December 2026",
    img: "/wallet-card.svg",
    imgPosition: "left top",
    heroImg: "/wallet.svg",
    tagline:
      "A mobile wallet for sending money, requesting payments and using cash agents, with a back-office website for staff. I joined an existing codebase and contributed to both apps.",
    features: [
      "Built code-based cash deposits and withdrawals, confirmed by an agent in the app.",
      "Added a PIN check before money moves, and retry keys so a lost connection cannot cause a double payment.",
      "Moved login tokens into the phone's secure storage and limited staff actions in the admin site by role.",
      "Added QR code scanning, money requests and a transaction details screen.",
    ],
    results: [
      "Fixed failures in sending money, sign-in sessions and admin actions.",
      "Added unit tests, Docker setups and setup guides so others can run both apps.",
    ],
    stack: ["React Native", "Expo", "React", "Tailwind CSS", "Docker", "GitHub Actions"],
    links: {
      repo: "https://github.com/sankungb8-bot/wallet-mobilenext/tree/sank-develop",
      secondRepo: "https://github.com/sankungb8-bot/wallet-adminapp/tree/sank-develop",
    },
    repoLabels: ["Mobile app code", "Admin site code"],
  },
  {
    slug: "campus-microstore",
    title: "AIU Campus Microstore",
    category: "Software engineering",
    year: "Team of four, 2026",
    img: "/microstore.jpg",
    heroImg: "/microstore-products.jpg",
    tagline:
      "A full-stack marketplace that brings campus vendors, products and service bookings into one web app, so students can order ahead instead of queueing.",
    features: [
      "A single catalogue covers products and services from vendors across the campus.",
      "Booking is built in for services such as grooming, alongside product orders.",
      "I was responsible for the vendors and stores module of the database design.",
    ],
    results: ["75 automated tests passing across the core APIs, as recorded in the project report."],
    stack: ["React", "Python", "FastAPI", "MySQL", "SQLite"],
    links: { live: "https://aiu-store.vercel.app/" },
  },
  {
    slug: "sales-dashboard",
    title: "Online Retail Dashboard",
    category: "Data science",
    year: "Team of five, December 2026",
    img: "/dashboard.jpg",
    imgPosition: "left top",
    heroImg: "/dashboard.jpg",
    tagline:
      "An interactive analytics dashboard that turns public sales data from a UK giftware wholesaler into clear business insight.",
    features: [
      "14 interactive charts across six tabs, with filters for date, region, country and customer type.",
      "An 11-step cleaning process took 1,067,371 raw rows down to 1,003,353 valid sales lines.",
      "Each chart has a sentence that explains what the current selection shows.",
    ],
    results: [
      "Revenue more than doubles in November compared with January to August.",
      "The top 20% of customers bring in 77% of revenue.",
    ],
    stack: ["Python", "Streamlit", "Plotly"],
    links: { live: "https://ccs3133-online-retail-dashboard.streamlit.app/" },
  },
  {
    slug: "social-engineering-nlp",
    title: "Detecting Social Engineering",
    category: "Data science and cybersecurity",
    year: "Research paper, one co-author, June 2026",
    img: "/nlp.svg",
    imgPosition: "left top", // which part of the picture the card shows
    heroImg: "/nlp.svg",
    tagline:
      "Applied research that uses natural language processing and machine learning to detect phishing, pretexting, baiting and scareware in text messages.",
    features: [
      "The training data combines messages from several public datasets.",
      "TF-IDF converts the wording of each message into features a model can learn from.",
      "Two classifiers, LinearSVC and Naive Bayes, were trained and compared.",
    ],
    results: ["LinearSVC reached 97.52% accuracy.", "Naive Bayes reached 95.78% accuracy."],
    stack: ["Text classification", "TF-IDF", "LinearSVC", "Naive Bayes"],
    links: {},
  },
  {
    slug: "cipher-visualizer",
    title: "Transposition Cipher Visualizer",
    category: "Cybersecurity",
    year: "Individual project, 2026",
    img: "/cipher.svg",
    demo: true, // shows the small cipher tool in place of a picture
    tagline:
      "An interactive teaching tool that shows, step by step, how a columnar transposition cipher rearranges a message.",
    features: [
      "The message is written in rows under a key word.",
      "The columns are then read in the alphabetical order of the key's letters.",
    ],
    results: ["Shows each step, instead of only giving the final answer."],
    stack: ["React", "TypeScript", "D3", "FastAPI", "pytest"],
    links: {},
  },
  {
    slug: "thank-you-form",
    title: "Thank-you Form",
    category: "Cloud deployment",
    year: "Learning project, December 2026",
    img: "/thank-you-form.jpg",
    heroImg: "/thank-you-form.jpg",
    tagline:
      "A sign-up service deployed end to end across separate frontend, backend and database hosts, with automated email confirmation.",
    features: [
      "The page is hosted on Firebase and the backend runs on Render.",
      "Entries are saved in a locked-down Supabase database.",
      "Secret keys stay on the server and never reach the browser.",
    ],
    results: ["A working live form that emails each person who signs up."],
    stack: ["Firebase Hosting", "Render", "Supabase", "Node.js", "Docker"],
    links: { repo: "https://github.com/sankungb8-bot/form_testing_repo" },
  },
].map((project, i) => ({ ...project, id: i + 1 }));

// Shorter project descriptions, shown as a list under the large project cards.
export const moreProjects = [
  {
    title: "Campus E-waste and Laptop Repair",
    category: "Sustainability",
    text: "An initiative that teaches students basic laptop repair, extending the life of devices and reducing electronic waste on campus.",
  },
  {
    title: "Gambia Go",
    category: "Entrepreneurship",
    text: "A service marketplace concept that connects customers with local service providers.",
  },
  {
    title: "SAMTECH",
    category: "E-commerce",
    text: "A platform that gives mobile phone sellers their own online shop.",
  },
  {
    title: "Segmented Campus Network",
    category: "Networking and security",
    text: "A local area network designed in Cisco Packet Tracer, with separate segments and policies that control the traffic between them.",
  },
  {
    title: "Operating System Automation",
    category: "Systems",
    text: "Scripts that automate routine operating system tasks.",
  },
  {
    title: "Workflow Command Centre",
    category: "AI and automation",
    text: "A hackathon build that automates a business workflow and sends an alert when a disruption occurs.",
  },
];

// The Experience section.
export const highlights = [
  {
    title: "President, Gambian Students' Association",
    place: "Albukhary International University",
    date: "2025/26 session",
    text: "Led the executive committee representing Gambian students at the university. Received a certificate of recognition and a Leadership Excellence Award.",
  },
  {
    title: "Executive Member, Community Outreach",
    place: "School of Computing and Informatics committee",
    date: "2025/26",
    text: "Held the community outreach portfolio on the school's committee.",
  },
  {
    title: "Teaching Assistant",
    place: "Albukhary International University",
    date: "August to September 2026",
    text: "Assisted two lecturers in Cryptography and Cyber Ethics over a two-month semester. Between 75% and 80% of the students earned A grades.",
  },
  {
    title: "Moderator, Cybersecurity Talk",
    place: "CipherNest, student-led cybersecurity club",
    date: "Albukhary International University",
    text: "Moderated an on-stage discussion with a professor, introducing new students to cybersecurity and encouraging them to take the initiative in the field.",
  },
  {
    title: "Autopilot Asia Hackathon",
    place: "Supervity",
    date: "2026",
    text: "Built a command centre that automates a workflow and raises an alert when it is disrupted.",
  },
  {
    title: "University Coding Competition",
    place: "Albukhary International University",
    date: "Fifth of 15",
    text: "Placed fifth in the university's coding competition.",
  },
];

// To add a certificate, copy one block. "link" can hold its verification address, or "".
export const certifications = [
  {
    title: "Google Cybersecurity Professional Certificate",
    issuer: "Google, through Coursera, October 2025",
    text: "Nine courses with practical assessments in Python, Linux, SQL, security information and event management (SIEM) and intrusion detection, including how to identify and mitigate common risks, threats and vulnerabilities.",
    link: "",
  },
  {
    title: "Introduction to Cyber Security Specialization",
    issuer: "New York University, through Coursera, July 2025",
    text: "Four courses covering cyber attacks, countermeasures, real-time threat detection and mitigation, and enterprise and infrastructure security.",
    link: "",
  },
  {
    title: "Google IT Support Professional Certificate",
    issuer: "Google, through Coursera, May 2025",
    text: "Five courses with practical assessments in troubleshooting and customer service, networking, operating systems, system administration and security.",
    link: "",
  },
  {
    title: "PCEP: Certified Entry-Level Python Programmer",
    issuer: "Python Institute, April 2026",
    text: "Python fundamentals: data types, control flow, collections, functions and exceptions.",
    link: "",
  },
  {
    title: "Developing AI Applications",
    issuer: "DataCamp track, 21 hours",
    text: "Eight courses and two projects covering the OpenAI API, prompt engineering, embeddings, Hugging Face, LangChain, AI ethics and data privacy.",
    link: "https://www.datacamp.com/completed/statement-of-accomplishment/track/692dd2b57615478b92b08fb27f72836ce641fa2e",
  },
  {
    title: "AWS Cloud Practitioner (CLF-C02) Track",
    issuer: "DataCamp exam preparation, 10 hours",
    text: "Cloud computing fundamentals, AWS technology and services, and AWS security and cost management.",
    link: "https://www.datacamp.com/completed/statement-of-accomplishment/track/7a606a17c45193cc130d8c41f48bdaa81e228beb",
  },
  {
    title: "Intermediate Docker and Advanced Git",
    issuer: "DataCamp courses",
    text: "Two courses that build on the container and version control tools I use in my projects.",
    link: "",
  },
  {
    title: "First Step into SOC",
    issuer: "TryHackMe badge, July 2026",
    text: "Introductory practical exercises in the work of a security operations centre.",
    link: "",
  },
  {
    title: "Youth Consulting Training Development Programme",
    issuer: "Impetus Strategy, June 2026",
    text: "A two-day workplace readiness workshop held with the university.",
    link: "",
  },
];

// The sliding photo cards in the Moments section. The files are in public/photos.
// "position" chooses which part of a photo stays visible: left/right, then top/bottom.
// "widePosition" replaces it on computers. Leave it out if "position" suits both.
export const moments = [
  {
    src: "/photos/handover.jpg",
    position: "center 22%",
    title: "Leadership handover",
    text: "Handing over the leadership of the Gambian Students' Association to the incoming committee.",
  },
  {
    src: "/photos/school-certificate.jpg",
    position: "52% center",
    title: "With the dean",
    text: "I served on the School of Computing and Informatics committee as the executive member for community outreach, 2025/26.",
  },
  {
    src: "/photos/stage.jpg",
    position: "70% center",
    title: "Cybersecurity Talk",
    text: "Moderating CipherNest's Cybersecurity Talk, which encouraged new students to take the initiative in cybersecurity.",
  },
  {
    src: "/photos/ceremony.jpg",
    position: "center 82%",
    widePosition: "center 61%",
    title: "Certificates",
    text: "Certificates presented at the association's leadership handover.",
  },
  {
    src: "/photos/members.jpg",
    position: "center 55%",
    title: "The association",
    text: "Members of the Gambian Students' Association at the handover.",
  },
  {
    src: "/photos/smk-gulau.jpg",
    position: "center 95%",
    widePosition: "center 82%",
    title: "SMK Gulau",
    text: "With the group at SMK Gulau.",
  },
  {
    src: "/photos/football.jpg",
    position: "center 60%",
    title: "Football",
    text: "The team on the pitch at night.",
  },
  {
    src: "/photos/university.jpg",
    position: "center 40%",
    title: "At the university",
    text: "With fellow students at Albukhary International University.",
  },
];

export const capabilities = [
  { title: "Web and mobile", desc: "React and React Native apps backed by Python and Node.js APIs.", icon: "web" },
  { title: "Database design", desc: "Relational data modelling with PostgreSQL, MySQL and SQLite.", icon: "database" },
  { title: "Cloud and CI", desc: "Docker, automated checks and deployment to cloud hosts.", icon: "cloud" },
  { title: "Cybersecurity", desc: "Vulnerability scanning, malware checks and applied cryptography.", icon: "shield" },
  { title: "Networking", desc: "Segmented networks and traffic policies in Cisco Packet Tracer.", icon: "network" },
  { title: "Data science", desc: "Data cleaning, dashboards and machine learning for text.", icon: "chart" },
  { title: "Automation", desc: "Scripts and workflows that remove repetitive work.", icon: "terminal" },
];
