import * as React from "react";
import { Link } from "react-router-dom";
import {
  BadgeCheck, Clock, Globe2, Star, MessageCircle, BookOpen, BookMarked, Sparkles, Heart,
  Target, HeartHandshake, ChevronRight, GraduationCap, Users, CalendarClock, UserCheck,
  Wallet, ClipboardList, ShieldCheck, Radio, Video, ArrowRight, Quote, ListChecks, PhoneCall, FileCheck2,
  Baby, Briefcase, Award, Languages, Mic,
} from "lucide-react";
import { SITE } from "../data/site";
import { COURSES } from "../data/courses";
import { TESTIMONIALS, TESTIMONIAL_TABS } from "../data/testimonials";
import { FAQS } from "../data/faqs";
import { Badge } from "../components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Accordion, AccordionItem } from "../components/ui/accordion";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../components/ui/tabs";
import SectionHeading from "../components/SectionHeading";
import EnrollButton from "../components/EnrollButton";
import { useBooking } from "../components/BookingContext";
import boyCutout from "../assets/boyCutoutData";
import { studentAvatars } from "../assets/avatarsData";
import CourseArt from "../components/CourseArt";
import EnrollmentForm, { DirectChannels } from "../components/EnrollmentForm";
import Reveal from "../components/Reveal";
import { useSeo, JsonLd } from "../lib/seo";
import { useLeadPopup } from "../components/LeadPopupContext";
import { cn } from "../lib/utils";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const COURSE_ICONS = { BookOpen, BookMarked, Sparkles, Heart };

