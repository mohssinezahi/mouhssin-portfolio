import React, { useMemo, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Download,
  ExternalLink,
  Code2,
  Database,
  BrainCircuit,
  BarChart3,
  Cloud,
  Languages,
  BriefcaseBusiness,
  GraduationCap,
  Sparkles,
  Menu,
  X,
} from "lucide-react";

const content = {
  en: {
    nav: ["Home", "About", "Skills", "Experience", "Projects", "Education", "Contact"],
    badge: "Engineering Student · Data Science & AI",
    heroTitle: "Hi, I’m Mouhssin Ez Zahy.",
    heroSubtitle:
      "I build data-driven solutions using Machine Learning, Business Intelligence, Big Data, and clear dashboarding.",
    heroText:
      "4th-year engineering student in Data Science and Artificial Intelligence, focused on turning raw data into useful models, reports, dashboards, and business insights.",
    ctaPrimary: "Launch contact",
    ctaSecondary: "Open project lab",
    location: "Fes, Morocco",
    nationality: "Moroccan",
    vehicle: "Personal vehicle",
    aboutTitle: "About me",
    aboutText:
      "I am a Data Science & AI engineering student with practical experience in Python, Power BI, SQL, Spark, ETL workflows, data warehousing, and data visualization. I can work from functional analysis and data preparation to modeling, reporting, and clear presentation of insights. My bilingual professional communication experience in English and French helps me collaborate effectively with technical and non-technical teams.",
    focusTitle: "Career focus",
    focus: ["Data Science", "Business Intelligence", "Big Data & Spark", "AI / Machine Learning", "Dashboards & reporting"],
    skillsTitle: "Technical cockpit",
    softSkillsTitle: "Human skills",
    softSkills: [
      "Analytical thinking",
      "Problem solving",
      "Data storytelling",
      "Team collaboration",
      "Bilingual communication",
      "Time management",
      "Organization",
      "Adaptability",
    ],
    languagesTitle: "Languages",
    languages: ["Arabic — Native", "French — Professional", "English — Professional", "Spanish — Basic"],
    experienceTitle: "Experience timeline",
    educationTitle: "Education",
    projectsTitle: "Project laboratory",
    contactTitle: "Let’s build something data-driven",
    contactText:
      "I am open to opportunities in Data Science, Business Intelligence, Big Data, AI, and dashboard/reporting projects.",
    interestsTitle: "Interests",
    interests: ["Gym", "Football", "Gaming"],
    downloadCv: "Download CV",
    footer: "Bilingual data-science portfolio — designed to feel like an interactive analytics lab.",
    cvFile: "/cv-en.pdf",
    projectFilter: "Choose a data path",
    viewCase: "Open case study",
    close: "Close",
    scanButton: "Run profile scan",
    scanTitle: "Live profile scan",
    scanLines: [
      "Loading analytical profile...",
      "Matching skills with data roles...",
      "Detecting BI, ML, Spark and dashboard strengths...",
      "Profile ready for Data Science & AI opportunities.",
    ],
    filters: [
      { id: "all", label: "All" },
      { id: "data", label: "Data Science" },
      { id: "bi", label: "BI" },
      { id: "bigdata", label: "Big Data" },
      { id: "blockchain", label: "Blockchain" },
      { id: "ai", label: "AI / Vision" },
    ],
    metricLabels: {
      profile: "Profile match",
      stack: "Technical stack",
      storytelling: "Data storytelling",
    },
    experiences: [
      {
        role: "Data Science Intern",
        company: "TECHNOCOLLABS · India",
        date: "Jul 2025 – Sep 2025",
        points: [
          "Built Power BI dashboards and Python-based analysis workflows to clean, visualize, and interpret datasets.",
          "Supported reporting, dashboard design, and coding tasks in real project conditions.",
          "Improved practical skills in data visualization, analytical reasoning, and communicating results clearly.",
        ],
      },
      {
        role: "Bilingual Customer Advisor",
        company: "Cnexia · Fes",
        date: "Jul 2024 – Present",
        points: [
          "Handled customer interactions in English and French while developing communication and problem-solving skills.",
          "Balanced work with engineering studies, strengthening time management, discipline, stress management, and adaptability.",
        ],
      },
    ],
    education: {
      degree: "Engineering Student — Data Science & AI",
      school: "National School of Applied Sciences Fes",
      date: "Sep 2022 – Present",
      points: [
        "Relevant coursework: Machine Learning, Deep Learning, Big Data, Business Intelligence, IoT, Blockchain, Multi-Agent Systems, Cloud & Virtualization, Embedded Systems basics, Web Development, VR/Game Development, Marketing, and Human Resource Management.",
        "Built academic projects combining analysis, modeling, dashboards, reporting, and user-facing interfaces.",
        "Baccalaureate — Physical Sciences, Mention Bien.",
      ],
    },
    skillGroups: [
      {
        title: "Programming & Web",
        icon: Code2,
        score: 88,
        items: ["Python", "Java", "C++", "SQL", "JavaScript", "TypeScript", "HTML", "CSS", "C# basics"],
      },
      {
        title: "Data Science & AI",
        icon: BrainCircuit,
        score: 90,
        items: ["Machine Learning", "Deep Learning", "ANN", "CNN", "RNN", "Model evaluation", "Data analysis", "Data visualization"],
      },
      {
        title: "BI & Data Engineering",
        icon: Database,
        score: 92,
        items: ["Power BI", "ETL", "OLAP", "Data Warehousing", "Spark", "Spark SQL", "Hadoop/HDFS", "YARN", "Kafka Streams", "RabbitMQ basics"],
      },
      {
        title: "Cloud, DevOps & Tools",
        icon: Cloud,
        score: 80,
        items: ["AWS", "Google Cloud Platform", "Microsoft Azure", "Docker", "Virtualization", "Linux", "Windows", "Git/GitHub", "Jupyter", "Google Colab", "Streamlit", "Advanced Excel", "FPDF"],
      },
      {
        title: "Other Technologies",
        icon: Sparkles,
        score: 78,
        items: ["Blockchain", "IoT", "Multi-Agent Systems", "VR basics", "Unity", "Blender", "Embedded systems basics"],
      },
    ],
    projects: [
      {
        title: "Stock Rupture Prediction Platform",
        category: "data",
        tag: "Data Science",
        tech: "Python · Streamlit · Pandas · NumPy · Matplotlib · FPDF · UML",
        description:
          "Designed a data-driven platform from functional analysis to implementation, including UML diagrams, data processing, visualization, stock monitoring, and automatic PDF report generation.",
        insight: "Turns stock datasets into alerts, dashboards and automated PDF reports.",
      },
      {
        title: "Airbnb Price Prediction with Spark ML",
        category: "bigdata",
        tag: "Big Data",
        tech: "PySpark · Spark MLlib · RandomForestRegressor · Feature Engineering · Flask basics",
        description:
          "Built and evaluated a rental price prediction pipeline using preprocessing, derived features, train/test split, regression metrics, and model integration debugging.",
        insight: "Shows how distributed Spark pipelines can support predictive modeling.",
      },
      {
        title: "BI & Data Warehouse Project",
        category: "bi",
        tag: "Business Intelligence",
        tech: "Power BI · SQL · ETL · OLAP · Data Modeling",
        description:
          "Modeled BI workflows around ETL, OLAP analysis, data warehouse concepts, and interactive reporting dashboards.",
        insight: "Connects ETL, modeling and reporting into decision-ready dashboards.",
      },
      {
        title: "Blockchain & Multi-Agent Delivery System",
        category: "blockchain",
        tag: "Blockchain",
        tech: "Blockchain · Smart Contracts · Ganache · Remix · SMA",
        description:
          "Worked on a blockchain-based delivery scenario focused on user interface flow, transaction visualization, and system behavior.",
        insight: "Makes transaction flow and system behavior visible for users.",
      },
      {
        title: "Deep Learning & Computer Vision Practice",
        category: "ai",
        tag: "AI / Vision",
        tech: "Python · TensorFlow/Keras basics · OpenCV · Streamlit",
        description:
          "Practiced ANN/CNN/RNN concepts and explored real-time computer vision workflows with emphasis on model behavior and UI integration.",
        insight: "Explores model behavior through practical real-time UI experiments.",
      },
    ],
  },
  fr: {
    nav: ["Accueil", "Profil", "Compétences", "Expérience", "Projets", "Formation", "Contact"],
    badge: "Élève ingénieur · Data Science & IA",
    heroTitle: "Bonjour, je suis Mouhssin Ez Zahy.",
    heroSubtitle:
      "Je conçois des solutions orientées données avec le Machine Learning, la Business Intelligence, le Big Data et le dashboarding.",
    heroText:
      "Élève ingénieur en 4e année en Data Science et Intelligence Artificielle, orienté vers la transformation des données en modèles, rapports, tableaux de bord et insights clairs.",
    ctaPrimary: "Lancer le contact",
    ctaSecondary: "Ouvrir le lab projets",
    location: "Fès, Maroc",
    nationality: "Marocain",
    vehicle: "Véhicule personnel",
    aboutTitle: "Profil professionnel",
    aboutText:
      "Je suis élève ingénieur en Data Science & IA avec une expérience pratique en Python, Power BI, SQL, Spark, workflows ETL, entrepôts de données et visualisation. Je peux intervenir de l’analyse fonctionnelle et la préparation des données jusqu’à la modélisation, le reporting et la présentation claire des insights. Mon expérience de communication professionnelle bilingue en français et en anglais me permet de collaborer efficacement avec des équipes techniques et non techniques.",
    focusTitle: "Objectif professionnel",
    focus: ["Data Science", "Business Intelligence", "Big Data & Spark", "IA / Machine Learning", "Dashboards & reporting"],
    skillsTitle: "Cockpit technique",
    softSkillsTitle: "Compétences humaines",
    softSkills: [
      "Esprit analytique",
      "Résolution de problèmes",
      "Data storytelling",
      "Travail en équipe",
      "Communication bilingue",
      "Gestion du temps",
      "Organisation",
      "Adaptabilité",
    ],
    languagesTitle: "Langues",
    languages: ["Arabe — Langue maternelle", "Français — Professionnel", "Anglais — Professionnel", "Espagnol — Notions"],
    experienceTitle: "Timeline d’expérience",
    educationTitle: "Formation",
    projectsTitle: "Laboratoire de projets",
    contactTitle: "Construisons quelque chose orienté données",
    contactText:
      "Je suis ouvert aux opportunités en Data Science, Business Intelligence, Big Data, IA et projets de dashboards/reporting.",
    interestsTitle: "Centres d’intérêt",
    interests: ["Gym", "Football", "Gaming"],
    downloadCv: "Télécharger le CV",
    footer: "Portfolio bilingue data-science — conçu comme un laboratoire analytique interactif.",
    cvFile: "/cv-fr.pdf",
    projectFilter: "Choisir un chemin data",
    viewCase: "Ouvrir l’étude",
    close: "Fermer",
    scanButton: "Lancer le scan profil",
    scanTitle: "Scan profil en direct",
    scanLines: [
      "Chargement du profil analytique...",
      "Correspondance avec les rôles data...",
      "Détection des forces BI, ML, Spark et dashboarding...",
      "Profil prêt pour les opportunités Data Science & IA.",
    ],
    filters: [
      { id: "all", label: "Tous" },
      { id: "data", label: "Data Science" },
      { id: "bi", label: "BI" },
      { id: "bigdata", label: "Big Data" },
      { id: "blockchain", label: "Blockchain" },
      { id: "ai", label: "IA / Vision" },
    ],
    metricLabels: {
      profile: "Adéquation profil",
      stack: "Stack technique",
      storytelling: "Data storytelling",
    },
    experiences: [
      {
        role: "Stagiaire Data Science",
        company: "TECHNOCOLLABS · Inde",
        date: "Juil. 2025 – Sep. 2025",
        points: [
          "Conception de dashboards Power BI et de workflows d’analyse Python pour nettoyer, visualiser et interpréter des jeux de données.",
          "Participation à des tâches de reporting, de conception de dashboards et de développement dans des conditions proches du réel.",
          "Renforcement des compétences en visualisation de données, raisonnement analytique et communication des résultats.",
        ],
      },
      {
        role: "Conseiller Client Bilingue",
        company: "Cnexia · Fès",
        date: "Juil. 2024 – Présent",
        points: [
          "Gestion des interactions clients en français et en anglais avec développement des compétences en communication et résolution de problèmes.",
          "Travail en parallèle des études d’ingénierie, renforçant la gestion du temps, la discipline, la résistance au stress et l’adaptabilité.",
        ],
      },
    ],
    education: {
      degree: "Élève ingénieur — Data Science & IA",
      school: "École Nationale des Sciences Appliquées Fès",
      date: "Sep. 2022 – Présent",
      points: [
        "Cours pertinents : Machine Learning, Deep Learning, Big Data, Business Intelligence, IoT, Blockchain, Systèmes Multi-Agents, Cloud & Virtualisation, bases des systèmes embarqués, Développement Web, VR/Game Development, Marketing et Gestion des Ressources Humaines.",
        "Réalisation de projets académiques combinant analyse, modélisation, dashboards, reporting et interfaces utilisateur.",
        "Baccalauréat — Sciences Physiques, mention Bien.",
      ],
    },
    skillGroups: [
      {
        title: "Programmation & Web",
        icon: Code2,
        score: 88,
        items: ["Python", "Java", "C++", "SQL", "JavaScript", "TypeScript", "HTML", "CSS", "bases en C#"],
      },
      {
        title: "Data Science & IA",
        icon: BrainCircuit,
        score: 90,
        items: ["Machine Learning", "Deep Learning", "ANN", "CNN", "RNN", "Évaluation de modèles", "Analyse de données", "Visualisation"],
      },
      {
        title: "BI & Data Engineering",
        icon: Database,
        score: 92,
        items: ["Power BI", "ETL", "OLAP", "Data Warehousing", "Spark", "Spark SQL", "Hadoop/HDFS", "YARN", "Kafka Streams", "bases RabbitMQ"],
      },
      {
        title: "Cloud, DevOps & Outils",
        icon: Cloud,
        score: 80,
        items: ["AWS", "Google Cloud Platform", "Microsoft Azure", "Docker", "Virtualisation", "Linux", "Windows", "Git/GitHub", "Jupyter", "Google Colab", "Streamlit", "Excel avancé", "FPDF"],
      },
      {
        title: "Technologies complémentaires",
        icon: Sparkles,
        score: 78,
        items: ["Blockchain", "IoT", "Systèmes Multi-Agents", "bases VR", "Unity", "Blender", "bases systèmes embarqués"],
      },
    ],
    projects: [
      {
        title: "Plateforme de prédiction de rupture de stock",
        category: "data",
        tag: "Data Science",
        tech: "Python · Streamlit · Pandas · NumPy · Matplotlib · FPDF · UML",
        description:
          "Conception d’une plateforme orientée données, de l’analyse fonctionnelle à l’implémentation, avec diagrammes UML, traitement des données, visualisation, suivi du stock et génération automatique de rapports PDF.",
        insight: "Transforme les datasets de stock en alertes, dashboards et rapports PDF.",
      },
      {
        title: "Prédiction du prix Airbnb avec Spark ML",
        category: "bigdata",
        tag: "Big Data",
        tech: "PySpark · Spark MLlib · RandomForestRegressor · Feature Engineering · bases Flask",
        description:
          "Construction et évaluation d’un pipeline de prédiction des prix de location avec prétraitement, variables dérivées, séparation train/test, métriques de régression et intégration du modèle.",
        insight: "Montre comment Spark peut soutenir un pipeline prédictif distribué.",
      },
      {
        title: "Projet BI & Data Warehouse",
        category: "bi",
        tag: "Business Intelligence",
        tech: "Power BI · SQL · ETL · OLAP · Data Modeling",
        description:
          "Modélisation de workflows BI autour de l’ETL, de l’analyse OLAP, des concepts de data warehouse et de tableaux de bord interactifs.",
        insight: "Relie ETL, modélisation et reporting dans des dashboards décisionnels.",
      },
      {
        title: "Système de livraison Blockchain & SMA",
        category: "blockchain",
        tag: "Blockchain",
        tech: "Blockchain · Smart Contracts · Ganache · Remix · SMA",
        description:
          "Travail sur un scénario de livraison basé sur la blockchain, centré sur le flux de l’interface utilisateur, la visualisation des transactions et le comportement du système.",
        insight: "Rend visibles le flux des transactions et le comportement du système.",
      },
      {
        title: "Pratique Deep Learning & Vision par ordinateur",
        category: "ai",
        tag: "IA / Vision",
        tech: "Python · bases TensorFlow/Keras · OpenCV · Streamlit",
        description:
          "Pratique des concepts ANN/CNN/RNN et exploration de workflows de vision par ordinateur en temps réel avec focus sur le comportement du modèle et l’intégration UI.",
        insight: "Explore le comportement des modèles à travers une UI temps réel.",
      },
    ],
  },
};

