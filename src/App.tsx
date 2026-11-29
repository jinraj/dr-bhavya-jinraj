
import { useState } from "react";
import {
  MotionConfig,
  motion,
  useScroll,
  useSpring,
} from "framer-motion";

import {
  ArrowUpRight,
  Menu,
  X,
  Camera,
  CalendarDays,
  Scale,
  MessageCircle,
  Leaf,
  Heart,
  Flower2,
  Sprout,
  Sparkles,
  GraduationCap,
  Award,
  BookOpen,
} from "lucide-react";

import "./index.css";

// --------------------------------------------------
// CONFIGURATION
// Replace these with the actual contact details later.
// --------------------------------------------------

const WHATSAPP_URL = "https://wa.me/918861323194?text=Hello%20Dr.%20Bhavya,%20I%20would%20like%20to%20schedule%20a%20consultation.";
// Add the practice's Instagram profile URL here when it is available.
const INSTAGRAM_URL = "https://www.instagram.com/bhavya__mg";

const doctorImage = `${import.meta.env.BASE_URL}images/doctor-bhavya.png`;
const serviceImages = {
  panchakarma: `${import.meta.env.BASE_URL}images/service-panchakarma-v2.webp`,
  yogaTherapy: `${import.meta.env.BASE_URL}images/service-yoga-therapy-v2.webp`,
  skinHair: `${import.meta.env.BASE_URL}images/service-skin-hair-v2.webp`,
  lifestyle: `${import.meta.env.BASE_URL}images/service-lifestyle.webp`,
};

// --------------------------------------------------
// ANIMATION VARIANTS
// --------------------------------------------------

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" as const },
  },
};

// --------------------------------------------------
// DATA
// --------------------------------------------------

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
    title: "Ayurveda",
    tagline: "Traditional wisdom. Personalized care.",
    description:
      "Personalized Ayurvedic consultations rooted in traditional principles and individual health requirements.",
    image: serviceImages.panchakarma,
    imageAlt: "Patient receiving a traditional Shirodhara treatment with warm oil",
    icon: "sprout",
    points: [
      "Prakriti and Dosha assessment",
      "Digestive health (Agni)",
      "Dietary guidance (Ahara & Vihara)",
      "Daily and seasonal routines (Dinacharya & Ritucharya)",
    ],
  },
  {
    number: "02",
    title: "Yoga Therapy",
    tagline: "Find your natural balance.",
    description:
      "Yoga therapy integrates therapeutic yoga practices, breathing techniques and relaxation methods to support physical and mental well-being.",
    image: serviceImages.yogaTherapy,
    imageAlt: "Young doctor guiding a small group through a gentle yoga stretch",
    icon: "flower-2",
    points: [
      "Therapeutic Focus - Neurological, cardiovascular, respiratory, gastrointestinal, musculoskeletal and metabolic health",
      "Holistic Yogic Approach - Annamaya, Pranamaya, Manomaya, Vijnanamaya and Anandamaya Koshas",
    ],
  },
  {
    number: "03",
    title: "Skin & Hair Care",
    tagline: "Care that starts with understanding.",
    description:
      "Personalized consultations addressing skin and hair concerns through holistic wellness and aesthetic care approaches.",
    image: serviceImages.skinHair,
    imageAlt: "Skin-care practitioner applying a clay facial mask with a brush",
    icon: "leaf",
    points: [
      "Individual skin and hair analysis",
      "Common skin concerns",
      "Hair fall and scalp health",
      "Personalised care routines",
    ],
  },
  {
    number: "04",
    title: "Lifestyle Management",
    tagline: "Small changes. Lasting balance.",
    description:
      "Practical lifestyle guidance designed to encourage healthier everyday habits and long-term wellbeing.",
    image: serviceImages.lifestyle,
    imageAlt: "Woman jogging beside a lake in a leafy park",
    icon: "heart",
    points: [
      "Daily routines and healthy habits",
      "Nutrition and mindful eating",
      "Sleep patterns and stress management",
      "Physical activity and movement",
      "Work-life balance",
    ],
  },
] as const;

