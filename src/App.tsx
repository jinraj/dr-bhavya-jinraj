
import { useEffect, useState } from "react";
import {
  MotionConfig,
  motion,
  useScroll,
  useSpring,
} from "framer-motion";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  Camera,
  CalendarDays,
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
// --------------------------------------------------

const WHATSAPP_URL = "https://wa.me/918861323194?text=Hello%20Dr.%20Bhavya,%20I%20would%20like%20to%20schedule%20a%20consultation.";
const INSTAGRAM_URL = "https://www.instagram.com/bhavya__mg";

const doctorImage = `${import.meta.env.BASE_URL}images/doctor-bhavya.webp`;
const logoImage = `${import.meta.env.BASE_URL}logo.svg`;
const decorationImage = `${import.meta.env.BASE_URL}decoration.svg`;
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
    role: "Ayurveda & Yoga Consultant",
    organization: "Independent Practice",
    location: "Bengaluru, India",
    description:
      "Providing Ayurvedic and Yoga consultations and personalized lifestyle and wellness guidance. Consultations are currently available online.",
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
    role: "Ayurveda & Yoga Consultant",
    organization: "Shatayu Ayurveda Center",
    location: "Kempapura, Bengaluru",
    description:
      "Provided Ayurvedic and Yoga consultations and patient care.",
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
    href: "#contact",
    tagline: "Traditional wisdom. Personalized care.",
    description:
      "Personalized Ayurveda consultations rooted in traditional principles and individual health requirements. Online appointments are currently available across India.",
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
    href: "#contact",
    tagline: "Find your natural balance.",
    description:
      "Yoga Therapy and yoga-based lifestyle guidance through therapeutic yoga practices, breathing techniques, and relaxation methods.",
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
    href: "#contact",
    tagline: "Care that starts with understanding.",
    description:
      "Ayurvedic skin and hair care consultations with personalized guidance for skin, scalp, and hair concerns.",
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
    href: "#contact",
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