const navIds = ["home", "about", "skills", "experience", "projects", "education", "contact"];

const nodePositions = [
  [18, 20],
  [33, 12],
  [49, 24],
  [66, 13],
  [82, 27],
  [24, 48],
  [43, 45],
  [62, 52],
  [78, 47],
  [33, 76],
  [55, 74],
  [74, 80],
];

function Section({ id, title, children }) {
  return (
    <section id={id} className="scroll-mt-24 py-20">
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.55 }}
      >
        <div className="mb-10 flex items-center gap-3">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 44 }}
            viewport={{ once: true }}
            className="h-px bg-sky-400"
          />
          <h2 className="text-3xl font-bold tracking-tight text-slate-100 md:text-4xl">{title}</h2>
        </div>
        {children}
      </motion.div>
    </section>
  );
}

function Pill({ children, className = "" }) {
  return (
    <span className={`rounded-full border border-slate-700 bg-slate-900/80 px-3 py-1 text-sm text-slate-300 shadow-sm ${className}`}>
      {children}
    </span>
  );
}

function Card({ children, className = "", onClick }) {
  return (
    <motion.div
      onClick={onClick}
      whileHover={{ y: -6, scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      className={`group rounded-3xl border border-slate-800 bg-slate-900/82 p-6 shadow-xl shadow-slate-950/20 backdrop-blur transition hover:border-sky-400/50 hover:shadow-sky-950/30 ${onClick ? "cursor-pointer" : ""} ${className}`}
    >
      {children}
    </motion.div>
  );
}

const backgroundImage =
  "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=2400&q=85";

function NeuralBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-slate-950" />

      {/* Real image, but pushed behind the content and heavily dimmed for readability */}
      <div
        className="absolute inset-0 scale-105 bg-cover opacity-[0.16] blur-[1.5px]"
        style={{
          backgroundImage: `url(${backgroundImage})`,
          backgroundPosition: "72% center",
        }}
      />

      {/* Strong dark layer so the text always stays readable */}
      <div className="absolute inset-0 bg-slate-950/88" />

      {/* Data/AI atmosphere without crossing the writing */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_22%,rgba(56,189,248,0.22),transparent_30%),radial-gradient(circle_at_85%_80%,rgba(129,140,248,0.18),transparent_28%),radial-gradient(circle_at_12%_85%,rgba(14,165,233,0.10),transparent_28%)]" />

      {/* Very subtle grid, not too bright */}
      <div className="absolute inset-0 opacity-[0.08] bg-[linear-gradient(to_right,rgba(56,189,248,0.28)_1px,transparent_1px),linear-gradient(to_bottom,rgba(56,189,248,0.20)_1px,transparent_1px)] bg-[size:92px_92px]" />

      {/* Decorative dashboard lines placed mostly on the right side */}
      <svg className="absolute inset-0 h-full w-full opacity-30" preserveAspectRatio="none">
        <defs>
          <linearGradient id="dashboardLineClean" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0" />
            <stop offset="45%" stopColor="#22d3ee" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#818cf8" stopOpacity="0.45" />
          </linearGradient>
        </defs>

        {[18, 36, 54, 72].map((y, index) => (
          <motion.path
            key={y}
            d={`M 48 ${y}% C 62 ${y - 8}%, 74 ${y + 10}%, 100 ${y - 2}%`}
            fill="none"
            stroke="url(#dashboardLineClean)"
            strokeWidth="1"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: [0.2, 1, 0.2], opacity: [0.08, 0.45, 0.08] }}
            transition={{ duration: 7, delay: index * 1.1, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
      </svg>

      {/* Small data chips kept on the far right so they don't touch text */}
      <motion.div
        animate={{ y: [0, -10, 0], opacity: [0.35, 0.7, 0.35] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[6%] top-[28%] hidden rounded-2xl border border-cyan-300/10 bg-slate-950/30 px-5 py-4 shadow-xl shadow-slate-950/20 backdrop-blur-md xl:block"
      >
        <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-cyan-200/60">model.acc</div>
        <div className="mt-1 font-mono text-xl font-black text-white/70">92.4%</div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 10, 0], opacity: [0.3, 0.65, 0.3] }}
        transition={{ duration: 5.5, delay: 0.8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[18%] right-[9%] hidden rounded-2xl border border-indigo-300/10 bg-slate-950/30 px-5 py-4 shadow-xl shadow-slate-950/20 backdrop-blur-md xl:block"
      >
        <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-indigo-200/60">spark.jobs</div>
        <div className="mt-1 font-mono text-xl font-black text-white/70">18</div>
      </motion.div>

      <div className="absolute inset-x-0 top-0 h-52 bg-gradient-to-b from-slate-950 via-slate-950/90 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-slate-950 via-slate-950/90 to-transparent" />
    </div>
  );
}

function ClickRipples({ ripples }) {
  return (
    <div className="pointer-events-none fixed inset-0 z-[90]">
      <AnimatePresence>
        {ripples.map((ripple) => (
          <motion.span
            key={ripple.id}
            initial={{ opacity: 0.45, scale: 0 }}
            animate={{ opacity: 0, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.75, ease: "easeOut" }}
            className="absolute h-28 w-28 rounded-full border border-sky-300/70 bg-sky-400/10"
            style={{ left: ripple.x - 56, top: ripple.y - 56 }}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}

function TerminalScan({ t, scanIndex, onScan }) {
  return (
    <Card className="relative overflow-hidden border-sky-400/20 bg-slate-950/80">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-400 to-transparent" />
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-sky-300">{t.scanTitle}</p>
          <h3 className="mt-2 text-xl font-black text-white">Mouhssin.ai</h3>
        </div>
        <button
          onClick={onScan}
          className="rounded-full border border-sky-400/40 bg-sky-400/10 px-4 py-2 text-sm font-bold text-sky-100 transition hover:bg-sky-400 hover:text-slate-950"
        >
          {t.scanButton}
        </button>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-black/40 p-4 font-mono text-sm">
        {t.scanLines.map((line, index) => (
          <motion.div
            key={line}
            initial={false}
            animate={{
              opacity: index <= scanIndex ? 1 : 0.25,
              x: index <= scanIndex ? 0 : -8,
            }}
            className={index <= scanIndex ? "text-sky-200" : "text-slate-600"}
          >
            <span className="text-sky-500">$</span> {line}
          </motion.div>
        ))}
      </div>
    </Card>
  );
}

function Metric({ label, value }) {
  return (
    <div>
      <div className="mb-2 flex justify-between text-xs font-bold uppercase tracking-wider text-slate-400">
        <span>{label}</span>
        <span>{value}%</span>
      </div>
      <div className="h-2 rounded-full bg-slate-800">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${value}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="h-full rounded-full bg-gradient-to-r from-sky-400 to-indigo-400"
        />
      </div>
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState("en");
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSkill, setActiveSkill] = useState(1);
  const [projectFilter, setProjectFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);
  const [scanIndex, setScanIndex] = useState(0);
  const [ripples, setRipples] = useState([]);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 130, damping: 25, restDelta: 0.001 });

  const t = content[lang];

  const stats = useMemo(
    () => [
      { value: "4+", label: lang === "en" ? "Engineering year" : "Année d’ingénierie" },
      { value: "5", label: lang === "en" ? "Project cases" : "Cas projets" },
      { value: "4", label: lang === "en" ? "Languages" : "Langues" },
    ],
    [lang]
  );

  const filteredProjects = useMemo(() => {
    if (projectFilter === "all") return t.projects;
    return t.projects.filter((project) => project.category === projectFilter);
  }, [projectFilter, t.projects]);

  const activeSkillGroup = t.skillGroups[activeSkill];

  function handlePageClick(event) {
    const interactive = event.target.closest("a, button");
    if (!interactive && event.clientX && event.clientY) {
      const id = Date.now();
      setRipples((current) => [...current.slice(-5), { id, x: event.clientX, y: event.clientY }]);
      window.setTimeout(() => {
        setRipples((current) => current.filter((ripple) => ripple.id !== id));
      }, 900);
    }
  }

  function runScan() {
    setScanIndex((current) => (current + 1) % t.scanLines.length);
  }

  return (
    <main onClick={handlePageClick} className="min-h-screen overflow-hidden bg-slate-950 text-slate-200">
      <motion.div style={{ scaleX }} className="fixed left-0 right-0 top-0 z-[80] h-1 origin-left bg-sky-400" />
      <NeuralBackground />
      <ClickRipples ripples={ripples} />

      <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-800/70 bg-slate-950/88 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
          <a href="#home" className="group flex items-center gap-2 text-lg font-black tracking-tight text-white">
            <span className="grid h-9 w-9 place-items-center rounded-2xl border border-sky-400/40 bg-sky-400/10 text-sky-200 transition group-hover:rotate-6 group-hover:bg-sky-400 group-hover:text-slate-950">
              M
            </span>
            MEZ
          </a>

          <nav className="hidden items-center gap-6 lg:flex">
            {t.nav.map((navItem, index) => (
              <a key={navItem} href={`#${navIds[index]}`} className="group relative text-sm font-medium text-slate-300 transition hover:text-sky-300">
                {navItem}
                <span className="absolute -bottom-2 left-0 h-px w-0 bg-sky-400 transition-all group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setLang(lang === "en" ? "fr" : "en")}
              className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:border-sky-400 hover:bg-sky-400 hover:text-slate-950"
              aria-label="Switch language"
            >
              <Languages className="h-4 w-4" />
              {lang === "en" ? "FR" : "EN"}
            </button>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="rounded-full border border-slate-700 bg-slate-900 p-2 text-slate-100 lg:hidden"
              aria-label="Open menu"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-slate-800 bg-slate-950 px-5 lg:hidden"
            >
              <div className="flex flex-col gap-3 py-4">
                {t.nav.map((navItem, index) => (
                  <a
                    key={navItem}
                    href={`#${navIds[index]}`}
                    onClick={() => setMenuOpen(false)}
                    className="rounded-xl px-3 py-2 text-sm font-medium text-slate-300 hover:bg-slate-900 hover:text-sky-300"
                  >
                    {navItem}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <div className="relative mx-auto max-w-7xl px-5 pt-28 md:px-8">
        <section id="home" className="grid min-h-[86vh] items-center gap-10 py-16 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-4 py-2 text-sm font-semibold text-sky-200"
            >
              <Sparkles className="h-4 w-4" />
              {t.badge}
            </motion.div>

            <h1 className="max-w-4xl text-5xl font-black leading-tight tracking-tight text-white md:text-7xl">
              {t.heroTitle}
            </h1>

            <p className="mt-6 max-w-3xl text-xl leading-8 text-slate-300 md:text-2xl">{t.heroSubtitle}</p>
            <p className="mt-5 max-w-2xl leading-7 text-slate-400">{t.heroText}</p>

            <div className="mt-6 flex flex-wrap gap-2">
              {t.focus.map((focusItem) => (
                <Pill key={focusItem} className="border-sky-400/30 bg-sky-400/10 text-sky-100">
                  {focusItem}
                </Pill>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-sky-400 px-6 py-3 font-bold text-slate-950 shadow-lg shadow-sky-500/20 transition hover:-translate-y-0.5 hover:bg-sky-300"
              >
                {t.ctaPrimary}
                <ExternalLink className="h-4 w-4" />
              </a>
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-700 bg-slate-900 px-6 py-3 font-bold text-slate-100 transition hover:-translate-y-0.5 hover:border-sky-400 hover:text-sky-300"
              >
                {t.ctaSecondary}
                <BarChart3 className="h-4 w-4" />
              </a>
            </div>
          </motion.div>

          <div className="space-y-5">
            <Card className="relative overflow-hidden">
              <div className="absolute right-[-3rem] top-[-3rem] h-36 w-36 rounded-full bg-sky-400/20 blur-2xl" />
              <div className="relative grid gap-6 md:grid-cols-[auto_1fr] md:items-center">
                <motion.div
                  whileHover={{ scale: 1.06, rotate: 1 }}
                  transition={{ type: "spring", stiffness: 250 }}
                  className="relative h-48 w-48 overflow-hidden rounded-[2rem] border-4 border-sky-400/40 shadow-2xl shadow-sky-500/30"
                >
                  <img
                    src="/profile.jpg"
                    alt="Mouhssin Ez Zahy"
                    className="h-full w-full object-cover transition duration-500 hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 to-transparent" />
                </motion.div>

                <div>
                  <h3 className="text-2xl font-bold text-white">Mouhssin Ez Zahy</h3>
                  <p className="mt-2 text-slate-400">Data Science & Artificial Intelligence</p>

                  <div className="mt-5 space-y-3 text-sm">
                    <a className="flex items-center gap-3 text-slate-300 hover:text-sky-300" href="mailto:zahimohssine05@gmail.com">
                      <Mail className="h-4 w-4 text-sky-300" />
                      zahimohssine05@gmail.com
                    </a>
                    <a className="flex items-center gap-3 text-slate-300 hover:text-sky-300" href="tel:+212708895464">
                      <Phone className="h-4 w-4 text-sky-300" />
                      0708-895464
                    </a>
                    <div className="flex items-center gap-3 text-slate-300">
                      <MapPin className="h-4 w-4 text-sky-300" />
                      {t.location}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-3">
                {stats.map((stat) => (
                  <motion.div
                    key={stat.label}
                    whileHover={{ scale: 1.04 }}
                    className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4 text-center"
                  >
                    <div className="text-2xl font-black text-white">{stat.value}</div>
                    <div className="mt-1 text-xs text-slate-400">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </Card>

            <TerminalScan t={t} scanIndex={scanIndex} onScan={runScan} />
          </div>
        </section>

        <Section id="about" title={t.aboutTitle}>
          <div className="grid gap-6 lg:grid-cols-[1fr_0.75fr]">
            <Card>
              <p className="text-lg leading-8 text-slate-300">{t.aboutText}</p>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {[
                  { icon: MapPin, text: t.location },
                  { icon: BriefcaseBusiness, text: t.nationality },
                  { icon: BarChart3, text: t.vehicle },
                ].map(({ icon: Icon, text }) => (
                  <motion.div key={text} whileHover={{ scale: 1.03 }} className="rounded-2xl bg-slate-950/60 p-4">
                    <Icon className="mb-3 h-5 w-5 text-sky-300" />
                    <p className="font-semibold text-white">{text}</p>
                  </motion.div>
                ))}
              </div>
            </Card>

            <Card>
              <h3 className="mb-5 text-xl font-bold text-white">{t.languagesTitle}</h3>
              <div className="space-y-3">
                {t.languages.map((language) => (
                  <motion.div
                    key={language}
                    whileHover={{ x: 8 }}
                    className="rounded-xl border border-slate-800 bg-slate-950/60 px-4 py-3 text-slate-300"
                  >
                    {language}
                  </motion.div>
                ))}
              </div>
            </Card>
          </div>
        </Section>

        <Section id="skills" title={t.skillsTitle}>
          <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
            <Card>
              <div className="space-y-3">
                {t.skillGroups.map((group, index) => {
                  const Icon = group.icon;
                  const isActive = activeSkill === index;
                  return (
                    <button
                      key={group.title}
                      onClick={() => setActiveSkill(index)}
                      className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-left transition ${
                        isActive
                          ? "border-sky-400 bg-sky-400 text-slate-950"
                          : "border-slate-800 bg-slate-950/60 text-slate-300 hover:border-sky-400 hover:text-sky-300"
                      }`}
                    >
                      <span className="flex items-center gap-3 font-bold">
                        <Icon className="h-5 w-5" />
                        {group.title}
                      </span>
                      <span className="text-sm font-black">{group.score}</span>
                    </button>
                  );
                })}
              </div>
            </Card>

            <AnimatePresence mode="wait">
              <motion.div
                key={`${lang}-${activeSkill}`}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.25 }}
              >
                <Card>
                  <div className="mb-6 flex items-center gap-3">
                    <div className="rounded-2xl bg-sky-400/10 p-3 text-sky-300">
                      {React.createElement(activeSkillGroup.icon, { className: "h-7 w-7" })}
                    </div>
                    <div>
                      <h3 className="text-2xl font-black text-white">{activeSkillGroup.title}</h3>
                      <p className="text-sm text-slate-400">Click another category to switch the data layer.</p>
                    </div>
                  </div>

                  <Metric label={t.metricLabels.stack} value={activeSkillGroup.score} />

                  <div className="mt-6 flex flex-wrap gap-2">
                    {activeSkillGroup.items.map((skill) => (
                      <Pill key={skill}>{skill}</Pill>
                    ))}
                  </div>
                </Card>
              </motion.div>
            </AnimatePresence>
          </div>

          <Card className="mt-6">
            <h3 className="mb-5 text-xl font-bold text-white">{t.softSkillsTitle}</h3>
            <div className="flex flex-wrap gap-3">
              {t.softSkills.map((skill) => (
                <Pill key={skill}>{skill}</Pill>
              ))}
            </div>
          </Card>
        </Section>

        <Section id="experience" title={t.experienceTitle}>
          <div className="relative space-y-5 before:absolute before:left-3 before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-slate-800 md:before:left-5">
            {t.experiences.map((exp) => (
              <div key={exp.role} className="relative pl-10 md:pl-14">
                <div className="absolute left-0 top-7 h-6 w-6 rounded-full border-4 border-slate-950 bg-sky-400 md:left-2" />
                <Card>
                  <div className="flex flex-col justify-between gap-3 md:flex-row md:items-start">
                    <div>
                      <h3 className="text-2xl font-bold text-white">{exp.role}</h3>
                      <p className="mt-1 font-semibold text-sky-300">{exp.company}</p>
                    </div>
                    <span className="rounded-full border border-slate-700 px-4 py-2 text-sm text-slate-300">{exp.date}</span>
                  </div>
                  <ul className="mt-5 space-y-3 text-slate-300">
                    {exp.points.map((point) => (
                      <li key={point} className="flex gap-3">
                        <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-sky-400" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </div>
            ))}
          </div>
        </Section>

        <Section id="projects" title={t.projectsTitle}>
          <Card className="mb-6">
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-sky-300">{t.projectFilter}</p>
            <div className="flex flex-wrap gap-3">
              {t.filters.map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => setProjectFilter(filter.id)}
                  className={`rounded-full border px-4 py-2 text-sm font-bold transition ${
                    projectFilter === filter.id
                      ? "border-sky-400 bg-sky-400 text-slate-950"
                      : "border-slate-700 bg-slate-950 text-slate-300 hover:border-sky-400 hover:text-sky-300"
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </Card>

          <motion.div layout className="grid gap-5 md:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  layout
                  key={project.title}
                  initial={{ opacity: 0, scale: 0.95, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -12 }}
                  transition={{ duration: 0.25 }}
                >
                  <Card onClick={() => setSelectedProject(project)} className="h-full">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <Pill className="border-sky-400/30 bg-sky-400/10 text-sky-100">{project.tag}</Pill>
                        <h3 className="mt-4 text-xl font-bold text-white">{project.title}</h3>
                      </div>
                      <ExternalLink className="h-5 w-5 shrink-0 text-slate-500 transition group-hover:text-sky-300" />
                    </div>
                    <p className="mt-3 text-sm font-semibold text-sky-300">{project.tech}</p>
                    <p className="mt-4 leading-7 text-slate-300">{project.description}</p>
                    <div className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-sky-300">
                      {t.viewCase}
                      <ExternalLink className="h-4 w-4" />
                    </div>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </Section>

        <Section id="education" title={t.educationTitle}>
          <Card>
            <div className="flex flex-col justify-between gap-3 md:flex-row md:items-start">
              <div className="flex gap-4">
                <div className="hidden rounded-2xl bg-sky-400/10 p-4 text-sky-300 sm:block">
                  <GraduationCap className="h-7 w-7" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">{t.education.degree}</h3>
                  <p className="mt-1 font-semibold text-sky-300">{t.education.school}</p>
                </div>
              </div>
              <span className="rounded-full border border-slate-700 px-4 py-2 text-sm text-slate-300">{t.education.date}</span>
            </div>
            <ul className="mt-6 space-y-3 text-slate-300">
              {t.education.points.map((point) => (
                <li key={point} className="flex gap-3">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-sky-400" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </Card>
        </Section>

        <Section id="contact" title={t.contactTitle}>
          <Card className="overflow-hidden">
            <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-center">
              <div>
                <p className="max-w-2xl text-lg leading-8 text-slate-300">{t.contactText}</p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <a href="mailto:zahimohssine05@gmail.com" className="inline-flex items-center gap-2 rounded-full bg-sky-400 px-5 py-3 font-bold text-slate-950 transition hover:bg-sky-300">
                    <Mail className="h-4 w-4" />
                    Email
                  </a>
                  <a href="tel:+212689077974" className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-950 px-5 py-3 font-bold text-slate-100 transition hover:border-sky-400 hover:text-sky-300">
                    <Phone className="h-4 w-4" />
                    Phone
                  </a>
                  <a href="https://github.com/mohssinezahi" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-950 px-5 py-3 font-bold text-slate-100 transition hover:border-sky-400 hover:text-sky-300">
                    <ExternalLink className="h-4 w-4" />
                    GitHub
                  </a>
                  <a href="https://www.linkedin.com/in/mouhssin-ez-zahy-599195329" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-950 px-5 py-3 font-bold text-slate-100 transition hover:border-sky-400 hover:text-sky-300">
                    <ExternalLink className="h-4 w-4" />
                    LinkedIn
                  </a>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-6">
                <h3 className="text-xl font-bold text-white">{t.interestsTitle}</h3>
                <div className="mt-5 flex flex-wrap gap-3">
                  {t.interests.map((interest) => (
                    <Pill key={interest}>{interest}</Pill>
                  ))}
                </div>
                <a href={t.cvFile} download className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full border border-slate-700 px-5 py-3 font-bold text-slate-100 transition hover:border-sky-400 hover:text-sky-300">
                  <Download className="h-4 w-4" />
                  {t.downloadCv}
                </a>
              </div>
            </div>
          </Card>
        </Section>

        <footer className="border-t border-slate-800 py-8 text-center text-sm text-slate-500">
          {t.footer}
        </footer>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/80 px-5 backdrop-blur"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 18 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              onClick={(event) => event.stopPropagation()}
              className="max-w-2xl rounded-3xl border border-slate-800 bg-slate-900 p-7 shadow-2xl shadow-slate-950"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <Pill className="border-sky-400/30 bg-sky-400/10 text-sky-100">{selectedProject.tag}</Pill>
                  <h3 className="mt-4 text-2xl font-black text-white">{selectedProject.title}</h3>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="rounded-full border border-slate-700 p-2 text-slate-300 transition hover:border-sky-400 hover:text-sky-300"
                  aria-label="Close"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <p className="mt-5 text-sm font-semibold text-sky-300">{selectedProject.tech}</p>
              <p className="mt-5 leading-8 text-slate-300">{selectedProject.description}</p>
              <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
                <p className="leading-7 text-slate-300">{selectedProject.insight}</p>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="mt-6 w-full rounded-full bg-sky-400 px-5 py-3 font-bold text-slate-950 transition hover:bg-sky-300"
              >
                {t.close}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
