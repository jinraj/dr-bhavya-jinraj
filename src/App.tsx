
import { useState } from "react";
import {
  motion,
  useScroll,
  useSpring,
} from "framer-motion";

import {
  ArrowDown,
  ArrowUpRight,
  Menu,
  X,
  Camera,
  CalendarDays,
  Scale,
  MessageCircle,
  Leaf,
  Flower2,
  HeartPulse,
  Sparkles,
  GraduationCap,
  Sun,
  Award,
  BookOpen,
} from "lucide-react";

import "./index.css";

// --------------------------------------------------
// CONFIGURATION
// Replace these with the actual contact details later.
// --------------------------------------------------

const WHATSAPP_URL = "https://wa.me/91XXXXXXXXXX";
const INSTAGRAM_URL = "https://instagram.com/yourusername";

const doctorImage = "/images/doctor-bhavya.png";

// --------------------------------------------------
// ANIMATION VARIANTS
// --------------------------------------------------

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" as const },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

// --------------------------------------------------
// DATA
// --------------------------------------------------

const qualifications = [
  {
    number: "01",
    title: "BAMS",
    subtitle: "Bachelor's Degree",
    description: "Bachelor of Ayurvedic Medicine and Surgery",
  },
  {
    number: "02",
    title: "MD in Yoga",
    subtitle: "Postgraduate Degree",
    description: "S-Vyasa University, Bengaluru · 2020",
  },
  {
    number: "03",
    title: "Skin Aesthetics",
    subtitle: "Postgraduate Diploma",
    description: "Specialized training in skin aesthetics",
  },
  {
    number: "04",
    title: "Obesity Management",
    subtitle: "Postgraduate Diploma",
    description: "Specialized training in obesity management",
  },
  {
    number: "05",
    title: "Trichology",
    subtitle: "Postgraduate Diploma",
    description: "Specialized training in hair and scalp care",
  },
  {
    number: "06",
    title: "Cupping & Ksharasutra",
    subtitle: "Postgraduate Diplomas",
    description: "Advanced therapeutic certifications",
  },
];

const experiences = [
  {
    period: "Currently Practising",
    role: "Online Ayurveda Consultant",
    organization: "Independent Practice",
    location: "Online Consultations",
    description:
      "Providing online Ayurvedic consultations and personalized lifestyle and wellness guidance.",
  },
  {
    period: "2024 – 2026",
    role: "Clinic Owner",
    organization: "Ayur Aesthetics Clinic",
    location: "Malleswaram, Bengaluru",
    description:
      "Founded and managed an Ayurveda and aesthetic care clinic, providing consultations and personalized wellness, skin and hair care guidance.",
  },
  {
    period: "Professional Experience",
    role: "Cosmetology Consultant",
    organization: "Divine Aesthetics",
    location: "Bengaluru",
    description:
      "Providing cosmetology-related consultations and aesthetic care guidance.",
  },
  {
    period: "Professional Experience",
    role: "Assistant Medical Officer",
    organization: "S-Vyasa University",
    location: "Bengaluru",
    description:
      "Contributed to healthcare services integrating Ayurveda and Yoga-based practices.",
  },
  {
    period: "Professional Experience",
    role: "Ayurveda Consultant",
    organization: "Shatayu Ayurveda Center",
    location: "Kempapura, Bengaluru",
    description:
      "Provided Ayurvedic consultations and patient care.",
  },
  {
    period: "COVID-19 Period",
    role: "COVID Medical Officer",
    organization: "Sanjaynagar Primary Health Centre",
    location: "Bengaluru",
    description:
      "Served in a medical officer role during the COVID-19 period.",
  },
];

