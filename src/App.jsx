import React, { useState, useEffect } from "react";

/* =============================================================================
   PATHWAY MEDICAL MENTORSHIP — Single-page mentorship & tutoring website
   -----------------------------------------------------------------------------
   QUICK-EDIT GUIDE (search for these tags to update content):

   [EDIT: WEBSITE NAME]   -> brand / site name
   [EDIT: MENTOR NAME]    -> mentor's display name
   [EDIT: CONTACT EMAIL]  -> contact email address
   [EDIT: SESSION IMAGE]  -> booking session image (replace the SVG block)
   [EDIT: TESTIMONIALS]   -> testimonial quotes & authors
   [EDIT: PRICING]        -> pricing / package details
   [EDIT: CREDENTIALS]    -> resume-based credentials

   NOTE: Payment is via e-transfer or PayPal following the session.
   ========================================================================== */

// ---------------------------------------------------------------------------
// EASILY EDITABLE CONFIG
// ---------------------------------------------------------------------------
const SITE = {
  name: "Pathway Medical Mentorship",          // [EDIT: WEBSITE NAME]
  subtitle:
    "Personalized guidance for medical students and residency applicants pursuing Canada, U.S., and UAE pathways.",
  mentorName: "Dr. Qasim",                      // [EDIT: MENTOR NAME]
  email: "hqismailmd@gmail.com",                // [EDIT: CONTACT EMAIL]
};

// [EDIT: TESTIMONIALS] — Replace quotes and names here.
const TESTIMONIALS = [
  {
    quote:
      "The mentorship helped me understand the application process clearly and stay organized.",
    author: "Hasan Saleh",
  },
  {
    quote:
      "The interview preparation gave me confidence, structure, and practical feedback.",
    author: "Maria Jimenez",
  },
  {
    quote:
      "The CV and personal statement support made my application feel much stronger.",
    author: "Kate Lapinski",
  },
];

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Mentorship Program", href: "#program" },
  { label: "How It Works", href: "#how" },
  { label: "Credentials", href: "#credentials" },
  { label: "Booking & Payment", href: "#booking" },
  { label: "Contact", href: "#contact" },
];

// ---------------------------------------------------------------------------
// SMALL UI HELPERS
// ---------------------------------------------------------------------------

// Calm, mentor-led palette — warm beige / ivory / taupe / charcoal / muted brown.
// Tailwind core utility classes only (no custom config required).

function SectionHeading({ eyebrow, title, intro, center = true }) {
  return (
    <div className={center ? "max-w-2xl mx-auto text-center" : "max-w-2xl"}>
      {eyebrow && (
        <p className="text-xs tracking-[0.25em] uppercase text-amber-800/70 font-medium mb-4">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl md:text-4xl font-serif text-stone-800 leading-tight">
        {title}
      </h2>
      {intro && (
        <p className="mt-5 text-stone-600 leading-relaxed text-[15px]">{intro}</p>
      )}
    </div>
  );
}

function PrimaryButton({ children, href, onClick, className = "" }) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`inline-flex items-center justify-center rounded-full bg-stone-800 px-7 py-3 text-sm font-medium text-amber-50 shadow-sm transition-all duration-300 hover:bg-stone-700 hover:shadow-md hover:-translate-y-0.5 ${className}`}
    >
      {children}
    </a>
  );
}

function GhostButton({ children, href, onClick, className = "" }) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`inline-flex items-center justify-center rounded-full border border-stone-300 bg-transparent px-7 py-3 text-sm font-medium text-stone-700 transition-all duration-300 hover:border-stone-400 hover:bg-white/60 hover:-translate-y-0.5 ${className}`}
    >
      {children}
    </a>
  );
}