const serviceIcons = {
  sprout: Sprout,
  "flower-2": Flower2,
  leaf: Leaf,
  heart: Heart,
};

type ServiceIconName = keyof typeof serviceIcons;

function ServiceIcon({ name }: { name: ServiceIconName }) {
  const Icon = serviceIcons[name];
  return <Icon size={27} strokeWidth={1.3} />;
}

// --------------------------------------------------
// REUSABLE COMPONENTS
// --------------------------------------------------

function SectionLabel({ children }: { children: string }) {
  return (
    <div className="section-label">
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
          className="hero-home-cta btn-primary"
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
// ABOUT
// --------------------------------------------------

function About() {
  return (
    <section className="about section-padding" id="about">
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
            Rooted in Ayurveda.
            <br />
            <em>Guided by you.</em>
          </h2>

          <p className="about-lead">
            Care begins with understanding your unique nature.
          </p>
        </motion.div>

        <motion.div
          className="about-details"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >

          <p> Dr. Bhavya Jinraj is an Ayurveda and Yoga practitioner
            dedicated to promoting holistic wellbeing through
            traditional Ayurvedic knowledge and personalized
            wellness practices.</p>
          <p>
            Her interest in Ayurveda grew from a curiosity about
            the connection between daily habits, the mind, and physical
            wellbeing. As she studied Ayurvedic medicine and Yoga, she
            was drawn to an approach that considers each person as a whole.
          </p>

          <p>
            Today, she brings that perspective into her consultations,
            taking time to understand each person’s concerns and offering
            thoughtful, practical guidance for everyday life. Her aim is
            for every patient to feel heard, supported, and clear about
            their next steps.
          </p>
          <p>Outside her practice, Bhavya enjoys working out, exploring healthy recipes, 
            spending time with her family, and decorating her home in a simple, thoughtful style.</p>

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
    <section id="services" className="services-section">
      <div className="services-container">

        {/* Organic image shape definitions */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="0"
          height="0"
          aria-hidden="true"
          style={{ position: "absolute" }}
        >
          <defs>
            <clipPath id="organic-shape-1" clipPathUnits="objectBoundingBox">
              <path d="M0.02,0.20 C0.03,0.08 0.15,0.01 0.30,0.02 C0.48,0.03 0.62,0.00 0.78,0.04 C0.94,0.08 1.00,0.20 0.99,0.38 C0.98,0.58 1.00,0.77 0.91,0.89 C0.82,1.00 0.65,0.98 0.48,0.98 C0.29,0.98 0.12,1.00 0.05,0.87 C-0.01,0.75 0.01,0.57 0.02,0.40 C0.02,0.32 0.01,0.26 0.02,0.20 Z" />
            </clipPath>

            <clipPath id="organic-shape-2" clipPathUnits="objectBoundingBox">
              <path d="M0.10,0.08 C0.22,-0.01 0.39,0.02 0.55,0.03 C0.74,0.04 0.91,0.03 0.97,0.18 C1.02,0.32 0.97,0.52 0.98,0.70 C0.99,0.87 0.88,0.98 0.72,0.99 C0.54,1.00 0.36,0.97 0.20,0.98 C0.07,0.99 0.01,0.86 0.02,0.69 C0.02,0.50 0.00,0.32 0.04,0.20 C0.05,0.15 0.07,0.11 0.10,0.08 Z" />
            </clipPath>

            <clipPath id="organic-shape-3" clipPathUnits="objectBoundingBox">
              <path d="M0.03,0.25 C0.06,0.09 0.19,0.03 0.36,0.03 C0.54,0.02 0.69,0.05 0.83,0.03 C0.96,0.02 1.00,0.16 0.99,0.34 C0.98,0.51 0.99,0.70 0.95,0.84 C0.90,1.00 0.73,0.98 0.56,0.97 C0.38,0.96 0.20,1.00 0.09,0.91 C-0.01,0.82 0.00,0.63 0.01,0.46 C0.01,0.37 0.01,0.31 0.03,0.25 Z" />
            </clipPath>

            <clipPath id="organic-shape-4" clipPathUnits="objectBoundingBox">
              <path d="M0.04,0.16 C0.12,0.02 0.28,0.03 0.45,0.02 C0.62,0.01 0.79,0.00 0.91,0.10 C1.02,0.19 0.99,0.37 0.99,0.55 C0.99,0.73 1.02,0.87 0.90,0.94 C0.78,1.02 0.61,0.98 0.44,0.98 C0.27,0.98 0.12,1.00 0.05,0.87 C-0.02,0.74 0.02,0.57 0.02,0.40 C0.02,0.30 0.00,0.23 0.04,0.16 Z" />
            </clipPath>
          </defs>
        </svg>

        {/* Section heading */}
        <div className="services-heading">
          <span className="section-label">
            CONSULTATION SERVICES
          </span>

          <h2>Thoughtful care for mind and body</h2>
        </div>

        {/* Service cards */}
        <div className="services-grid">
          {services.map((service, index) => {
            const shapeClass = `organic-shape-${index + 1}`;

            return (
              <article
                className="service-card"
                key={service.number}
              >

                {/* Organic image composition */}
                <div className="service-image-wrap">

                  {/* Decorative background shape */}
                  <div
                    className={`service-image-backdrop ${shapeClass}`}
                  />

                  {/* Photograph clipped to organic shape */}
                  <div
                    className={`service-image-frame ${shapeClass}`}
                  >
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      loading="lazy"
                    />
                  </div>

                  {/* Floating circular icon */}
                  <div className="service-floating-icon">
                    <ServiceIcon name={service.icon} />
                  </div>

                </div>

                {/* Service information */}
                <div className="service-content">

                  <span className="service-number">
                    {service.number}
                  </span>

                  <h3>{service.title}</h3>

                  <h4>{service.tagline}</h4>

                  <p className="service-description">
                    {service.description}
                  </p>

                  {/* Areas of focus */}
                  <div className="service-focus">
                    <h5>AREAS OF FOCUS</h5>

                    <ul>
                      {service.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Consultation link */}
                  <a
                    href="#contact"
                    className="service-link"
                  >
                    Explore consultation
                    <span aria-hidden="true">↗</span>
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
      abbreviation: "MD",
      title: "Master's Degree in Yoga",
      description: "S-Vyasa University, Bengaluru · 2020",
      number: "01",
    },
    {
      abbreviation: "BAMS",
      title: "Bachelor of Ayurvedic Medicine and Surgery",
      description: "Indian Institute of Ayurvedic Medicine and Research, Bengaluru · 2017",
      number: "02",
    },
  ];

  const credentials = [
    {
      year: "2025",
      label: "Advanced Therapeutic Certifications",
      items: [
        "PG Diploma in Cupping Therapy – Difa Ayurveda, Uttar Pradesh",
        "PG Diploma in Ksharasutra – Difa Ayurveda, Uttar Pradesh",
      ],
    },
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

          {INSTAGRAM_URL && (
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="button button-outline-light"
            >
              <Camera size={18} />
              Connect on Instagram
            </a>
          )}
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
          <a href="#qualifications">Certifications</a>
        </div>

        <div className="footer-navigation">
          <span>CONNECT</span>
          <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
            WhatsApp
          </a>
          {INSTAGRAM_URL && (
            <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
              Instagram
            </a>
          )}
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
    <MotionConfig reducedMotion="user">
      <motion.div
        className="scroll-progress"
        style={{ scaleX: progress }}
      />

      <Navbar />

      <main>
        <Hero />
        <HomeFeatureStrip />
        <Services />
        <About />
        <EducationAndCredentials />
        <Experience />
        <Contact />
      </main>

      <Footer />

    </MotionConfig>
  );
}

export default App;