const services = [
  {
    number: "01",
    icon: Leaf,
    title: "Ayurveda",
    subtitle: "Traditional wisdom. Personalized care.",
    description:
      "Personalized Ayurvedic consultations rooted in traditional principles and individual health requirements.",
    points: [
      "Prakriti and Dosha assessment",
      "Digestive health (Agni)",
      "Dietary guidance (Ahara & Vihara)",
      "Daily and seasonal routines (Dinacharya & Ritucharya)",
    ],
  },
  {
    number: "02",
    icon: Flower2,
    title: "Yoga Therapy",
    subtitle: "Find your natural balance.",
    description:
      "Yoga therapy integrates therapeutic yoga practices, breathing techniques and relaxation methods to support physical and mental well-being.",
    points: [
      "Therapeutic Focus - Neurological, cardiovascular, respiratory, gastrointestinal, musculoskeletal and metabolic health",
      "Holistic Yogic Approach - Annamaya, Pranamaya, Manomaya, Vijnanamaya and Anandamaya Koshas",
    ],
  },
  {
    number: "03",
    icon: Sparkles,
    title: "Skin & Hair Care",
    subtitle: "Care that starts with understanding.",
    description:
      "Personalized consultations addressing skin and hair concerns through holistic wellness and aesthetic care approaches.",
    points: [
      "Individual skin and hair analysis",
      "Common skin concerns",
      "Hair fall and scalp health", 
      "Personalised care routines"
    ],
  },
  {
    number: "04",
    icon: HeartPulse,
    title: "Lifestyle Management",
    subtitle: "Small changes. Lasting balance.",
    description:
      "Practical lifestyle guidance designed to encourage healthier everyday habits and long-term wellbeing.",
    points: [
      "Daily routines and healthy habits",
      "Nutrition and mindful eating",
      "Sleep patterns and stress management",
      "Physical activity and movement",
      "Work-life balance"
    ],
  },
];

const certifications = [
  {
    year: "2020",
    title: "Advanced Academic Qualification",
    items: ["MD in Yoga – S-Vyasa University, Bengaluru"],
  },
  {
    year: "2024",
    title: "Specialized Training & Certifications",
    items: [
      "PG Diploma in Skin Aesthetics – Tulip International, Mumbai",
      "PG Diploma in Obesity Management – Tulip International, Mumbai",
      "PG Diploma in Trichology – Tulip International, Mumbai",
      "COSCON: 2nd International Congress Conference – ISAM, Delhi",
      "Master Certificate in Permanent Makeup – V-Wonder, Bengaluru",
    ],
  },
  {
    year: "2025",
    title: "Advanced Therapeutic Certifications",
    items: [
      "PG Diploma in Cupping Therapy – Difa Ayurveda, Uttar Pradesh",
      "PG Diploma in Ksharasutra – Difa Ayurveda, Uttar Pradesh",
    ],
  },
];

// --------------------------------------------------
// REUSABLE COMPONENTS
// --------------------------------------------------

function SectionLabel({ children }: { children: string }) {
  return (
    <div className="section-label">
      {/* <span /> */}
      {children}
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <motion.div
      className="section-heading"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <SectionLabel>{eyebrow}</SectionLabel>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </motion.div>
  );
}


function AnnouncementBar() {
  return (
    <div className="announcement-bar">
      <span>
        A MORE BALANCED APPROACH TO EVERYDAY WELLBEING
      </span>

      <a href="#contact">
        Explore online consultations
        <ArrowUpRight size={13} />
      </a>
    </div>
  );
}


// --------------------------------------------------
// NAVIGATION
// --------------------------------------------------


function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Education", "#qualifications"],
    ["Experience", "#experience"],
    ["Services", "#services"],
    ["Contact", "#contact"],
  ];

  return (
    <header
      className="navbar navbar-home"
      onKeyDown={(event) => {
        if (event.key === "Escape") setMenuOpen(false);
      }}
    >
      <a
        href="#home"
        className="brand brand-home"
        onClick={() => setMenuOpen(false)}
      >
        <Flower2 className="brand-lotus" strokeWidth={1.1} />

        <span className="brand-divider" />

        <span className="brand-text">
          <span className="brand-name">Dr. Bhavya Jinraj</span>
          <span className="brand-subtitle">
            AYURVEDA · YOGA · AESTHETICS
          </span>
        </span>
      </a>

      <nav
        id="primary-navigation"
        className={`nav-links nav-home ${menuOpen ? "nav-open" : ""
          }`}
        aria-label="Main navigation"
      >
        {links.map(([label, href]) => (
          <a
            key={label}
            href={href}
            onClick={() => setMenuOpen(false)}
            className={label === "Home" ? "nav-active" : ""}
          >
            {label}
          </a>
        ))}

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
          className="nav-cta"
          onClick={() => setMenuOpen(false)}
        >
          <CalendarDays size={17} />
          Book Appointment
        </a>
      </nav>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen((current) => !current)}
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
    </header>
  );
}