const testimonials = [
  {
    name: "Bhagya Lakshmi",
    comment: "I was struggling with multiple health issues, including acidity, GERD, gastric problems, and migraines. Dr. Bhavya recommended a 2-week Panchakarma Ayurveda treatment, which I diligently followed along with the prescribed diet. To my delight, I’ve overcome all these ailments in just one treatment! I now sleep peacefully without acid reflux and have adopted a mindful approach to eating. Dr. Bhavya’s meticulous care and guidance made all the difference. Highly grateful for the transformation!\n\nI lost 4 kgs of of my weight it's added benefit",
  },
  {
    name: "Priyanka I",
    comment: "I recently had both a HydraFacial and a chemical peel, and I’m really happy with the results.\n\nThe HydraFacial was gentle and relaxing – my skin was thoroughly cleansed, exfoliated, and deeply hydrated. I loved how smooth and glowing my face looked immediately afterward, with no redness or downtime. It felt like a mini spa session!\n\nI tried a mild chemical peel to target some dullness and acne marks. My skin looked much brighter and more even.\n\nBoth treatments were done by a Doctor Bhavya who explained each step, which made me feel very comfortable.\n\nI’d definitely recommend this combo for anyone looking to refresh their skin and get a healthy glow.",
  },
  {
    name: "Shiva Suri",
    comment: "I had visible enlarged pores and decided to take a few sessions of cosmetology treatment at Ayur Aesthetics Clinic. The results have been truly impressive — my skin feels smoother, tighter, and much more refined. The improvement is clearly visible, and I couldn’t be happier with how my skin looks now. The doctor at Ayur Aesthetics Clinic is extremely knowledgeable, skilled, and caring, making the entire experience comfortable and effective. I’m really thankful to Ayur Aesthetics Clinic for giving me such wonderful results!",
  },
  {
    name: "Vinay",
    comment: "My Wife had recently visited this Clinic for Sever Hair Loss treatment. She had undergone Hair Mesotherapy as per Dr. Bhavya's suggestion. She could see a drastic changes in Hair Fall reduction and Hair Follicles are Strengthened. She is very happy with the Result. Doctor is very approachable and We recommend the Doctor and the Treatment for Hair Fall related issues.",
  },
  {
    name: "Noufal PP",
    comment: "Myself Dr noufal I was referred by my friend about the clinic and doctor so I recently visited ayur aesthetics clinic met Dr Bhavya mam so I wanted to detox my body so I took up a panchakarma session for 15 days along with the pathya the doctor explained in detail .. after the treatment I feel soo fresh light and rejuvenated.. I have become more active physically & mentally...thankyou Dr bhavya..",
  },
  {
    name: "Manasa Vinay",
    comment: "I recently visited Ayur Aesthetics Clinic at Malleswaram. I had difficulty in Sleeping and had migraine issues, I was also suffering from Dandruff, Itchiness and Hair loss. Dr Bhavya listened to all my issues patiently and suggested Shirodhara and Hair Follicle Strengthening Treatment. I have undergone 7 Sessions of Shirodhara, I have experienced deep relaxation and could see major positive changes. I am looking forward for the upcoming Hair Follicle Strengthening Treatment.\n\nI highly recommend Dr. Bhavya for any Wellness Treatments.",
  },
  {
    name: "Radha Arun",
    comment: "She is very wonderful doctor.my mother is having the long insomnia and hand shoulder pain.we showed many doctors but my mother problem was not cured..I searched in google.i got the massage centre address in malleswaram..dr bhavya is very down to earth doctor..I showed my mother to her..she explained the problem in understanding way.she is very friendly to the patients.she suggest the shirodhara treatment to my mother and head shoulder massage to my mother..my mother taken the 7 days treatment in this ayur asthetic clinic..now my mother become cured..she got sleep atleast 6 hours per a night and head shoulder is also become cured..now she is alright..\n\nThank you bhavya mam..I never seen like a doctor you..you are wonderful soul in the world..\n\nOnce again thank you so much mam..",
  },
  {
    name: "Nanda Kuri",
    comment: "My mother had knee joint pain with sounds in joints while walking since 5 yrs so for this issue we consulted Dr Bhavya.. she did counselling soo.. calmly and listened all the complaints very patiently ,she has explained the treatment procedure and gave medications for a month and also explained about the diet and yoga therapy that should be followed for maintaining healthy life..\n\nSo finally my mom has got relief in her knee joint pain\n\nThank you Dr Bhavya..",
  },
  {
    name: "Santhu Santhosh",
    comment: "I have a dull skin tone and had a dry texture so I went for a advanced hydrafacial .. my skin feels so light moisturised and fresh and can see instant results , thank you mam and I recommend this treatment",
  },
  {
    name: "shobha k",
    comment: "I recently got my health check up done .. my tsh levels were high , had swelling in throat too much tiredness and went to a known doctor of mine Dr Bhavya .. she did a detailed consultation and explained pathya (diet), made lifestyle corrections and taught praanayama and gave medications for a month .. my tsh came from 8.5 to 5.6 and made a changes in medications and told me to continue medications and now its 3.5..\n\nAm happy now and ill be continuing the diet praanayama and lifestyle",
  },
  {
    name: "Kruthi Patil",
    comment: "I underwent 7 sessions of Shirodhara at Ayur Consultation and Examination, and the experience was truly transformative. It significantly helped alleviate my stress and migraine issues. The staff was incredibly professional, the ambiance was calming, and each session left me feeling deeply relaxed and refreshed. I highly recommend their services to anyone looking for natural and effective wellness treatments.\n\nThanks to Dr Bhavya",
  },
  {
    name: "R Sai Tharun Kumar",
    comment: "After a consultation I went for a detailed scalp analysis and I had been advised to take a 6 sessions of meso hair therapy so my hair fall stopped and started growing thick ..am happy about the results thanks doc and ayur aesthetics clinic 👍",
  },
  {
    name: "Murali 94",
    comment: "Amazing place for ayurvedic consultation and treatment ..I took abyanga (body massage) ,steam and shirodhara ..felt so rejuvenated fresh and light .. such a good feel ..thanks Dr Bhavya and Ayur aesthetics clinic",
  },
  {
    name: "Karthik Kubendran",
    comment: "Hello I was trying this place for the 1st time and after going there I felt like saying this. Thanks to Dr. Bhavya for giving me a Good suggestion even before treating me and that suggestion built me Confidence and to go ahead with the treatment. This place gave me the best treatment for my issue and I am very greatful to say that I got the best treatment.\n\nMost recommended place for Ayurvedic treatment. Thanks Dr. BHAVYA 😊",
  },
  {
    name: "Pranami S",
    comment: "I took a session of hydrafacial and It was amazing and i could see instant results and loved the experience will visit again definitely, the doctor in the clinic is wonderful..\n\nA hundred percent would recommend ayur aesthetics clinic 🤗🤗",
  },
  {
    name: "Syed Nabeel",
    comment: "I have taken 6 sessions of chemical peels honestly telling got excellent results in ayur aesthetics clinc.Dr has a very good work experience here.",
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
    ["Services", "#services"],
    ["About", "#about"],
    ["Education", "#qualifications"],
    ["Experience", "#experience"],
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
        <img
          src={logoImage}
          className="brand-logo"
          alt="Dr. Bhavya Jinraj logo"
        />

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
          Ayurveda
          <br />
          <span>
            <em>&</em> Yoga Therapy
          </span>
        </motion.h1>

        <motion.p
          className="hero-home-description"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          Ayurveda and Yoga Therapy consultations, with personalized
          skin and hair care guidance. Based in Bengaluru (Bangalore), available
          to clients across India and internationally.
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


function getReviewExcerpt(comment: string) {
  const plainText = comment.replace(/\s+/g, " ").trim();
  const limit = 200;
  const breakAt = plainText.lastIndexOf(" ", limit);

  return plainText.length > limit
    ? `${plainText.slice(0, breakAt > 0 ? breakAt : limit)}…`
    : plainText;
}

function PatientReviewStrip() {
  const [page, setPage] = useState(0);
  const [expandedReview, setExpandedReview] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(() =>
    window.matchMedia("(max-width: 560px)").matches,
  );
  const reviewsPerPage = isMobile ? 1 : 3;
  const pageCount = Math.ceil(testimonials.length / reviewsPerPage);
  const visibleTestimonials = testimonials.slice(
    page * reviewsPerPage,
    (page + 1) * reviewsPerPage,
  );

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 560px)");
    const updateViewport = () => setIsMobile(mobileQuery.matches);
    mobileQuery.addEventListener("change", updateViewport);
    return () => mobileQuery.removeEventListener("change", updateViewport);
  }, []);

  useEffect(() => {
    setPage(0);
    setExpandedReview(null);
  }, [isMobile]);

  const changePage = (nextPage: number) => {
    setPage(Math.max(0, Math.min(pageCount - 1, nextPage)));
    setExpandedReview(null);
  };

  return (
    <section className="patient-review-strip" id="testimonials" aria-label="Patient reviews">
      <div className="patient-review-inner">
        <button
          className="patient-review-arrow"
          type="button"
          onClick={() => changePage(page - 1)}
          disabled={page === 0}
          aria-label="Show previous patient reviews"
        >
          <ArrowLeft size={18} />
        </button>

        <div className={`patient-review-grid ${visibleTestimonials.length === 1 ? "is-single-review" : ""}`}>
          {visibleTestimonials.map((testimonial, index) => {
            const isExpanded = expandedReview === testimonial.name;
            const hasMore = testimonial.comment.replace(/\s+/g, " ").trim().length > 150;
            const reviewId = `patient-review-${page * reviewsPerPage + index}`;

            return (
              <article className="patient-review" key={testimonial.name}>
                <blockquote id={reviewId}>
                  {isExpanded ? testimonial.comment : getReviewExcerpt(testimonial.comment)}
                  {hasMore && (
                    <button
                      className="patient-review-more"
                      type="button"
                      aria-expanded={isExpanded}
                      aria-controls={reviewId}
                      onClick={() => setExpandedReview(isExpanded ? null : testimonial.name)}
                    >
                      {isExpanded ? "less" : "more"}
                    </button>
                  )}
                </blockquote>
                <div className="patient-review-attribution">
                  <div className="patient-review-credit">
                    <span className="patient-review-name">{testimonial.name}</span>
                    <span className="patient-review-stars" role="img" aria-label="Rated 5 out of 5 stars">
                      {"★".repeat(5)}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <button
          className="patient-review-arrow"
          type="button"
          onClick={() => changePage(page + 1)}
          disabled={page === pageCount - 1}
          aria-label="Show next patient reviews"
        >
          <ArrowRight size={18} />
        </button>
      </div>
      <span className="sr-only" aria-live="polite">
        Review page {page + 1} of {pageCount}
      </span>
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

          <p>
            Dr. Bhavya Jinraj is an Ayurveda and Yoga practitioner
            dedicated to promoting holistic wellbeing through
            traditional Ayurvedic knowledge and personalized
            wellness practices.
          </p>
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
          <p>
            Outside her practice, Bhavya enjoys working out, exploring
            healthy recipes, spending time with her family, and decorating
            her home in a simple, thoughtful style.
          </p>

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

        <div className="services-heading">
          <span className="section-label">
            CONSULTATION SERVICES
          </span>

          <h2>Personalized holistic wellness consultations</h2>
        </div>

        <div className="services-grid">
          {services.map((service, index) => {
            const shapeClass = `organic-shape-${index + 1}`;

            return (
              <article
                className="service-card"
                key={service.number}
              >

                <div className="service-image-wrap">
                  <div
                    className={`service-image-backdrop ${shapeClass}`}
                  />

                  <div
                    className={`service-image-frame ${shapeClass}`}
                  >
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      loading="lazy"
                    />
                  </div>

                  <div className="service-floating-icon">
                    <ServiceIcon name={service.icon} />
                  </div>

                </div>

                <div className="service-content">

                  <span className="service-number">
                    {service.number}
                  </span>

                  <h3>{service.title}</h3>

                  <h4>{service.tagline}</h4>

                  <p className="service-description">
                    {service.description}
                  </p>

                  <div className="service-focus">
                    <h5>AREAS OF FOCUS</h5>

                    <ul>
                      {service.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={service.href}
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
          <h2>A foundation for lifelong learning.</h2>
        </div>


        <div className="education-layout">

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
        <img src={decorationImage} alt="" aria-hidden="true" />
      </div>

      <div className="contact-content">
        <SectionLabel>BEGIN YOUR WELLNESS JOURNEY</SectionLabel>

        <h2>
          Your journey to
          <br />
          <em>wellbeing starts here.</em>
        </h2>

        <p>
          Ayurveda, Yoga Therapy, and skin and hair care consultations
          with Dr. Bhavya Jinraj, based in Bengaluru and available to clients
          across India and internationally.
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
            Ayurveda and Yoga Therapy consultations, with
            personalized skin and hair care guidance.
          </p>
        </div>

        <div className="footer-navigation">
          <span>EXPLORE</span>
          <a href="#about">About</a>
          <a href="#qualifications">Qualifications</a>
          <a href="#experience">Experience</a>
          <a href="#services">Services</a>
          <a href="#testimonials">Patient experiences</a>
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
        <PatientReviewStrip />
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