// Reveal-on-scroll wrapper using IntersectionObserver (tasteful, subtle).
function Reveal({ children, delay = 0, className = "" }) {
  const ref = React.useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      } ${className}`}
    >
      {children}
    </div>
  );
}

// Minimal inline icons (thin-stroke, calm — no loud hospital graphics).
const Icon = ({ path, className = "w-6 h-6" }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.4"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {path}
  </svg>
);

const icons = {
  strategy: <><path d="M3 3v18h18" /><path d="m7 14 4-4 3 3 5-6" /></>,
  maple: <><path d="M12 2 9.5 8 4 7l3 4-4 3 6 .5L12 22l3-7.5 6-.5-4-3 3-4-5.5 1z" /></>,
  doc: <><path d="M7 3h7l4 4v14H7z" /><path d="M14 3v4h4" /><path d="M10 13h5M10 17h5" /></>,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 3 2.5 15 0 18M12 3c-2.5 3-2.5 15 0 18" /></>,
  stethoscope: <><path d="M5 3v6a4 4 0 0 0 8 0V3" /><path d="M9 17a5 5 0 0 0 10 0v-2" /><circle cx="19" cy="13" r="2" /></>,
  pen: <><path d="m14 4 6 6L8 22H2v-6z" /><path d="m12 6 6 6" /></>,
  star: <><path d="M12 3l2.7 5.5 6 .9-4.3 4.2 1 6-5.4-2.8L6.6 19.6l1-6L3.3 9.4l6-.9z" /></>,
  chat: <><path d="M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-6.4A8 8 0 1 1 21 12z" /></>,
  list: <><path d="M8 6h13M8 12h13M8 18h13" /><path d="M3 6h.01M3 12h.01M3 18h.01" /></>,
  calendar: <><rect x="3" y="4" width="18" height="17" rx="2" /><path d="M3 9h18M8 2v4M16 2v4" /></>,
  handshake: <><path d="m11 17 2 2 5-5" /><path d="M3 11l4-4 5 5 2-2 4 4" /><path d="M21 13v3a2 2 0 0 1-2 2h-2" /></>,
  compass: <><circle cx="12" cy="12" r="9" /><path d="m15 9-2 6-4 0 2-6z" /></>,
  bank: <><path d="M3 9l9-5 9 5" /><path d="M5 9v8M9 9v8M15 9v8M19 9v8" /><path d="M3 21h18" /></>,
};

// ---------------------------------------------------------------------------
// HEADER / NAVIGATION
// ---------------------------------------------------------------------------
function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#f6f1e7]/90 backdrop-blur-md border-b border-stone-200/70 shadow-sm"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-5 md:px-8 h-16 md:h-20 grid grid-cols-[auto_1fr_auto] items-center gap-4">
        {/* Left: [EDIT: WEBSITE NAME] — text logo */}
        <a href="#home" className="flex items-center gap-2 group justify-self-start">
          <span className="text-lg md:text-xl font-serif tracking-tight text-stone-800">
            {SITE.name}
          </span>
        </a>

        {/* Center: desktop nav links */}
        <div className="hidden lg:flex items-center justify-center gap-7">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[13px] text-stone-600 hover:text-stone-900 transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>

        {/* Spacer placeholder for mobile (keeps grid balanced) */}
        <div className="lg:hidden" />

        {/* Right: CTA on desktop, hamburger on mobile */}
        <div className="justify-self-end flex items-center">
          <div className="hidden lg:block">
            <PrimaryButton href="#contact" className="!px-5 !py-2.5">
              Book a Consultation
            </PrimaryButton>
          </div>
          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden p-2 text-stone-700"
          >
            <Icon
              path={
                open ? (
                  <path d="M6 6l12 12M18 6 6 18" />
                ) : (
                  <path d="M3 6h18M3 12h18M3 18h18" />
                )
              }
            />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-[#f6f1e7] border-t border-stone-200 px-5 py-4 space-y-1">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={close}
              className="block py-2.5 text-sm text-stone-700 border-b border-stone-200/60 last:border-0"
            >
              {l.label}
            </a>
          ))}
          <PrimaryButton href="#contact" onClick={close} className="w-full mt-3">
            Book a Consultation
          </PrimaryButton>
        </div>
      )}
    </header>
  );
}

// ---------------------------------------------------------------------------
// HERO
// ---------------------------------------------------------------------------
function Hero() {
  return (
    <section
      id="home"
      className="relative pt-28 md:pt-36 pb-20 md:pb-28 overflow-hidden"
    >
      {/* soft atmospheric background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#f3ece0] via-[#f6f1e7] to-[#efe7d8]" />
      <div className="absolute -z-10 top-10 right-[-10%] w-[40rem] h-[40rem] rounded-full bg-amber-100/40 blur-3xl" />
      <div className="absolute -z-10 bottom-[-10%] left-[-10%] w-[34rem] h-[34rem] rounded-full bg-stone-200/40 blur-3xl" />

      <div className="max-w-3xl mx-auto px-5 md:px-8 text-center">
        <div>
          <Reveal>
            <p className="text-xs tracking-[0.25em] uppercase text-amber-800/70 font-medium mb-5">
              Mentor-led · One-on-one · Personalized
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="text-4xl md:text-5xl lg:text-[3.4rem] font-serif leading-[1.1] text-stone-800">
              Personalized Mentorship for Medical Residency and Exam Success
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-6 text-stone-600 leading-relaxed text-[16px] max-w-xl mx-auto">
              Guidance for CaRMS, ERAS, EMREE/UAE residency pathways, clinical
              rotations, application strategy, interviews, CVs, personal
              statements, and pre-residency preparation.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <div className="mt-8 flex flex-wrap gap-3 justify-center">
              <PrimaryButton href="#contact">Book a Consultation</PrimaryButton>
              <GhostButton href="#services">Explore Services</GhostButton>
            </div>
          </Reveal>
          <Reveal delay={320}>
            <p className="mt-10 text-sm text-stone-500 italic max-w-md mx-auto">
              Structured one-on-one guidance designed to help applicants move
              forward with clarity, confidence, and strategy.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// WELCOME / INTRODUCTION
// ---------------------------------------------------------------------------
function Welcome() {
  const points = [
    "Personalized support tailored to your goals",
    "Clear step-by-step guidance through each stage",
    "Practical, realistic application strategy",
    "Accountability through weekly touch-base meetings",
    "Support across Canada, the U.S., and UAE pathways",
  ];
  return (
    <section className="py-20 md:py-28 bg-[#f6f1e7]">
      <div className="max-w-5xl mx-auto px-5 md:px-8 grid md:grid-cols-2 gap-12 md:gap-16 items-center">
        <Reveal>
          <div>
            <p className="text-xs tracking-[0.25em] uppercase text-amber-800/70 font-medium mb-4">
              Welcome
            </p>
            <h2 className="text-3xl md:text-4xl font-serif text-stone-800 leading-tight">
              A calmer, clearer path through a demanding process
            </h2>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className="space-y-5">
            <p className="text-stone-600 leading-relaxed">
              Preparing for medical exams, clinical rotations, and residency
              applications can feel overwhelming — especially when every
              document, deadline, interview, and program decision matters. This
              mentorship service was created to provide students and applicants
              with clear guidance, structured support, and a personalized plan
              from preparation to submission.
            </p>
            <ul className="space-y-3 pt-2">
              {points.map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-700/70 shrink-0" />
                  <span className="text-[15px] text-stone-700">{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// ABOUT THE MENTOR
// ---------------------------------------------------------------------------
function About() {
  return (
    <section id="about" className="py-20 md:py-28 bg-[#efe7d8]/60">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="About the Mentor"
            title="Guidance grounded in real medical experience"
            intro="The mentorship approach combines medical education experience, structured planning, and practical application support to help students and residency applicants stay organized, confident, and prepared throughout the process."
          />
        </Reveal>

        <div className="mt-14 max-w-2xl mx-auto">
          <Reveal>
            <div className="bg-white rounded-3xl border border-stone-100 shadow-sm p-7 md:p-9 text-center">
              {/* [EDIT: MENTOR NAME] */}
              <h3 className="text-2xl font-serif text-stone-800">
                {SITE.mentorName}
              </h3>
              <p className="text-sm text-amber-800/80 mt-1">
                Physician Training in Internal Medicine · Medical Mentor
              </p>
              <p className="mt-5 text-[15px] text-stone-600 leading-relaxed">
                Dr. Qasim is a dual Canadian and American citizen who has worked
                within both the Canadian and U.S. healthcare systems, and brings
                firsthand experience with the medical licensing and residency
                application processes in each. Now a physician training in
                internal medicine, Dr. Qasim has moved through medical school,
                licensing examinations, and international clinical rotations.
              </p>
              <p className="mt-4 text-[15px] text-stone-600 leading-relaxed">
                The focus here is simple: helping applicants navigate the same
                path with a clear plan and steady support — without overstatement
                or shortcuts.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// SERVICES OVERVIEW
// ---------------------------------------------------------------------------
function Services() {
  // Quick "areas covered" chips (kept compact, shown above the detailed offerings)
  const areas = [
    { icon: icons.strategy, title: "Residency Application Strategy" },
    { icon: icons.maple, title: "CaRMS Guidance" },
    { icon: icons.doc, title: "ERAS Application Support" },
    { icon: icons.globe, title: "EMREE / UAE Residency Guidance" },
    { icon: icons.stethoscope, title: "Clinical Rotations Placement" },
    { icon: icons.pen, title: "CV Enhancement" },
    { icon: icons.doc, title: "Personal Statement Development" },
    { icon: icons.chat, title: "Interview Preparation" },
    { icon: icons.compass, title: "Program Selection Strategy" },
    { icon: icons.calendar, title: "Weekly Mentorship Meetings" },
  ];

  // Detailed offerings — modeled on the reference site's "What I do" cards.
  // [EDIT: PRICING] — Update titles, descriptions, and prices here.
  const offerings = [
    {
      icon: icons.chat,
      title: "Case-based Practice with Feedback: 1-Hour Private Session",
      mode: "Zoom",
      desc: "In a 1-hour private session on Zoom, tailored to your own individual needs, we will practice 2\u20133 cases followed by sample questions, constructive feedback, practical advice, and tips for exam and interview readiness.",
      price: "$65.00",
      priceNote: "per 1-hour private session",
    },
    {
      icon: icons.list,
      title: "Mock OSCE / Interview: 2-Hour Private Session",
      mode: "Zoom",
      desc: "In a 2-hour private session, tailored to your own needs, we will run through five to six cases or interview scenarios to assess your readiness, followed by very detailed, in-depth feedback identifying strengths, addressing concerns, and offering practical advice and encouragement.",
      price: "$130.00",
      priceNote: "per 2-hour private session",
    },
    {
      icon: icons.doc,
      title: "CV & Personal Statement Review",
      mode: "Zoom or written feedback",
      desc: "A focused review of your CV and/or personal statement, refining structure, wording, achievements, and presentation so your application reads clearly and authentically. Pricing depends on scope; please reach out for a quote.",
      price: null,
    },
    {
      icon: icons.compass,
      title: "Customized Sessions & Packages",
      mode: "Zoom",
      desc: "Is there a specific area you'd like to focus on, such as a challenging interview question, a difficult case, or a particular residency pathway? Customized sessions and multi-session packages can always be arranged to suit your goals.",
      price: null,
    },
    {
      icon: icons.handshake,
      title: "Support",
      mode: null,
      desc: "I am here for you. My promise is to fully share my experience and always offer kind, specific, and constructive feedback, because I sincerely want you to succeed. If there is anything I can do to help you through the process, please let me know.",
      price: null,
    },
    {
      icon: icons.star,
      title: "Confidentiality",
      mode: null,
      desc: "What happens in our sessions, stays in our sessions. Your materials, goals, and conversations are kept private throughout our work together.",
      price: null,
    },
  ];

  return (
    <section id="services" className="py-20 md:py-28 bg-[#f6f1e7]">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="What I Do"
            title="Mentorship Services"
            intro="Case by case, based on your own individual needs, I help you prepare for medical exams, clinical rotations, and residency applications across Canadian, U.S., and UAE pathways, refining your skills and strategy to support your readiness and success."
          />
        </Reveal>

        {/* Areas covered — compact chips */}
        <Reveal delay={80}>
          <div className="mt-12 flex flex-wrap justify-center gap-2.5">
            {areas.map((a) => (
              <span
                key={a.title}
                className="inline-flex items-center gap-2 rounded-full bg-white border border-stone-200 px-4 py-2 text-[13px] text-stone-700 shadow-sm"
              >
                <Icon path={a.icon} className="w-4 h-4 text-amber-900/70" />
                {a.title}
              </span>
            ))}
          </div>
        </Reveal>

        {/* Detailed offerings — alternating image / text cards with transparent pricing */}
        <div className="mt-16 space-y-6">
          {offerings.map((o, i) => (
            <Reveal key={o.title} delay={(i % 2) * 80}>
              <div
                className={`grid md:grid-cols-5 gap-0 bg-white rounded-3xl border border-stone-100 shadow-sm overflow-hidden ${
                  i % 2 === 1 ? "md:[direction:rtl]" : ""
                }`}
              >
                {/* Visual block */}
                <div className="md:col-span-2 [direction:ltr] bg-gradient-to-br from-[#efe7d8] to-[#e6dcc8] flex items-center justify-center p-10 min-h-[200px]">
                  <Icon
                    path={o.icon}
                    className="w-12 h-12 text-amber-900/40"
                  />
                </div>

                {/* Text block */}
                <div className="md:col-span-3 [direction:ltr] p-7 md:p-9">
                  <h3 className="text-lg md:text-xl font-medium text-stone-800 leading-snug">
                    {o.title}
                  </h3>
                  {o.mode && (
                    <p className="mt-2 flex items-center gap-2 text-sm text-stone-500">
                      <Icon
                        path={icons.compass}
                        className="w-4 h-4 text-stone-400"
                      />
                      {o.mode}
                    </p>
                  )}
                  <p className="mt-4 text-[15px] text-stone-600 leading-relaxed">
                    {o.desc}
                  </p>
                  {o.price && (
                    <div className="mt-5 flex flex-wrap items-baseline gap-2">
                      <span className="text-2xl font-serif text-stone-800">
                        {o.price}
                      </span>
                      <span className="text-sm text-stone-500">
                        {o.priceNote}
                      </span>
                    </div>
                  )}
                  <div className="mt-6">
                    <PrimaryButton href="#booking" className="!px-6 !py-2.5">
                      Book a Session
                    </PrimaryButton>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Pricing transparency note */}
        <Reveal>
          <p className="mt-10 text-center text-sm text-stone-500 max-w-2xl mx-auto">
            Sessions are paid following your session via e-transfer or PayPal.
            Group sessions and multi-session packages may also be arranged.
            Please{" "}
            <a
              href="#contact"
              className="text-amber-800 underline underline-offset-2 hover:text-amber-900"
            >
              contact me
            </a>{" "}
            for details.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// FULL MENTORSHIP PROGRAM
// ---------------------------------------------------------------------------
function Program() {
  const items = [
    { title: "Clinical Rotations Placement", desc: "Outpatient, inpatient, or mixed elective placement guidance." },
    { title: "ERAS Application Assistance", desc: "Support with organizing, reviewing, and strengthening application materials." },
    { title: "Curriculum Vitae Enhancement", desc: "Refining structure, wording, achievements, and presentation." },
    { title: "Personal Statement Development", desc: "Helping applicants craft a clear, authentic, and compelling story." },
    { title: "Research Opportunities & Networking", desc: "Guidance on finding meaningful academic, clinical, and professional opportunities." },
    { title: "Program List Research & Selection", desc: "Building a realistic and strategic list based on goals, profile, and competitiveness." },
    { title: "Letter of Recommendation Support", desc: "Helping organize strong draft content and recommendation themes." },
    { title: "Letter of Intent Crafting", desc: "Strategic support for communicating interest clearly and professionally." },
    { title: "Interview Preparation", desc: "Common questions, mock interview sessions, and feedback on communication, confidence, and structure." },
    { title: "Letter of Interest Composition", desc: "Support for writing professional and targeted letters of interest." },
    { title: "Rank Order List Guidance", desc: "Helping applicants think through preferences, priorities, and decision factors." },
    { title: "Pre-Residency Guide", desc: "Guidance for a smooth transition before residency begins." },
    { title: "Weekly Touch-Base Meetings", desc: "Regular meetings to discuss progress, concerns, next steps, deadlines, and accountability." },
  ];

  return (
    <section id="program" className="py-20 md:py-28 bg-[#efe7d8]/60">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="The Full Program"
            title="What the Mentorship Program Includes"
            intro="A comprehensive, end-to-end program covering each component of a strong application — coordinated through regular weekly meetings."
          />
        </Reveal>
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((item, i) => (
            <Reveal key={item.title} delay={(i % 3) * 70}>
              <div className="h-full bg-white rounded-2xl border border-stone-100 shadow-sm p-6 flex gap-4 transition-all duration-300 hover:shadow-md hover:-translate-y-1">
                <span className="shrink-0 w-9 h-9 rounded-full bg-stone-800 text-amber-50 text-sm font-medium flex items-center justify-center">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-[15px] font-medium text-stone-800 leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-stone-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// HOW IT WORKS
// ---------------------------------------------------------------------------
function HowItWorks() {
  const steps = [
    { n: "01", title: "Initial Consultation", desc: "Understand your goals, pathway, timeline, current materials, and areas of concern." },
    { n: "02", title: "Personalized Roadmap", desc: "Create a structured plan based on exams, residency pathway, clinical experience, deadlines, and application needs." },
    { n: "03", title: "Weekly Mentorship", desc: "Work through CVs, personal statements, program lists, interview preparation, letters, and strategy." },
    { n: "04", title: "Final Review & Submission", desc: "Review final materials, prepare for interviews, and support transition planning before residency." },
  ];
  return (
    <section id="how" className="py-20 md:py-28 bg-[#f6f1e7]">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="The Process"
            title="How It Works"
            intro="A simple, four-step rhythm that keeps preparation organized from the first conversation to submission day."
          />
        </Reveal>
        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 90}>
              <div className="relative h-full bg-white rounded-2xl border border-stone-100 shadow-sm p-7 transition-all duration-300 hover:shadow-md">
                <span className="text-3xl font-serif text-amber-800/30">{s.n}</span>
                <h3 className="mt-3 text-[16px] font-medium text-stone-800">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm text-stone-600 leading-relaxed">
                  {s.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// CREDENTIALS BANNER (anchor for nav)
// ---------------------------------------------------------------------------
function CredentialsBanner() {
  const stats = [
    { k: "USMLE", v: "Top scores across all three Step examinations" },
    { k: "MCCQE 1 · NAC OSCE", v: "Completed with superior performance" },
    { k: "EMREE · Arab Board", v: "Both examinations completed" },
    { k: "Research", v: "Multiple publications and presentations" },
  ];
  return (
    <section id="credentials" className="py-16 md:py-20 bg-stone-800">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <Reveal>
          <p className="text-center text-xs tracking-[0.25em] uppercase text-amber-200/60 font-medium mb-10">
            Credentials at a glance
          </p>
        </Reveal>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-6">
          {stats.map((s, i) => (
            <Reveal key={s.k} delay={i * 80}>
              <div className="text-center px-2">
                {/* [EDIT: CREDENTIALS] */}
                <p className="text-xl md:text-2xl font-serif text-amber-50 leading-snug">
                  {s.k}
                </p>
                <p className="mt-2 text-[13px] text-amber-100/60 leading-relaxed">
                  {s.v}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// SESSION IMAGES (clean SVG illustrations — replace with your own photos if desired)
// ---------------------------------------------------------------------------
// [EDIT: SESSION IMAGE] — To use a real photo, replace these components with
// e.g. <img src="/your-image.jpg" alt="..." className="w-full h-full object-cover" />

function SessionImage1Hour() {
  return (
    <svg
      viewBox="0 0 400 320"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="bg1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#efe7d8" />
          <stop offset="100%" stopColor="#e0d3b8" />
        </linearGradient>
        <linearGradient id="screen1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#faf6ee" />
        </linearGradient>
      </defs>
      <rect width="400" height="320" fill="url(#bg1)" />

      {/* soft decorative circles */}
      <circle cx="60" cy="50" r="42" fill="#c8b896" opacity="0.35" />
      <circle cx="355" cy="280" r="55" fill="#a08868" opacity="0.2" />

      {/* laptop base */}
      <ellipse cx="200" cy="244" rx="120" ry="6" fill="#000" opacity="0.08" />
      <rect x="90" y="225" width="220" height="14" rx="3" fill="#8a6f4d" />
      <rect x="100" y="100" width="200" height="128" rx="7" fill="#5c4a32" />
      <rect x="108" y="108" width="184" height="112" rx="3" fill="url(#screen1)" />

      {/* case card on screen — patient silhouette */}
      <circle cx="140" cy="140" r="13" fill="#c8b896" />
      <path d="M 122 168 Q 122 155 140 155 Q 158 155 158 168 L 158 175 L 122 175 Z" fill="#c8b896" />

      {/* notes next to silhouette */}
      <rect x="170" y="128" width="100" height="4" rx="2" fill="#a08868" />
      <rect x="170" y="138" width="85" height="3" rx="1.5" fill="#d4c4a8" />
      <rect x="170" y="146" width="95" height="3" rx="1.5" fill="#d4c4a8" />
      <rect x="170" y="154" width="70" height="3" rx="1.5" fill="#d4c4a8" />

      {/* progress bar */}
      <rect x="125" y="190" width="150" height="6" rx="3" fill="#efe7d8" />
      <rect x="125" y="190" width="85" height="6" rx="3" fill="#a08868" />
      <rect x="125" y="204" width="60" height="3" rx="1.5" fill="#d4c4a8" />

      {/* stethoscope curve */}
      <path
        d="M 295 55 Q 325 75 325 110 Q 325 142 305 152"
        stroke="#5c4a32"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="295" cy="53" r="6" fill="#3d3225" />
      <circle cx="305" cy="152" r="9" fill="#5c4a32" />
      <circle cx="305" cy="152" r="4" fill="#8a6f4d" />

      {/* speech bubble */}
      <path
        d="M 38 130 Q 38 108 60 108 L 110 108 Q 132 108 132 130 L 132 158 Q 132 180 110 180 L 88 180 L 76 195 L 80 180 L 60 180 Q 38 180 38 158 Z"
        fill="#ffffff"
        stroke="#c8b896"
        strokeWidth="1.5"
      />
      <circle cx="65" cy="144" r="2.5" fill="#a08868" />
      <circle cx="85" cy="144" r="2.5" fill="#a08868" />
      <circle cx="105" cy="144" r="2.5" fill="#a08868" />

      {/* small clock badge */}
      <circle cx="345" cy="95" r="24" fill="#ffffff" stroke="#a08868" strokeWidth="1.8" />
      <text
        x="345"
        y="101"
        textAnchor="middle"
        fontSize="13"
        fontWeight="600"
        fill="#5c4a32"
        fontFamily="Georgia, 'Times New Roman', serif"
      >
        1h
      </text>
    </svg>
  );
}

function SessionImage2Hour() {
  return (
    <svg
      viewBox="0 0 400 320"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="bg2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e6dcc8" />
          <stop offset="100%" stopColor="#d4c4a8" />
        </linearGradient>
      </defs>
      <rect width="400" height="320" fill="url(#bg2)" />

      {/* decorative circles */}
      <circle cx="355" cy="55" r="48" fill="#c8b896" opacity="0.35" />
      <circle cx="45" cy="285" r="60" fill="#8a6f4d" opacity="0.18" />

      {/* stacked case cards behind clipboard */}
      <g transform="rotate(7 305 175)">
        <rect x="255" y="115" width="105" height="135" rx="8" fill="#ffffff" stroke="#c8b896" strokeWidth="1.5" />
        <circle cx="307" cy="145" r="11" fill="#c8b896" />
        <rect x="275" y="170" width="65" height="3" rx="1.5" fill="#d4c4a8" />
        <rect x="275" y="180" width="55" height="3" rx="1.5" fill="#d4c4a8" />
        <rect x="275" y="190" width="60" height="3" rx="1.5" fill="#d4c4a8" />
      </g>
      <g transform="rotate(3 310 165)">
        <rect x="260" y="105" width="105" height="135" rx="8" fill="#ffffff" stroke="#c8b896" strokeWidth="1.5" />
        <circle cx="312" cy="135" r="11" fill="#a08868" />
        <rect x="280" y="160" width="65" height="3" rx="1.5" fill="#d4c4a8" />
        <rect x="280" y="170" width="55" height="3" rx="1.5" fill="#d4c4a8" />
        <rect x="280" y="180" width="60" height="3" rx="1.5" fill="#d4c4a8" />
      </g>

      {/* clipboard */}
      <ellipse cx="160" cy="285" rx="90" ry="4" fill="#000" opacity="0.08" />
      <rect x="80" y="85" width="160" height="200" rx="10" fill="#ffffff" stroke="#c8b896" strokeWidth="1.8" />
      {/* clip */}
      <rect x="130" y="72" width="60" height="24" rx="5" fill="#8a6f4d" />
      <rect x="142" y="80" width="36" height="9" rx="2" fill="#d4c4a8" />

      {/* checklist items */}
      <g>
        {[105, 130, 155, 180, 205, 230, 255].map((y, i) => {
          const checked = i < 5;
          return (
            <g key={i}>
              <rect
                x="98"
                y={y}
                width="13"
                height="13"
                rx="3"
                fill={checked ? "#a08868" : "#faf6ee"}
                stroke="#a08868"
                strokeWidth="1.2"
              />
              {checked && (
                <path
                  d={`M 100.5 ${y + 7} L 104 ${y + 10.5} L 110 ${y + 3.5}`}
                  stroke="#ffffff"
                  strokeWidth="2"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}
              <rect x="120" y={y + 2} width={i % 2 === 0 ? 95 : 105} height="3.5" rx="1.5" fill="#d4c4a8" />
              <rect x="120" y={y + 9} width={i % 2 === 0 ? 75 : 85} height="2.5" rx="1.25" fill="#e6dcc8" />
            </g>
          );
        })}
      </g>

      {/* large clock badge */}
      <circle cx="58" cy="78" r="30" fill="#ffffff" stroke="#a08868" strokeWidth="2" />
      <text
        x="58"
        y="84"
        textAnchor="middle"
        fontSize="15"
        fontWeight="600"
        fill="#5c4a32"
        fontFamily="Georgia, 'Times New Roman', serif"
      >
        2h
      </text>

      {/* accent dots */}
      <circle cx="375" cy="265" r="4" fill="#8a6f4d" />
      <circle cx="362" cy="288" r="3" fill="#a08868" />
      <circle cx="385" cy="290" r="2.5" fill="#c8b896" />
    </svg>
  );
}

// ---------------------------------------------------------------------------
// BOOKING & PAYMENT (e-transfer or PayPal, paid after session)
// ---------------------------------------------------------------------------
function Booking() {
  // [EDIT: PRICING] — Bookable sessions shown in the Book Now area.
  const sessions = [
    {
      title: "Case-based Practice with Feedback: 1-Hour Private Session",
      mode: "Zoom",
      desc: "In a 1-hour private session on Zoom, tailored to your own individual needs, we will practice 2\u20133 cases followed by sample questions, constructive feedback, practical advice and tips for exam and interview readiness.",
      cost: "$65.00",
      image: SessionImage1Hour,
    },
    {
      title: "Mock Session: 2-Hour Case-based Practice Private Session",
      mode: "Zoom",
      desc: "In a 2-hour private session on Zoom, tailored to your own needs, we will practice 5\u20136 cases or interview scenarios followed by sample questions, practical advice, and very detailed in-depth constructive feedback to identify strengths and address any concerns regarding your readiness.",
      cost: "$130.00",
      image: SessionImage2Hour,
    },
  ];

  // ----- Booking form state -----
  const SESSION_OPTIONS = [
    "1-Hour Case-based Practice ($65)",
    "2-Hour Mock Session ($130)",
    "Customized Session (please describe)",
  ];

  const [booking, setBooking] = useState({
    sessionType: SESSION_OPTIONS[0],
    date: "",
    time: "",
    name: "",
    email: "",
    notes: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const updateBooking = (k) => (e) =>
    setBooking({ ...booking, [k]: e.target.value });

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Booking request \u2014 ${booking.sessionType}`
    );
    const body = encodeURIComponent(
      `Name: ${booking.name}\n` +
        `Email: ${booking.email}\n` +
        `Session: ${booking.sessionType}\n` +
        `Preferred date: ${booking.date}\n` +
        `Preferred time: ${booking.time}\n\n` +
        `Notes:\n${booking.notes || "(none provided)"}\n`
    );
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  const inputClass =
    "w-full rounded-xl border border-stone-200 bg-[#faf6ee] px-4 py-3 text-[15px] text-stone-800 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-700/30 focus:border-amber-700/40 transition";

  // today's date for min on the date picker (prevents past dates)
  const today = new Date().toISOString().split("T")[0];

  return (
    <section id="booking" className="py-20 md:py-28 bg-[#efe7d8]/60">
      <div className="max-w-4xl mx-auto px-5 md:px-8">
        <Reveal>
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-serif text-stone-700 tracking-wide">
              BOOK NOW
            </h2>
            <div className="w-12 h-px bg-stone-400 mx-auto mt-5" />
          </div>
        </Reveal>

        <Reveal delay={80}>
          <p className="mt-8 text-center text-stone-600 leading-relaxed max-w-2xl mx-auto">
            Once you&rsquo;ve selected a date and time you&rsquo;ll receive an
            email confirming your booking. I&rsquo;ll reach out to you 24 hours
            before your booking to discuss your objectives for our session
            together.
          </p>
        </Reveal>

        <Reveal delay={140}>
          <p className="mt-6 text-center text-stone-700 font-medium leading-relaxed max-w-2xl mx-auto">
            * Additional booking times may be arranged by{" "}
            <a
              href="#contact"
              className="text-amber-800 underline underline-offset-2 hover:text-amber-900"
            >
              contacting me
            </a>{" "}
            to schedule a mutually convenient time in the daytime or evening.
            Group sessions may also be arranged.
          </p>
        </Reveal>

        {/* Session cards */}
        <div className="mt-12 space-y-6">
          {sessions.map((s, i) => {
            const Img = s.image;
            return (
              <Reveal key={s.title} delay={200 + i * 80}>
                <div className="bg-white rounded-3xl border border-stone-100 shadow-sm overflow-hidden grid md:grid-cols-2 gap-0">
                  {/* [EDIT: SESSION IMAGE] — swap <Img /> for an <img> if you have a photo */}
                  <div className="min-h-[240px] md:min-h-[280px] overflow-hidden">
                    <Img />
                  </div>

                  {/* Session details */}
                  <div className="p-7 md:p-8">
                    <h3 className="text-lg md:text-xl font-medium text-stone-800 leading-snug">
                      {s.title}
                    </h3>

                    <p className="mt-3 flex items-center gap-2 text-sm text-stone-600">
                      <Icon
                        path={icons.compass}
                        className="w-4 h-4 text-stone-400"
                      />
                      {s.mode}
                    </p>

                    <p className="mt-4 text-sm text-stone-600 leading-relaxed">
                      {s.desc}{" "}
                      {/* [EDIT: PRICING] */}
                      <span className="font-medium text-stone-800">
                        COST: {s.cost}
                      </span>{" "}
                      (Payable via e-transfer or PayPal following your session.)
                    </p>

                    <p className="mt-5 text-xs text-stone-500 leading-relaxed">
                      <span className="font-medium text-stone-700">
                        Cancellation Policy:
                      </span>{" "}
                      24 hours notice is required via email for cancelling
                      sessions. Cancelled sessions with less than 24-hours
                      notice will be invoiced for half of the cost of the
                      session. This cancellation policy also applies to
                      same-day bookings. Failure to show up for a scheduled
                      session will result in being billed for the full cost
                      of the missed session.
                    </p>

                    <div className="mt-6">
                      <a
                        href="#booking-form"
                        className="inline-flex items-center justify-center rounded-full bg-stone-800 px-6 py-2.5 text-sm font-medium text-amber-50 shadow-sm transition-all duration-300 hover:bg-stone-700 hover:shadow-md hover:-translate-y-0.5"
                      >
                        Book a Session
                      </a>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* ===== Booking form ===== */}
        <Reveal delay={120}>
          <div
            id="booking-form"
            className="mt-16 bg-white rounded-3xl border border-stone-100 shadow-sm p-7 md:p-10 scroll-mt-24"
          >
            <div className="text-center mb-8">
              <p className="text-xs tracking-[0.25em] uppercase text-amber-800/70 font-medium mb-3">
                Schedule Your Session
              </p>
              <h3 className="text-2xl md:text-3xl font-serif text-stone-800">
                Select a date and time
              </h3>
              <p className="mt-3 text-sm text-stone-500 max-w-lg mx-auto">
                Choose a session, share your preferred date and time, and I&rsquo;ll
                confirm your booking by email.
              </p>
            </div>

            <form onSubmit={handleBookingSubmit} className="space-y-4">
              {/* Session type */}
              <div>
                <label className="block text-sm text-stone-600 mb-1.5">
                  Session type
                </label>
                <select
                  className={inputClass}
                  value={booking.sessionType}
                  onChange={updateBooking("sessionType")}
                >
                  {SESSION_OPTIONS.map((opt) => (
                    <option key={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              {/* Date + Time */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-stone-600 mb-1.5">
                    Preferred date
                  </label>
                  <input
                    type="date"
                    min={today}
                    className={inputClass}
                    value={booking.date}
                    onChange={updateBooking("date")}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-stone-600 mb-1.5">
                    Preferred time
                  </label>
                  <input
                    type="time"
                    className={inputClass}
                    value={booking.time}
                    onChange={updateBooking("time")}
                    required
                  />
                </div>
              </div>

              {/* Name + Email */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-stone-600 mb-1.5">
                    Your name
                  </label>
                  <input
                    type="text"
                    className={inputClass}
                    placeholder="Full name"
                    value={booking.name}
                    onChange={updateBooking("name")}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-stone-600 mb-1.5">
                    Your email
                  </label>
                  <input
                    type="email"
                    className={inputClass}
                    placeholder="you@example.com"
                    value={booking.email}
                    onChange={updateBooking("email")}
                    required
                  />
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-sm text-stone-600 mb-1.5">
                  Notes <span className="text-stone-400">(optional)</span>
                </label>
                <textarea
                  rows={4}
                  className={inputClass + " resize-none"}
                  placeholder="Anything you'd like me to know in advance: pathway, exam timeline, areas to focus on, etc."
                  value={booking.notes}
                  onChange={updateBooking("notes")}
                />
              </div>

              <div className="pt-2 flex flex-col items-center gap-3">
                <button
                  type="submit"
                  className="w-full sm:w-auto rounded-full bg-stone-800 px-10 py-3.5 text-sm font-medium text-amber-50 shadow-sm transition-all duration-300 hover:bg-stone-700 hover:shadow-md hover:-translate-y-0.5"
                >
                  Request Booking
                </button>
                {submitted && (
                  <p className="text-sm text-amber-800/80">
                    Opening your email app to complete your request &mdash;
                    thank you!
                  </p>
                )}
                <p className="text-xs text-stone-400 text-center max-w-md">
                  Payment is collected via e-transfer or PayPal following your
                  session. You will receive a confirmation email once your
                  booking is set.
                </p>
              </div>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// TESTIMONIALS
// ---------------------------------------------------------------------------
function Testimonials() {
  return (
    <section className="py-20 md:py-28 bg-[#f6f1e7]">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="In Their Words"
            title="What applicants share"
            intro="Reflections from students and applicants who have worked with Dr. Qasim on their exam preparation and residency journey."
          />
        </Reveal>
        <div className="mt-14 grid md:grid-cols-3 gap-5">
          {/* [EDIT: TESTIMONIALS] */}
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={i} delay={i * 90}>
              <figure className="h-full bg-white rounded-2xl border border-stone-100 shadow-sm p-7 flex flex-col">
                <div className="flex gap-1 text-amber-700/70 mb-4">
                  {Array.from({ length: 5 }).map((_, k) => (
                    <Icon key={k} path={icons.star} className="w-4 h-4" />
                  ))}
                </div>
                <blockquote className="text-[15px] text-stone-700 leading-relaxed flex-1">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-5 pt-4 border-t border-stone-100 text-sm text-stone-500">
                  {t.author}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// FAQ
// ---------------------------------------------------------------------------
function FAQItem({ q, a, isOpen, onToggle }) {
  return (
    <div className="border-b border-stone-200">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 py-5 text-left"
      >
        <span className="text-[16px] font-medium text-stone-800">{q}</span>
        <Icon
          path={<path d="M6 9l6 6 6-6" />}
          className={`w-5 h-5 text-stone-500 shrink-0 transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>
      <div
        className={`grid transition-all duration-300 ease-out ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <p className="pb-5 text-[15px] text-stone-600 leading-relaxed pr-8">
            {a}
          </p>
        </div>
      </div>
    </div>
  );
}

function FAQ() {
  const [open, setOpen] = useState(0);
  const faqs = [
    { q: "Who is this mentorship for?", a: "It's designed for medical students and graduates preparing for exams, clinical rotations, and residency applications — whether you're early in the process or refining a near-final application across Canadian, U.S., or UAE pathways." },
    { q: "Do you help with CaRMS, ERAS, and UAE residency applications?", a: "Yes. The mentorship covers strategy and document support across CaRMS (Canada), ERAS (United States), and EMREE/UAE residency pathways, with planning tailored to each system's requirements and timelines." },
    { q: "Do you help with clinical rotations?", a: "Yes. Support includes identifying and preparing for outpatient, inpatient, or mixed elective opportunities, as well as making the most of each rotation once it begins." },
    { q: "Do you write the documents for me?", a: "No. The service provides guidance, review, editing support, structure, feedback, and drafting support — but you remain responsible for the accuracy, honesty, and authenticity of everything you submit. Your application should always be genuinely your own." },
    { q: "How are sessions conducted?", a: "Sessions are one-on-one and arranged by consultation, including regular weekly touch-base meetings to review progress, documents, and upcoming deadlines." },
    { q: "How does payment work?", a: "Sessions are paid after they take place, via e-transfer or PayPal. You'll receive a confirmation email once your booking is set, and I'll reach out 24 hours beforehand to discuss your objectives. Please note a 24-hour cancellation policy applies." },
    { q: "Can I book weekly support?", a: "Yes. Weekly touch-base meetings are a core part of the program, helping you stay organized and accountable through each stage of preparation and submission." },
    { q: "Can you help if I am starting from zero?", a: "Absolutely. Many applicants begin with little more than a goal. The first consultation establishes where you are, and a personalized roadmap is built from there." },
    { q: "Is acceptance or matching guaranteed?", a: "No. Mentorship does not guarantee exam results, interviews, residency matching, or program acceptance. The aim is to help you prepare as thoroughly and strategically as possible — the outcomes remain dependent on many factors beyond any mentorship service." },
  ];
  return (
    <section className="py-20 md:py-28 bg-[#efe7d8]/60">
      <div className="max-w-3xl mx-auto px-5 md:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Questions"
            title="Frequently Asked Questions"
          />
        </Reveal>
        <Reveal delay={120}>
          <div className="mt-12 bg-white rounded-3xl border border-stone-100 shadow-sm px-7 md:px-9 py-2">
            {faqs.map((f, i) => (
              <FAQItem
                key={i}
                q={f.q}
                a={f.a}
                isOpen={open === i}
                onToggle={() => setOpen(open === i ? -1 : i)}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// CONTACT
// ---------------------------------------------------------------------------
function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    pathway: "CaRMS",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const handleSubmit = () => {
    // No backend wired up. This opens the visitor's email client as a simple,
    // dependency-free way to send the inquiry. Replace with your own handler
    // or form service if preferred.
    const subject = encodeURIComponent(
      `Mentorship inquiry — ${form.pathway}`
    );
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nPathway: ${form.pathway}\n\n${form.message}`
    );
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const inputClass =
    "w-full rounded-xl border border-stone-200 bg-[#faf6ee] px-4 py-3 text-[15px] text-stone-800 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-700/30 focus:border-amber-700/40 transition";

  return (
    <section id="contact" className="py-20 md:py-28 bg-[#f6f1e7]">
      <div className="max-w-5xl mx-auto px-5 md:px-8 grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
        <Reveal>
          <div>
            <p className="text-xs tracking-[0.25em] uppercase text-amber-800/70 font-medium mb-4">
              Get in Touch
            </p>
            <h2 className="text-3xl md:text-4xl font-serif text-stone-800 leading-tight">
              Ready to build your residency plan?
            </h2>
            <p className="mt-6 text-stone-600 leading-relaxed">
              Share a little about where you are in the process and which
              pathway you're considering. We'll arrange an initial consultation
              to map out the next steps together.
            </p>
            <div className="mt-8 space-y-3 text-sm text-stone-600">
              <p className="flex items-center gap-3">
                <Icon path={icons.chat} className="w-5 h-5 text-amber-800/70" />
                {/* [EDIT: CONTACT EMAIL] */}
                <a
                  href={`mailto:${SITE.email}`}
                  className="hover:text-stone-900 transition"
                >
                  {SITE.email}
                </a>
              </p>
              <p className="flex items-center gap-3">
                <Icon path={icons.bank} className="w-5 h-5 text-amber-800/70" />
                Payment via e-transfer or PayPal after your session
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="bg-white rounded-3xl border border-stone-100 shadow-sm p-7 md:p-8">
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-stone-600 mb-1.5">
                  Name
                </label>
                <input
                  className={inputClass}
                  value={form.name}
                  onChange={update("name")}
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label className="block text-sm text-stone-600 mb-1.5">
                  Email
                </label>
                <input
                  type="email"
                  className={inputClass}
                  value={form.email}
                  onChange={update("email")}
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label className="block text-sm text-stone-600 mb-1.5">
                  Residency pathway of interest
                </label>
                <select
                  className={inputClass}
                  value={form.pathway}
                  onChange={update("pathway")}
                >
                  <option>CaRMS</option>
                  <option>ERAS</option>
                  <option>EMREE/UAE</option>
                  <option>Clinical Rotations</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-stone-600 mb-1.5">
                  Message
                </label>
                <textarea
                  rows={4}
                  className={inputClass + " resize-none"}
                  value={form.message}
                  onChange={update("message")}
                  placeholder="Tell me a little about your goals and timeline..."
                />
              </div>
              <button
                onClick={handleSubmit}
                className="w-full rounded-full bg-stone-800 px-7 py-3.5 text-sm font-medium text-amber-50 shadow-sm transition-all duration-300 hover:bg-stone-700 hover:shadow-md"
              >
                Send Inquiry
              </button>
              {sent && (
                <p className="text-center text-sm text-amber-800/80">
                  Opening your email app — thank you for reaching out.
                </p>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// FOOTER
// ---------------------------------------------------------------------------
function Footer() {
  return (
    <footer className="bg-stone-900 text-amber-50/90">
      <div className="max-w-6xl mx-auto px-5 md:px-8 py-14 grid md:grid-cols-3 gap-10">
        <div>
          {/* [EDIT: WEBSITE NAME] */}
          <h3 className="text-lg font-serif">{SITE.name}</h3>
          <p className="mt-3 text-sm text-amber-50/60 leading-relaxed max-w-xs">
            Personalized, mentor-led guidance for medical students and residency
            applicants across Canada, the U.S., and UAE pathways.
          </p>
        </div>
        <div>
          <h4 className="text-sm tracking-[0.18em] uppercase text-amber-50/50 mb-4">
            Quick Links
          </h4>
          <ul className="space-y-2 text-sm">
            {NAV_LINKS.slice(0, 6).map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="text-amber-50/70 hover:text-amber-50 transition"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-sm tracking-[0.18em] uppercase text-amber-50/50 mb-4">
            Contact
          </h4>
          {/* [EDIT: CONTACT EMAIL] */}
          <a
            href={`mailto:${SITE.email}`}
            className="text-sm text-amber-50/70 hover:text-amber-50 transition"
          >
            {SITE.email}
          </a>
          <p className="mt-3 text-sm text-amber-50/60">
            Payment via e-transfer or PayPal.
          </p>
        </div>
      </div>
      <div className="border-t border-amber-50/10">
        <div className="max-w-6xl mx-auto px-5 md:px-8 py-6">
          <p className="text-xs text-amber-50/40 leading-relaxed">
            Mentorship and advisory support are educational in nature and do not
            guarantee exam results, interview invitations, residency matching,
            clinical rotation placement, or program acceptance.
          </p>
          <p className="mt-3 text-xs text-amber-50/30">
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

// ---------------------------------------------------------------------------
// ROOT
// ---------------------------------------------------------------------------
export default function App() {
  // Smooth scrolling + serif display font (Georgia fallback keeps it dependency-free).
  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
    return () => {
      document.documentElement.style.scrollBehavior = "auto";
    };
  }, []);

  return (
    <div
      className="min-h-screen bg-[#f6f1e7] text-stone-800 antialiased"
      style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif" }}
    >
      {/* Serif styling for display headings via utility class */}
      <style>{`
        .font-serif { font-family: Georgia, 'Times New Roman', serif; }
        html { scroll-padding-top: 5rem; }
      `}</style>

      <Header />
      <main>
        <Hero />
        <Welcome />
        <About />
        <Services />
        <Program />
        <HowItWorks />
        <CredentialsBanner />
        <Booking />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