// --------------------------------------------------
// HERO
// --------------------------------------------------


function Hero() {
  return (
    <section className="hero-home" id="home">

      {/* LEFT CONTENT */}

      <div className="hero-home-content">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="hero-credential">
            <span>BAMS, MD (YOGA) SCHOLAR</span>
            <span className="credential-line" />
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
        >
          Holistic Wellness
          <br />
          <span>
            <em>&</em> Aesthetic Care
          </span>
        </motion.h1>

        <motion.p
          className="hero-home-description"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          Integrating Ayurveda, Yoga and Modern Aesthetics
          for natural, long-term wellness.
        </motion.p>

        <motion.a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
          className="hero-home-cta"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
        >
          Book Consultation
          <ArrowUpRight size={21} />
        </motion.a>

        {/* THREE SERVICE HIGHLIGHTS */}

        <motion.div
          className="hero-service-highlights"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="hero-service-item">
            <Leaf size={39} strokeWidth={1.2} />
            <span>Ayurveda</span>
            <span>Consultation</span>
          </div>

          <div className="hero-service-item">
            <Flower2 size={39} strokeWidth={1.2} />
            <span>Yoga &</span>
            <span>Lifestyle</span>
          </div>

          <div className="hero-service-item">
            <Sparkles size={39} strokeWidth={1.2} />
            <span>Skin & Hair</span>
            <span>Aesthetics</span>
          </div>
        </motion.div>
      </div>

      {/* RIGHT PORTRAIT */}

      <motion.div
        className="hero-home-visual"
        initial={{ opacity: 0, x: 45 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
      >
        <div className="hero-home-image">
          <img
            src={doctorImage}
            alt="Dr. Bhavya Jinraj – Ayurveda and Yoga practitioner"
            fetchPriority="high"
          />
        </div>

        <div className="hero-home-outline" />

        <div className="hero-home-decoration">
          <Flower2 size={145} strokeWidth={0.7} />
        </div>
      </motion.div>
    </section>
  );
}


function HomeFeatureStrip() {
  const features = [
    {
      icon: Leaf,
      label: "Personalised Care",
    },
    {
      icon: Scale,
      label: "Root Cause Approach",
    },
    {
      icon: Flower2,
      label: "Natural & Safe Therapies",
    },
    {
      icon: Sparkles,
      label: "Skin & Hair Wellness",
    },
  ];

  return (
    <section className="home-feature-strip">
      <div className="home-feature-inner">
        {features.map((feature) => {
          const Icon = feature.icon;

          return (
            <div className="home-feature-item" key={feature.label}>
              <Icon size={36} strokeWidth={1.2} />
              <span>{feature.label}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}


// --------------------------------------------------
// STATS
// --------------------------------------------------

function Stats() {
  const stats = [
    { value: "6+", label: "Years of experience" },
    { value: "5,000+", label: "Consultations completed" },
    { value: "4", label: "Areas of consultation" },
  ];

  return (
    <section className="stats-section">
      <div className="stats-inner">
        {stats.map((stat) => (
          <div className="stat-item" key={stat.label}>
            <span className="stat-value">{stat.value}</span>
            <span className="stat-label">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

// --------------------------------------------------
// ABOUT
// --------------------------------------------------

function About() {
  return (
    <section className="about section-padding" id="about">
      <div className="about-decoration">
        <Sun size={120} strokeWidth={0.6} />
      </div>

      <div className="about-grid">
        <motion.div
          className="about-intro"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <SectionLabel>ABOUT THE DOCTOR</SectionLabel>

          <h2>
            Rooted in tradition.
            <br />
            <em>Focused on you.</em>
          </h2>

          <p className="about-lead">

            Balance your Doshas. Nourish your body. Harmonise your mind.
            The Ayurvedic path to holistic well-being
            begins with understanding your unique nature.

          </p>
        </motion.div>

        <motion.div
          className="about-details"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <p>
            Dr. Bhavya Jinraj is an Ayurveda and Yoga practitioner
            dedicated to promoting holistic wellbeing through
            traditional Ayurvedic knowledge and personalized
            wellness practices.
          </p>

          <p>
            Her approach integrates traditional Ayurvedic
            principles with individualized wellness recommendations,
            focusing on overall health, balance and sustainable
            lifestyle improvements.
          </p>

          <div className="about-interests">
            {[
              "Ayurveda & Panchakarma",
              "Yoga-based practices",
              "Holistic wellness",
              "Lifestyle management",
              "Skin & hair care",
              "Personalized guidance",
            ].map((item) => (
              <span key={item}>
                <Leaf size={14} /> {item}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// --------------------------------------------------
// SERVICES
// --------------------------------------------------

function Services() {
  return (
    <section className="services section-padding" id="services">
      <div className="container">
        <SectionHeading
          eyebrow="CONSULTATION SERVICES"
          title="Care that considers the whole you."
          description="Personalized consultations across four areas of wellness and aesthetic care."
        />

        <div className="services-grid">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.article
                className="service-card"
                key={service.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 }}
                whileHover={{ y: -8 }}
              >
                <div className="service-card-top">
                  <span>{service.number}</span>
                  <Icon size={27} strokeWidth={1.3} />
                </div>

                <h3>{service.title}</h3>

                <span className="service-subtitle">
                  {service.subtitle}
                </span>

                <p>{service.description}</p>

                <div className="service-divider" />

                <span className="service-focus">
                  AREAS OF FOCUS
                </span>

                <ul>
                  {service.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                <a href="#contact" className="service-link">
                  Explore consultation <ArrowUpRight size={17} />
                </a>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// --------------------------------------------------
// EXPERIENCE
// --------------------------------------------------

function Experience() {
  return (
    <section className="experience section-padding" id="experience">
      <div className="container">

        <SectionHeading
          eyebrow="PROFESSIONAL JOURNEY"
          title="A practice shaped by experience."
          description=""
        />


        <div className="experience-layout">
          <div className="experience-highlight">
            <span>PROFESSIONAL EXPERIENCE</span>
            <strong>6+</strong>
            <p>Years of learning, practice and patient care.</p>
            <div className="experience-highlight-divider" />
            <strong>5,000+</strong>
            <p>Consultations completed.</p>
          </div>

          <div className="timeline">
            {experiences.map((item, index) => (
              <motion.article
                className="timeline-item"
                key={item.role}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
              >
                <div className="timeline-marker" />

                <span className="timeline-period">
                  {item.period}
                </span>

                <h3>{item.role}</h3>

                <span className="timeline-organization">
                  {item.organization}
                </span>

                <span className="timeline-location">
                  {item.location}
                </span>

                <p>{item.description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// --------------------------------------------------
// Education And Credentials
// --------------------------------------------------

function EducationAndCredentials() {
  const academic = [
    {
      abbreviation: "BAMS",
      title: "Bachelor of Ayurvedic Medicine and Surgery",
      description: "Indian Institute of Ayurvedic Medicine and Research, Bengaluru · 2017",
      number: "01",
    },
    {
      abbreviation: "MD",
      title: "Master's Degree in Yoga",
      description: "S-Vyasa University, Bengaluru · 2020",
      number: "02",
    },
  ];

  const credentials = [
    {
      year: "2024",
      label: "Specialized Training & Certifications",
      items: [
        "PG Diploma in Skin Aesthetics – Tulip International, Mumbai",
        "PG Diploma in Obesity Management – Tulip International, Mumbai",
        "PG Diploma in Trichology – Tulip International, Mumbai",
        "Master Certificate in Permanent Makeup – V-Wonder, Bengaluru",
        "Attended COSCON: 2nd International Congress Conference – Indian Society of Aesthetic Medicine, Delhi",
      ],
    },
    {
      year: "2025",
      label: "Advanced Therapeutic Certifications",
      items: [
        "PG Diploma in Cupping Therapy – Difa Ayurveda, Uttar Pradesh",
        "PG Diploma in Ksharasutra – Difa Ayurveda, Uttar Pradesh",
      ],
    },
  ];

  return (
    <section
      className="education-credentials section-padding"
      id="qualifications"
    >
      <div className="container">


        <div className="education-heading">
          <SectionLabel>
            EDUCATION & PROFESSIONAL CREDENTIALS
          </SectionLabel>
        </div>


        <div className="education-layout">

          {/* ACADEMIC QUALIFICATIONS */}

          <div className="academic-panel">
            <div className="education-panel-heading">
              <GraduationCap size={25} strokeWidth={1.4} />

              <div>
                <span>ACADEMIC BACKGROUND</span>
                <h3>Qualifications</h3>
              </div>
            </div>

            <div className="academic-list">
              {academic.map((item) => (
                <article
                  className="academic-card"
                  key={item.number}
                >
                  <span className="academic-number">
                    {item.number}
                  </span>

                  <div>
                    <strong>{item.abbreviation}</strong>
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </div>

                  <Award size={21} />
                </article>
              ))}
            </div>

            <div className="academic-note">
              <BookOpen size={18} />
              <p>
                A foundation in Ayurvedic medicine and
                specialized academic training in Yoga.
              </p>
            </div>
          </div>

          {/* SPECIALIZED CREDENTIALS */}

          <div className="credentials-panel">
            <div className="education-panel-heading">
              <Award size={25} strokeWidth={1.4} />

              <div>
                <span>CONTINUING DEVELOPMENT</span>
                <h3>Specialized Training</h3>
              </div>
            </div>

            <div className="credentials-timeline">
              {credentials.map((group) => (
                <article
                  className="credential-year"
                  key={group.year}
                >
                  <div className="credential-year-marker">
                    {group.year}
                  </div>

                  <div className="credential-year-content">
                    <h4>{group.label}</h4>

                    <ul>
                      {group.items.map((item) => (
                        <li key={item}>
                          <span className="credential-bullet" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}


// --------------------------------------------------
// CONTACT
// --------------------------------------------------

function Contact() {
  return (
    <section className="contact section-padding" id="contact">
      <div className="contact-decoration">
        <Flower2 size={180} strokeWidth={0.5} />
      </div>

      <div className="contact-content">
        <SectionLabel>BEGIN YOUR WELLNESS JOURNEY</SectionLabel>

        <h2>
          Your journey to
          <br />
          <em>wellbeing starts here.</em>
        </h2>

        <p>
          Connect for personalized online Ayurveda, yoga,
          lifestyle and aesthetic care consultations.
        </p>

        <div className="contact-actions">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="button button-light"
          >
            <MessageCircle size={18} />
            WhatsApp Consultation
            <ArrowUpRight size={17} />
          </a>

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
            className="button button-outline-light"
          >
            <Camera size={18} />
            Connect on Instagram
          </a>
        </div>

        <span className="contact-note">
          ONLINE CONSULTATIONS AVAILABLE
        </span>
      </div>
    </section>
  );
}


// --------------------------------------------------
// FOOTER
// --------------------------------------------------

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <a href="#home" className="brand footer-brand-link">
            <span className="brand-name">Dr. Bhavya Jinraj</span>
            <span className="brand-subtitle">
              AYURVEDA · YOGA · WELLNESS
            </span>
          </a>

          <p>
            Personalized wellness guidance rooted in
            traditional wisdom and holistic care.
          </p>
        </div>

        <div className="footer-navigation">
          <span>EXPLORE</span>
          <a href="#about">About</a>
          <a href="#qualifications">Qualifications</a>
          <a href="#experience">Experience</a>
          <a href="#services">Services</a>
          <a href="#certifications">Certifications</a>
        </div>

        <div className="footer-navigation">
          <span>CONNECT</span>
          <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
            WhatsApp
          </a>
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
            Instagram
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Dr. Bhavya Jinraj.</span>
        <span>Made with care for holistic wellbeing.</span>
      </div>
    </footer>
  );
}

// --------------------------------------------------
// FLOATING WHATSAPP BUTTON
// --------------------------------------------------

function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noreferrer"
      className="floating-whatsapp"
      aria-label="Contact on WhatsApp"
    >
      <MessageCircle size={23} />
    </a>
  );
}

// --------------------------------------------------
// MAIN APP
// --------------------------------------------------


function App() {
  const { scrollYProgress } = useScroll();

  const progress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <>
      <motion.div
        className="scroll-progress"
        style={{ scaleX: progress }}
      />

      <Navbar />

      <main>
        <Hero />
        <HomeFeatureStrip />
        <About />
        <EducationAndCredentials />
        <Experience />
        <Services />
        <Contact />
      </main>

      <Footer />

    </>
  );
}

export default App;