/* ---------------- Animated counter ---------------- */
function Counter({ target, suffix = "", duration = 1600 }) {
  const ref = React.useRef(null);
  const [value, setValue] = React.useState(0);
  const started = React.useRef(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true;
          const t0 = performance.now();
          const tick = (t) => {
            const p = Math.min((t - t0) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setValue(Math.round(target * eased));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [target, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {value.toLocaleString()}
      {suffix}
    </span>
  );
}

/* ---------------- Course card (preview) ---------------- */
function CourseCard({ course }) {
  const [showSyllabus, setShowSyllabus] = React.useState(false);
  const Icon = COURSE_ICONS[course.icon] || BookOpen;
  return (
    <Card className="card-premium group flex flex-col overflow-hidden">
      <CourseArt slug={course.slug} className="h-28" />
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-700 text-gold-400 transition-transform group-hover:scale-110">
            <Icon className="h-6 w-6" />
          </span>
          <Badge variant="outline" className={cn("shrink-0", course.levelColor, "border-transparent")}>
            {course.level}
          </Badge>
        </div>
        <CardTitle className="pt-2">{course.title}</CardTitle>
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-600">{course.audience}</p>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col">
        <p className="text-sm leading-relaxed text-stone-600">{course.description}</p>

        <div className="mt-4">
          <button
            type="button"
            onClick={() => setShowSyllabus((v) => !v)}
            aria-expanded={showSyllabus}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-900"
          >
            <ListChecks className="h-4 w-4" />
            Syllabus
            <ChevronRight className={cn("h-4 w-4 transition-transform", showSyllabus && "rotate-90")} />
          </button>
          <div className={cn("grid transition-all duration-300", showSyllabus ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
            <div className="overflow-hidden">
              <ul className="mt-2 space-y-1.5 rounded-xl bg-brand-50/70 p-3">
                {course.syllabus.map((s) => (
                  <li key={s.unit} className="flex items-start gap-2 text-xs text-stone-600">
                    <ChevronRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-600" />
                    <span><strong className="text-brand-900">{s.unit}:</strong> {s.detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-auto flex gap-2 pt-5">
          <EnrollButton variant="outline" size="sm" className="flex-1" course={course.title}>Book Class</EnrollButton>
          <Link
            to="/courses"
            className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-xl px-4 text-xs font-semibold text-brand-800 transition-colors hover:bg-brand-100"
          >
            Details <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}

/* ---------------- Home page ---------------- */

/* Hanging lantern (line-art, gold) for the emerald hero — sways gently. */
function Lantern({ cord = 90, className = "", delay = "0s" }) {
  return (
    <svg
      viewBox={`0 0 48 ${cord + 86}`}
      className={cn("animate-sway w-9 sm:w-11", className)}
      style={{ animationDelay: delay }}
      fill="none"
      stroke="rgba(240,196,76,0.75)"
      strokeWidth="1.4"
      aria-hidden="true"
    >
      <line x1="24" y1="0" x2="24" y2={cord} />
      <circle cx="24" cy={cord + 4} r="2.4" />
      <path d={`M14 ${cord + 12} Q24 ${cord + 2} 34 ${cord + 12} L32 ${cord + 20} H16 Z`} />
      <path d={`M16 ${cord + 20} H32 L35 ${cord + 44} Q24 ${cord + 54} 13 ${cord + 44} Z`} />
      <line x1="24" y1={cord + 20} x2="24" y2={cord + 46} stroke="rgba(240,196,76,0.4)" />
      <circle cx="24" cy={cord + 34} r="3.2" fill="rgba(240,196,76,0.35)" stroke="none" />
      <path d={`M18 ${cord + 56} H30 L24 ${cord + 66} Z`} />
      <line x1="24" y1={cord + 66} x2="24" y2={cord + 78} />
      <circle cx="24" cy={cord + 82} r="1.8" fill="rgba(240,196,76,0.6)" stroke="none" />
    </svg>
  );
}

/* Small 4-point star sparkle for the hero sky. */
function Sparkle({ className = "", size = 12 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={className}
      fill="rgba(253,230,160,0.85)"
      aria-hidden="true"
    >
      <path d="M12 0 L14.4 9.6 L24 12 L14.4 14.4 L12 24 L9.6 14.4 L0 12 L9.6 9.6 Z" />
    </svg>
  );
}

export default function Home() {
  const [tab, setTab] = React.useState("all");
  const filtered = TESTIMONIALS.filter((t) => tab === "all" || t.category === tab);
  const { openPopup } = useLeadPopup();
  const { openBooking } = useBooking();

  useSeo({
    title: "Syed Foundation Academy — Learn Quran Online with Certified Teachers",
    description:
      "Learn Quran online with certified teachers. Live 1-on-1 online Quran classes for kids & adults — Tajweed, Hifz memorization, Noorani Qaida. Free trial class for families in UAE, Saudi Arabia, Qatar, Australia, UK & USA.",
    path: "/",
  });

  const faqJsonLd = React.useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQS.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    }),
    []
  );

  // Auto-popup: 3s after homepage load, at most once per 3 days
  React.useEffect(() => {
    const KEY = "sf-popup-last-shown";
    const last = parseInt(localStorage.getItem(KEY) || "0", 10);
    if (Date.now() - last > 3 * 24 * 60 * 60 * 1000) {
      const t = setTimeout(() => {
        openPopup({ source: "auto-popup" });
        try {
          localStorage.setItem(KEY, Date.now().toString());
        } catch {}
      }, 3000);
      return () => clearTimeout(t);
    }
  }, [openPopup]);

  // Note: hero entrance uses pure CSS (.hero-anim in index.css) — reliable on first paint.

  return (
    <main>
      <JsonLd data={faqJsonLd} />
      {/* ============ HERO — emerald lantern design (owner pick 2026-11-19,
           replicated from the reference academy hero he shared) ============ */}
      <section
        className="relative flex min-h-[100svh] flex-col overflow-hidden"
        style={{
          background:
            "radial-gradient(1100px 620px at 68% -10%, rgba(22,148,102,0.55), transparent 60%)," +
            "radial-gradient(900px 700px at 6% 112%, rgba(12,96,66,0.5), transparent 60%)," +
            "linear-gradient(160deg, #07503a 0%, #05402d 46%, #032a1e 100%)",
        }}
      >
        {/* The reference's thin double-line frame was removed on the owner's
            call (2026-11-19) — first on phones, then on desktop too. */}

        {/* Hanging lanterns + sparkles (hidden on phones so they never touch the nav) */}
        <div aria-hidden="true" className="absolute inset-x-0 top-0 z-10 hidden md:block">
          <Lantern cord={86} className="absolute left-[36%] top-0" />
          <Lantern cord={148} className="absolute left-[47%] top-0" delay="1.4s" />
          <Lantern cord={64} className="absolute left-[57%] top-0" delay="2.6s" />
          <Sparkle className="absolute left-[31%] top-24 opacity-80" size={13} />
          <Sparkle className="absolute left-[53%] top-16 opacity-70" size={10} />
          <Sparkle className="absolute left-[63%] top-40 opacity-80" size={12} />
          <Sparkle className="absolute left-[42%] top-56 opacity-60" size={9} />
        </div>

        <div className="container-x relative z-10 grid w-full flex-1 items-start gap-6 pb-[36svh] pt-[92px] sm:pt-36 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-2 lg:pb-0 lg:pt-28">
          {/* Left — copy (Bismillah removed from the hero on the owner's call) */}
          <div className="pb-2">
            <p className="hero-anim mt-2 text-[13px] font-semibold tracking-wide text-gold-300 sm:text-base" style={{ "--hero-delay": "0.08s" }}>
              May the light of the Qur'an reach every home
            </p>
            <h1 className="font-display hero-anim mt-3 text-[28px] font-semibold leading-[1.1] tracking-tight text-white min-[420px]:text-[36px] sm:mt-5 sm:text-6xl xl:text-[70px]" style={{ "--hero-delay": "0.16s" }}>
              Learn the Qur'an
              <span className="block">Easily, and the</span>
              <span className="block">Right Way</span>
            </h1>
            <p className="hero-anim mt-3 max-w-xl text-sm leading-relaxed text-white/80 sm:mt-5 sm:text-lg lg:max-w-[440px]" style={{ "--hero-delay": "0.26s" }}>
              Live online classes from the very beginning — Tajweed, Hifz and Islamic Studies, with experienced
              teachers you can trust.
            </p>
            <div className="hero-anim mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 sm:mt-7 sm:gap-x-7 sm:gap-y-4" style={{ "--hero-delay": "0.36s" }}>
              <EnrollButton
                className="h-11 rounded-full bg-[#f3ead3] px-6 text-sm font-bold text-brand-950 shadow-xl hover:bg-[#efe2bd] sm:h-[52px] sm:px-8 sm:text-base"
              >
                Enroll Now
              </EnrollButton>
              <button
                type="button"
                onClick={() => openBooking({ source: "hero-demo" })}
                className="text-sm font-semibold text-white underline decoration-gold-400 decoration-2 underline-offset-[6px] transition hover:text-gold-200 sm:text-base sm:underline-offset-8"
              >
                Take a Free Demo Class
              </button>
            </div>
            <div className="hero-anim mt-4 flex items-center gap-3.5 sm:mt-6" style={{ "--hero-delay": "0.46s" }}>
              <span className="flex -space-x-2">
                {studentAvatars.map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt=""
                    width="40"
                    height="40"
                    loading="lazy"
                    className="h-9 w-9 rounded-full object-cover ring-2 ring-[#064e3b] sm:h-10 sm:w-10"
                  />
                ))}
              </span>
              <p className="text-sm font-bold text-white sm:text-base">350+ students joined</p>
            </div>
            <p className="hero-anim mt-2 text-[13px] text-white/70 sm:mt-3 sm:text-sm" style={{ "--hero-delay": "0.54s" }}>
              New Australian batch now enrolling: <span className="font-bold text-gold-400">free trial classes this week</span>
            </p>
          </div>

          {/* Student cutout — a bottom "stage" on every screen size: on phones
              it is centred at the hero's bottom edge, on desktop it stands at
              the right; the WHOLE figure always stays visible */}
          <div className="absolute inset-x-0 bottom-0 flex h-[34svh] items-end justify-center lg:relative lg:inset-x-auto lg:bottom-auto lg:h-auto lg:self-stretch">
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 h-[80%] w-[84%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(240,196,76,0.20),transparent)] blur-2xl"
            />
            <img
              src={boyCutout}
              alt="Young student holding the Qur'an"
              width="1024"
              height="878"
              className="hero-anim relative z-10 h-full w-auto max-w-[92vw] object-contain object-bottom drop-shadow-[0_24px_44px_rgba(0,0,0,0.45)] lg:absolute lg:bottom-[26px] lg:right-[3%] lg:h-[84svh] lg:max-h-none lg:max-w-[47vw]"
              style={{ "--hero-delay": "0.2s" }}
            />
          </div>
        </div>
      </section>

      {/* ============ LIVE AVAILABILITY STRIP ============ */}
      <section className="relative mt-8 pb-4">
        <div className="container-x">
          <Card className="relative overflow-hidden border-brand-200 bg-gradient-to-r from-brand-900 via-brand-800 to-brand-900 text-white shadow-soft">
            <CardContent className="relative flex flex-col gap-5 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-center gap-4">
                <span className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/10">
                  <Video className="h-7 w-7 text-gold-400" />
                  <span className="absolute -right-1 -top-1 flex h-4 w-4">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-4 w-4 rounded-full bg-emerald-400" />
                  </span>
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-lg font-extrabold">Live Availability</span>
                    <Badge variant="success" className="bg-emerald-400/20 text-emerald-200">
                      <Radio className="h-3 w-3" /> ACTIVE
                    </Badge>
                  </div>
                  <p className="mt-1 text-sm text-brand-100/80">
                    Live preview · Quick inquiry · Certified Quran teachers online now for <strong className="text-gold-300">Hifz</strong> &amp; Tajweed
                  </p>
                </div>
              </div>
              <div className="flex flex-col gap-2 sm:flex-row lg:flex-col xl:flex-row">
                <EnrollButton variant="royale">Book Free Trial</EnrollButton>
                <a
                  href={SITE.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-white/25 px-6 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  <MessageCircle className="h-4 w-4" /> Quick Inquiry
                </a>
              </div>
            </CardContent>
          </Card>
          <p className="mt-3 text-center text-sm text-stone-500">
            Live 1-on-1 Quran classes — Australian after-school times available: Sydney/Melbourne 4–8 PM, Brisbane 4–8 PM, Perth 4–8 PM.
          </p>
        </div>
      </section>

      {/* ============ COURSES PREVIEW ============ */}
      <section id="courses" className="scroll-mt-24 py-10 sm:py-14">
        <div className="container-x">
          <Reveal>
            <SectionHeading
            eyebrow="Our Programs"
            title="Our Elite Online Quran Academy Programs"
            subtitle="Each course syllabus is masterfully optimized for youngsters, school children, and remote beginners — ensuring beautiful Arabic recitation with expert live focus."
            />
          </Reveal>
          <Reveal stagger={0.09} y={44} className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {COURSES.map((c) => <CourseCard key={c.slug} course={c} />)}
          </Reveal>

          {/* Expert proposal CTA */}
          <Card className="relative mt-10 overflow-hidden border-brand-200 bg-brand-50/60">
            <CardContent className="flex flex-col items-center gap-4 p-8 text-center sm:p-10">
              <GraduationCap className="h-10 w-10 text-brand-700" />
              <h3 className="max-w-xl text-2xl font-extrabold text-brand-950">
                Evaluating where to begin Tajweed education?
              </h3>
              <p className="max-w-2xl text-sm leading-relaxed text-stone-600 sm:text-base">
                Sign up for a risk-free 3-day class evaluation. Our advisor maps individual recitation errors and
                proposes a specialized custom pathway.
              </p>
              <EnrollButton variant="gold" size="lg" mode="lead">Get Expert Proposal</EnrollButton>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* ============ ABOUT ============ */}
      <section id="about" className="relative scroll-mt-24 overflow-hidden bg-brand-950 py-14 text-white sm:py-20">
        <div className="container-x relative grid items-center gap-10 lg:grid-cols-2">
          <div>
            <Badge variant="gold" className="mb-4">About the Academy</Badge>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              A Kind, Compassionate Pathway toward Noble Quran Tajweed
            </h2>
            <p className="mt-5 leading-relaxed text-brand-100/85">
              At Syed Foundation Academy, we establish a warm, encouraging environment connecting families across the
              Gulf and Australia with highly certified, authorized expert educators — from the comfort of home.
            </p>
            <p className="mt-4 leading-relaxed text-brand-100/85">
              We appreciate that every student is unique and advances at their own natural speed. Our live classes are
              conducted as supportive, friendly dialogs rather than stressful examinations. We seamlessly fuse classic
              Arabic spelling (Noorani Qaida) rules with interactive video platforms, ensuring your children read the
              verses with absolute beauty, correct pronunciation, and deep admiration.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {[
              { icon: Target, title: "Perfect Makharij Accuracy", text: "Focusing closely on native tongue and throat positions so children learn correct letter origins." },
              { icon: HeartHandshake, title: "Patient & Caring Tutors", text: "Gentle, encouraging certified teachers who make every student feel comfortable and confident." },
              { icon: Users, title: "1-on-1 Live Personalized Space", text: "A dedicated interactive atmosphere where every lesson revolves around one student." },
              { icon: ShieldCheck, title: "Verified & Certified Tutors", text: "Every teaching credential is audited, verified and certified annually for authenticity." },
            ].map((f) => (
              <div key={f.title} className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur transition hover:bg-white/10">
                <f.icon className="h-7 w-7 text-gold-400" />
                <h3 className="mt-3 font-bold">{f.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-brand-100/75">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 3-STEP PROCESS ============ */}
      <section className="py-10 sm:py-14">
        <div className="container-x">
          <Reveal>
            <SectionHeading
            eyebrow="The Simplest Process"
            title="Begin Your Path in 3 Elegant Steps"
            />
          </Reveal>
          <div className="relative mt-12 grid gap-6 md:grid-cols-3">
            <div className="absolute left-0 right-0 top-10 hidden h-0.5 bg-gradient-to-r from-transparent via-brand-200 to-transparent md:block" aria-hidden="true" />
            {[
              { n: "01", icon: ClipboardList, title: "Book a Free Trial", text: "Fill out our simple inquiry form. Our scheduling coordinator will reach out directly on WhatsApp to coordinate a convenient time." },
              { n: "02", icon: UserCheck, title: "Meet Your Tutor", text: "Connect live with a certified expert tutor. We assess the learner's level and suggest a customized curriculum path." },
              { n: "03", icon: CalendarClock, title: "Begin Quran Classes", text: "Lock in your weekly class slots and join highly interactive 1-on-1 virtual sessions. Watch your family's Tajweed skills rise." },
            ].map((s) => (
              <Card key={s.n} className="relative p-6 text-center sm:p-8">
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-700 text-gold-400 shadow-card">
                  <s.icon className="h-8 w-8" />
                </span>
                <span className="mt-4 block text-xs font-extrabold tracking-[0.3em] text-gold-600">{s.n}</span>
                <h3 className="mt-1 text-xl font-extrabold text-brand-950">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">{s.text}</p>
              </Card>
            ))}
          </div>
          <div className="mt-10 text-center">
            <EnrollButton size="lg">Schedule 3-Day Free Trial Now</EnrollButton>
          </div>
        </div>
      </section>

      {/* ============ WHY US ============ */}
      <section id="why-us" className="relative scroll-mt-24 overflow-hidden bg-brand-50/60 py-10 sm:py-14">
        <div className="container-x relative">
          <Reveal>
            <SectionHeading
            eyebrow="Academy Advancements"
            title="Why Hundreds of Worldwide Families Empower Their Kids via Syed Foundation Academy"
            subtitle="Our academy prioritizes professional teacher evaluations, scheduling convenience, verified certifications, and interactive spaces designed for success."
            />
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: GraduationCap, title: "Certified Expert Tutors", text: "Learn from highly qualified, certified educators who graduated from prestigious Islamic institutions and hold verified academic credentials." },
              { icon: Video, title: "Live 1-on-1 Sessions", text: "Get focused attention with personal classes customized around your learning speed, unique strengths, and continuous educational goals." },
              { icon: Clock, title: "Flexible Scheduling 24/7", text: "Pick your preferred days and timings. Change or reschedule classes to coordinate elegantly with busy school, work, or family schedules." },
              { icon: Users, title: "Certified Quran Teachers", text: "Learn from experienced, verified Quran tutors dedicated to your progress and comfort." },
              { icon: Wallet, title: "Affordable & High Quality", text: "No hidden registration fees or long commitments. Transparent, competitive packages structured to keep online Quran studies accessible to everyone." },
              { icon: ClipboardList, title: "Personalized Study Plans", text: "We craft structured, customized learning pathways designed for individual student goals, ensuring comfort, optimal progress, and deep retention." },
            ].map((f) => (
              <Card key={f.title} className="p-6 transition hover:-translate-y-1 hover:shadow-soft">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-100 text-brand-700">
                  <f.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 font-bold text-brand-950">{f.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-stone-600">{f.text}</p>
              </Card>
            ))}
          </div>
          <p className="mx-auto mt-8 flex max-w-3xl items-start justify-center gap-2 text-center text-sm text-stone-600">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
            Rest assured: every teaching credential is audited, verified, and certified annually to guarantee perfect authenticity.
          </p>
        </div>
      </section>

      {/* ============ MEET OUR TEACHERS ============ */}
      <section className="py-10 sm:py-14">
        <div className="container-x">
          <Reveal>
            <SectionHeading
            eyebrow="Learn From The Best"
            title="Learn from Certified Specialists"
            subtitle="Every tutor is hand-picked, background-verified, and certified — here are the kinds of specialists who will teach you and your family."
            />
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: Mic, role: "Qari", focus: "Tajweed & Qira'at Specialist", points: ["Ijazah-certified in Hafs recitation", "10+ years teaching experience", "Makharij & Sifaat mastery"] },
              { icon: BookMarked, role: "Hafiz", focus: "Hifz Program Lead", points: ["Completed Quran memorization", "Structured Sabaq revision system", "Tracks every student's progress"] },
              { icon: Languages, role: "Mentor", focus: "Islamic Foundations Guide", points: ["Salah, Duas & Seerah for kids", "Fluent English, Urdu & Arabic", "New-Muslim friendly teaching"] },
            ].map((t, i) => (
              <Reveal key={t.role} delay={Math.min(i * 0.08, 0.32)}>
              <Card className="flex h-full flex-col p-6 text-center card-lift">
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-700 text-gold-400">
                  <t.icon className="h-8 w-8" />
                </span>
                <p className="mt-4 text-xs font-extrabold uppercase tracking-[0.2em] text-gold-600">{t.role}</p>
                <h3 className="mt-1 font-bold text-brand-950">{t.focus}</h3>
                <ul className="mt-4 space-y-2 text-left">
                  {t.points.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-xs leading-relaxed text-stone-600">
                      <Award className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-600" />
                      {p}
                    </li>
                  ))}
                </ul>
              </Card>
              </Reveal>
            ))}
          </div>
          <p className="mx-auto mt-8 flex max-w-2xl items-start justify-center gap-2 text-center text-sm text-stone-600">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
            Every teacher is background-verified and certified — your family's safety and comfort come first.
          </p>
        </div>
      </section>

      {/* ============ STATS ============ */}
      <section className="relative overflow-hidden bg-gradient-to-r from-brand-900 via-brand-800 to-brand-900 py-8 sm:py-12">
        <div className="container-x relative">
          <p className="text-center text-sm font-bold uppercase tracking-[0.25em] text-gold-400">
            Credibility &amp; Experience
          </p>
          <h2 className="mx-auto mt-2 max-w-2xl text-center text-2xl font-extrabold text-white sm:text-3xl">
            An International Academy Built on Trust &amp; Devotion
          </h2>
          <div className="mx-auto mt-10 grid max-w-5xl grid-cols-2 gap-6 text-center lg:grid-cols-4">
            {[
              { target: 6, suffix: "+", label: "Years Experience", sub: "Six years of dedicated Islamic and Qur'anic teaching for families across the Gulf, US and Australia." },
              { target: 500, suffix: "+", label: "Classes Completed", sub: "Live one-on-one sessions delivered by certified tutors — one student at a time." },
              { target: 96, suffix: "%", label: "Student Satisfaction", sub: "Families who stay with us, renew their plans and recommend us to others." },
              { target: 100, suffix: "%", label: "Certified Educators", sub: "Every instructor holds a legitimate degree, Hifz certificate or verified teaching credential." },
            ].map((s) => (
              <div key={s.label} className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur sm:p-6">
                <p className="text-3xl font-extrabold text-gold-400 sm:text-4xl">
                  <Counter target={s.target} suffix={s.suffix} />
                </p>
                <p className="mt-1.5 text-sm font-bold text-white">{s.label}</p>
                <p className="mt-1.5 hidden text-xs leading-relaxed text-brand-100/70 sm:block">{s.sub}</p>
              </div>
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-relaxed text-brand-100/80">
            <strong className="text-gold-300">100% certified recitation credentials</strong> — all our senior tutors
            hold certified credentials and authorizations from respected institutions. Your family receives authentic,
            beautifully articulated preservation classes.
          </p>
        </div>
      </section>

      {/* ============ FOUNDING FAMILIES ============ */}
      <section className="py-10 sm:py-14">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="Founding Families"
              title="Now Welcoming Our First Families in Australia & the Gulf"
              subtitle="We are opening a small number of places for founding families. Start with free trial classes, meet your teacher, and see the progress notes for yourself before you decide."
            />
          </Reveal>
          <div className="mx-auto mt-8 grid max-w-5xl gap-5 sm:grid-cols-3">
            {[
              { title: "3 Free Trial Classes", text: "No card required. Your child meets the teacher and you see how the class feels before paying anything." },
              { title: "Progress Note After Every Class", text: "Parents receive a short note after each lesson: what was covered, what improved, and what comes next." },
              { title: "Parents Welcome to Sit In", text: "Sit in on the trial class, ask questions, and choose timings that fit your family in Australia or the Gulf." },
            ].map((c) => (
              <Card key={c.title} className="h-full p-6 card-lift">
                <h3 className="text-base font-extrabold text-brand-950">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">{c.text}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ============ TESTIMONIALS ============ */}
      <section className="py-10 sm:py-14">
        <div className="container-x">
          <Reveal>
            <SectionHeading
            eyebrow="Success Stories"
            title="Hear From Our Quran Learners"
            subtitle="Discover how school children and adults are improving Arabic letter articulation and Tajweed rules at home."
            />
          </Reveal>
          <Tabs value={tab} onValueChange={setTab} className="mt-8">
            <div className="flex justify-center">
              <TabsList>
                {TESTIMONIAL_TABS.map((t) => (
                  <TabsTrigger key={t.id} value={t.id}>{t.label}</TabsTrigger>
                ))}
              </TabsList>
            </div>
            <TabsContent value={tab} className="mt-8">
              <div className="grid gap-6 md:grid-cols-2">
                {filtered.map((t, i) => (
                  <Reveal key={t.name} delay={Math.min(i * 0.08, 0.24)}>
                  <Card className="flex h-full flex-col p-6 sm:p-7 card-lift">
                    <Quote className="h-8 w-8 text-gold-400" />
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-stone-600 sm:text-[15px]">"{t.quote}"</p>
                    <div className="mt-5 flex items-center gap-3 border-t border-brand-100 pt-5">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-700 text-sm font-bold text-gold-300">
                        {t.initials}
                      </span>
                      <div>
                        <p className="text-sm font-bold text-brand-950">{t.name}</p>
                        <p className="text-xs text-stone-500">{t.role} · {t.location}</p>
                      </div>
                      <span className="ml-auto flex items-center gap-1 text-xs font-bold text-gold-600">
                        <Star className="h-3.5 w-3.5 fill-gold-400 text-gold-400" /> 5.0
                      </span>
                    </div>
                  </Card>
                  </Reveal>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* ============ ENROLLMENT ============ */}
      <section id="enroll" className="relative scroll-mt-24 overflow-hidden bg-brand-50/60 py-10 sm:py-14">
        <div className="container-x relative">
          <Reveal>
            <SectionHeading
            eyebrow="Secure Enrollment Hub"
            title="Schedule Your Free Trial Lesson"
            subtitle="Join risk-free. No credit card required. Our coordinator sets up direct class coordination on WhatsApp within 12 hours."
            />
          </Reveal>

          <div className="mx-auto mt-8 grid max-w-4xl gap-4 md:grid-cols-3">
            {[
              { icon: PhoneCall, title: "WhatsApp Coordination", text: "Our coordinator contacts you on WhatsApp immediately to set up appropriate lesson timings and dates." },
              { icon: FileCheck2, title: "Certified 3-Day Assessment", text: "Connect directly with a friendly, highly qualified, certified tutor to map spelling and recitation levels." },
              { icon: ClipboardList, title: "Custom Student Syllabus", text: "If 100% satisfied, lock in regular classes on your own flexible schedule at highly accessible sibling pricing." },
            ].map((s, i) => (
              <div key={s.title} className="rounded-2xl border border-brand-100 bg-white p-5 shadow-card">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-700 text-gold-400">
                    <s.icon className="h-5 w-5" />
                  </span>
                  <span className="text-xs font-extrabold tracking-widest text-gold-600">STEP {i + 1}</span>
                </div>
                <h3 className="mt-3 text-sm font-bold text-brand-950">{s.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-stone-600">{s.text}</p>
              </div>
            ))}
          </div>

          <div className="mx-auto mt-8 grid max-w-5xl gap-6 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <EnrollmentForm />
            </div>
            <div className="flex flex-col gap-4 lg:col-span-2">
              <Card className="bg-brand-950 text-white">
                <CardContent className="p-6">
                  <h3 className="font-bold">What happens next?</h3>
                  <ul className="mt-3 space-y-2.5 text-sm text-brand-100/85">
                    <li className="flex gap-2"><ChevronRight className="h-4 w-4 shrink-0 text-gold-400" /> Coordinator messages you on WhatsApp</li>
                    <li className="flex gap-2"><ChevronRight className="h-4 w-4 shrink-0 text-gold-400" /> Free 3-day assessment with a certified tutor</li>
                    <li className="flex gap-2"><ChevronRight className="h-4 w-4 shrink-0 text-gold-400" /> Personalized syllabus &amp; flexible schedule</li>
                  </ul>
                  <div className="mt-4 flex items-center gap-4 border-t border-white/10 pt-4 text-xs text-brand-100/70">
                    <span className="inline-flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-gold-400" /> 256-bit encryption</span>
                    <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4 text-gold-400" /> Response: under ~1 hour</span>
                  </div>
                </CardContent>
              </Card>
              <DirectChannels />
            </div>
          </div>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section id="faqs" className="scroll-mt-24 py-10 sm:py-14">
        <div className="container-x">
          <div className="mx-auto max-w-3xl">
            <Reveal>
            <SectionHeading
              eyebrow="Got Questions?"
              title="Frequently Asked Questions"
              subtitle="Find immediate answers regarding lesson formats, teacher gender options, scheduling flexibility, and billing."
              />
          </Reveal>
            <Accordion className="mt-8">
              {FAQS.map((f, i) => (
                <AccordionItem key={f.question} question={f.question} defaultOpen={i === 0}>
                  {f.answer}
                </AccordionItem>
              ))}
            </Accordion>
            <div className="mt-8 text-center">
              <p className="text-sm text-stone-600">Still have questions? Talk to our coordinator directly.</p>
              <div className="mt-4 flex flex-col justify-center gap-3 sm:flex-row">
                <a
                  href={SITE.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 text-sm font-semibold text-white shadow hover:brightness-95"
                >
                  <MessageCircle className="h-4 w-4" /> WhatsApp Us
                </a>
                <Link
                  to="/pricing"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-brand-300 px-6 text-sm font-semibold text-brand-800 transition hover:bg-brand-50"
                >
                  View Pricing Plans
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
