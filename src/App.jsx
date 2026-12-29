import { useEffect, useState } from "react";
import Lenis from "lenis";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Award,
  Trophy,
  GraduationCap,
  X,
  ArrowUpRight,
  Sparkles,
  Plane,
  ChevronLeft,
  ChevronRight,
  Images,
} from "lucide-react";
import { portfolioData } from "./data/portfolio";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function App() {
  const [selectedModal, setSelectedModal] = useState(null);
  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const [showIntro, setShowIntro] = useState(true);
  const [flyById, setFlyById] = useState(null);
  const [altitude, setAltitude] = useState(0);

  // Trigger a sleek jet fly-across animation
  const triggerFlyBy = () => {
    setFlyById(Date.now());
    setTimeout(() => setFlyById(null), 1100);
  };

  const openModal = ({ title, subtitle, description, images }) => {
    triggerFlyBy();
    setSelectedModal({ title, subtitle, description, images });
    setActiveImgIndex(0);
  };

  useEffect(() => {
    const timer = setTimeout(() => setShowIntro(false), 2100);
    return () => clearTimeout(timer);
  }, []);

  // Scroll-linked Neon Blue Gradient + Altitude Counter
  const { scrollYProgress } = useScroll();
  const glowY = useTransform(scrollYProgress, [0, 1], ["-10%", "75%"]);
  const glowX = useTransform(scrollYProgress, [0, 0.5, 1], ["10%", "70%", "20%"]);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.16, 0.28, 0.22]);

  useEffect(() => {
    return scrollYProgress.on("change", (latest) => {
      setAltitude(Math.round(latest * 35000));
    });
  }, [scrollYProgress]);

  // Fast Small Mouse-Following Shadow
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);
  const smoothX = useSpring(mouseX, { damping: 35, stiffness: 900, mass: 0.2 });
  const smoothY = useSpring(mouseY, { damping: 35, stiffness: 900, mass: 0.2 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.2, smoothWheel: true });
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  const handleNextImg = () => {
    if (!selectedModal) return;
    setActiveImgIndex((prev) => (prev + 1) % selectedModal.images.length);
  };

  const handlePrevImg = () => {
    if (!selectedModal) return;
    setActiveImgIndex(
      (prev) => (prev - 1 + selectedModal.images.length) % selectedModal.images.length
    );
  };

  return (
    <div className="min-h-screen bg-[#05070d] text-white selection:bg-[#00f0ff]/30 selection:text-white overflow-x-clip">
      {/* Aeronautical Opening Intro */}
      <AnimatePresence>
        {showIntro && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.55, ease: "easeInOut" } }}
            className="fixed inset-0 z-[100] bg-[#05070d] flex flex-col items-center justify-center px-6"
          >
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1.15, opacity: [0, 0.25, 0] }}
              transition={{ duration: 1.8, ease: "easeOut" }}
              className="absolute w-64 h-64 rounded-full border border-[#00f0ff]/40 pointer-events-none"
            />
            <div className="relative w-72 sm:w-96 h-12 flex items-center mb-6 overflow-hidden">
              <div className="w-full h-[1px] bg-white/15" />
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: "left" }}
                className="absolute left-0 right-0 h-[2px] bg-neon-blue"
              />
              <motion.div
                initial={{ x: "-10%" }}
                animate={{ x: "105%" }}
                transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                className="absolute left-0 right-0 flex items-center text-[#00f0ff]"
              >
                <Plane className="w-6 h-6 rotate-45 drop-shadow-[0_0_10px_#00f0ff]" />
              </motion.div>
            </div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="font-mono text-[11px] uppercase tracking-[0.35em] text-[#00f0ff] mb-2"
            >
              Aeronautical Engineering
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="font-display text-2xl sm:text-3xl font-bold text-white tracking-wide"
            >
              {portfolioData.name}
            </motion.h1>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Airplane Fly-Through Effect on Photo Click */}
      <AnimatePresence>
        {flyById && (
          <motion.div
            key={flyById}
            initial={{ x: "-15vw", y: "85vh", opacity: 0, scale: 0.8 }}
            animate={{ x: "115vw", y: "-10vh", opacity: [0, 1, 1, 0], scale: 1.15 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.95, ease: [0.25, 0.8, 0.25, 1] }}
            className="fixed top-0 left-0 z-[90] pointer-events-none flex items-center"
          >
            {/* Glowing Contrail */}
            <div className="w-40 sm:w-56 h-[2px] -mr-2 bg-gradient-to-l from-[#00f0ff] via-[#3b82f6]/60 to-transparent -rotate-[32deg] origin-right blur-[0.5px]" />
            <Plane className="w-8 h-8 text-[#00f0ff] rotate-[13deg] drop-shadow-[0_0_16px_#00f0ff]" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Live Altitude Scroll Indicator */}
      <div className="fixed bottom-5 right-5 z-30 hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#090d16]/85 border border-sky-400/25 backdrop-blur-md font-mono text-[11px] text-sky-300 shadow-[0_0_20px_rgba(0,240,255,0.1)]">
        <Plane className="w-3.5 h-3.5 text-[#00f0ff] -rotate-45" />
        <span>ALT</span>
        <span className="text-white font-semibold tabular-nums">
          {altitude.toLocaleString()} FT
        </span>
      </div>

      {/* Small Fast Mouse-Following Shadow */}
      <motion.div
        style={{
          x: smoothX,
          y: smoothY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        className="fixed top-0 left-0 w-16 h-16 rounded-full bg-[#00f0ff]/18 blur-xl pointer-events-none z-0 hidden md:block"
      />

      {/* Scroll-driven slow moving Neon Blue background glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <motion.div
          style={{ top: glowY, left: glowX, opacity: glowOpacity }}
          className="absolute w-[620px] h-[620px] rounded-full bg-gradient-to-br from-[#00f0ff] via-[#2563eb] to-[#1d4ed8] blur-[150px]"
        />
        <div className="absolute bottom-0 right-0 w-[420px] h-[420px] rounded-full bg-[#0284c7]/10 blur-[140px]" />
      </div>

      {/* Top Scroll Progress Bar */}
      <motion.div
        style={{ scaleX: scrollYProgress, transformOrigin: "0%" }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-neon-blue z-50"
      />

      {/* Navbar */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-[#05070d]/80 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#about" className="font-display font-bold text-lg tracking-wide text-neon-blue">
            Fousana.
          </a>
          <nav className="hidden md:flex items-center gap-6 text-[11px] font-mono uppercase tracking-widest text-zinc-200">
            <a href="#about" className="hover:text-[#00f0ff] transition-colors">About</a>
            <a href="#work" className="hover:text-[#00f0ff] transition-colors">Projects</a>
            <a href="#skills" className="hover:text-[#00f0ff] transition-colors">Skills</a>
            <a href="#achievements" className="hover:text-[#00f0ff] transition-colors">Awards</a>
            <a href="#certificates" className="hover:text-[#00f0ff] transition-colors">Certificates</a>
            <a href="#contact" className="hover:text-[#00f0ff] transition-colors">Contact</a>
          </nav>
        </div>
      </header>

      <main className="relative z-10 max-w-6xl mx-auto px-6">
        {/* 1. ABOUT ME + PHOTO ON THE SIDE */}
        <section id="about" className="min-h-[85vh] py-16 md:py-24 grid md:grid-cols-12 gap-12 items-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="md:col-span-7 space-y-6"
          >
            <span className="inline-flex items-center gap-2 font-mono text-[10px] sm:text-xs uppercase tracking-[0.12em] sm:tracking-[0.18em] text-[#00f0ff] bg-[#00f0ff]/10 border border-[#00f0ff]/30 px-3.5 py-1.5 rounded-xl sm:rounded-full max-w-full leading-relaxed">
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span className="text-left">{portfolioData.role}</span>
            </span>
            <h1 className="font-display text-4xl sm:text-6xl font-extrabold leading-[1.08] tracking-tight text-white">
              Hello, I&apos;m <br />
              <span className="text-neon-blue">{portfolioData.name}</span>
            </h1>
            <p className="text-zinc-200 text-base sm:text-lg leading-relaxed max-w-xl">
              {portfolioData.about}
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <a
                href="#work"
                className="bg-neon-blue text-[#05070d] font-bold text-sm px-6 py-3 rounded-full hover:opacity-90 transition-opacity shadow-[0_0_25px_rgba(0,240,255,0.25)]"
              >
                Explore Projects &amp; Workshops
              </a>
              <a
                href="#contact"
                className="border border-sky-400/40 text-white font-medium text-sm px-6 py-3 rounded-full hover:border-[#00f0ff] hover:text-[#00f0ff] transition-colors"
              >
                Contact Me
              </a>
            </div>
          </motion.div>

          {/* Profile Photo Side (Click to trigger airplane fly-through!) */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.2}
            className="md:col-span-5 flex flex-col items-center md:items-end gap-3"
          >
            <motion.div
              whileHover={{ scale: 1.03, rotate: 0.6 }}
              whileTap={{ scale: 0.97 }}
              onClick={triggerFlyBy}
              className="relative p-[2px] rounded-3xl bg-neon-blue shadow-[0_0_55px_rgba(37,99,235,0.3)] cursor-pointer group"
            >
              <div className="bg-[#090d16] rounded-[22px] overflow-hidden w-72 h-80 sm:w-80 sm:h-96">
                <img
                  src={portfolioData.profileImage}
                  alt={portfolioData.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </motion.div>
          </motion.div>
        </section>

        {/* 2. PROJECTS & WORKSHOPS GALLERY */}
        <section id="work" className="py-20 border-t border-white/10">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mb-12"
          >
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38bdf8] mb-2">
              01 / Projects &amp; Leadership
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
              What I&apos;ve Built &amp; <span className="text-neon-blue">Led</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
            {portfolioData.activities.map((item, idx) => (
              <motion.article
                key={item.id}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                custom={idx * 0.06}
                whileHover={{ y: -4 }}
                onClick={() =>
                  openModal({
                    title: item.title,
                    subtitle: item.date,
                    description: item.description,
                    images: [item.image],
                  })
                }
                className="neon-card rounded-xl sm:rounded-2xl overflow-hidden flex flex-col group cursor-pointer"
              >
                <div className="h-28 sm:h-48 overflow-hidden relative">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#05070d]/90 via-transparent to-transparent" />
                  <span className="absolute bottom-2 left-2 sm:bottom-3 sm:left-3 font-mono text-[9px] sm:text-[11px] bg-black/75 backdrop-blur-sm border border-sky-400/30 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full text-[#00f0ff]">
                    {item.date}
                  </span>
                </div>
                <div className="p-3 sm:p-5 flex-1 flex flex-col">
                  <h3 className="font-display font-bold text-xs sm:text-lg mb-1 sm:mb-2 leading-snug text-white">
                    {item.title}
                  </h3>
                  <p className="text-zinc-300 text-[11px] sm:text-sm leading-relaxed line-clamp-3 sm:line-clamp-none">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* 3. SKILLS */}
        <section id="skills" className="py-20 border-t border-white/10">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mb-10"
          >
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#00f0ff] mb-2">
              02 / Capabilities
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
              Technical <span className="text-neon-blue">Skills</span>
            </h2>
          </motion.div>

          <div className="flex flex-wrap gap-3 mb-8">
            {portfolioData.skills.map((skill, idx) => (
              <motion.span
                key={skill}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                custom={idx * 0.03}
                className="neon-card px-5 py-2.5 rounded-full text-sm font-medium text-white hover:-translate-y-0.5 cursor-default"
              >
                {skill}
              </motion.span>
            ))}
          </div>

          <p className="font-mono text-xs uppercase tracking-widest text-zinc-300 mb-3">Languages</p>
          <div className="flex flex-wrap gap-2.5">
            {portfolioData.languages.map((lang) => (
              <span
                key={lang}
                className="text-xs font-mono px-3.5 py-1.5 rounded-full bg-sky-500/15 border border-sky-400/30 text-sky-200"
              >
                {lang}
              </span>
            ))}
          </div>
        </section>

        {/* 4. ACHIEVEMENTS */}
        <section id="achievements" className="py-20 border-t border-white/10">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mb-10"
          >
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38bdf8] mb-2">
              03 / Honors
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
              Key <span className="text-neon-blue">Achievements</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {portfolioData.achievements.map((item, idx) => (
              <motion.div
                key={item.id}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                custom={idx * 0.08}
                whileHover={{ y: -4 }}
                onClick={() =>
                  openModal({
                    title: item.title,
                    subtitle: item.org,
                    description: item.desc,
                    images: item.images || [],
                  })
                }
                className="neon-card rounded-2xl p-6 flex flex-col justify-between gap-4 cursor-pointer group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-sky-500/15 border border-sky-400/30 flex items-center justify-center text-[#00f0ff]">
                      <Trophy className="w-5 h-5" />
                    </div>
                    {item.images && item.images.length > 0 && (
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#00f0ff] bg-[#00f0ff]/10 border border-[#00f0ff]/25 px-2.5 py-1 rounded-full">
                        <Images className="w-3 h-3" />
                        {item.images.length} Photos
                      </span>
                    )}
                  </div>
                  <h3 className="font-display font-bold text-lg leading-snug text-white group-hover:text-[#00f0ff] transition-colors">
                    {item.title}
                  </h3>
                  <p className="font-mono text-xs text-sky-300">{item.org}</p>
                  <p className="text-zinc-300 text-sm leading-relaxed">{item.desc}</p>
                </div>
                <span className="text-xs font-mono uppercase tracking-wider text-sky-300/80 group-hover:text-[#00f0ff] inline-flex items-center gap-1 pt-2 border-t border-white/10">
                  View Photos &amp; Details <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 5. CERTIFICATES & EDUCATION */}
        <section id="certificates" className="py-20 border-t border-white/10">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mb-10"
          >
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#00f0ff] mb-2">
              04 / Credentials
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
              <span className="text-neon-blue">Certificates</span> &amp; Education
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {portfolioData.certificates.map((cert, idx) => (
              <motion.div
                key={cert.id}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                custom={idx * 0.06}
                whileHover={{ y: -4 }}
                onClick={() =>
                  cert.image &&
                  openModal({
                    title: cert.title,
                    subtitle: cert.year,
                    description: cert.issuer,
                    images: [cert.image],
                  })
                }
                className={`neon-card rounded-2xl p-6 flex flex-col justify-between gap-4 ${
                  cert.image ? "cursor-pointer group" : ""
                }`}
              >
                <div className="space-y-2">
                  <Award className="w-5 h-5 text-[#00f0ff]" />
                  <h3 className="font-display font-bold text-base leading-snug text-white group-hover:text-[#00f0ff] transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-zinc-300 text-xs leading-relaxed">{cert.issuer}</p>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-white/10">
                  <span className="font-mono text-xs text-sky-300">{cert.year}</span>
                  {cert.image && (
                    <span className="text-xs font-mono text-[#00f0ff] group-hover:underline">
                      View Certificate
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {portfolioData.education.map((edu, idx) => (
              <div key={idx} className="neon-card rounded-2xl p-5 flex items-start gap-4">
                <div className="p-2.5 rounded-xl bg-sky-500/15 border border-sky-400/25 text-[#00f0ff]">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-white">{edu.degree}</h4>
                  <p className="text-zinc-300 text-xs mt-0.5">{edu.school}</p>
                  <p className="font-mono text-xs text-sky-300 mt-1">
                    {edu.period} • {edu.score}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 6. CONTACT */}
        <section id="contact" className="py-24 border-t border-white/10">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="neon-card rounded-3xl p-8 sm:p-12 text-center max-w-3xl mx-auto"
          >
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#00f0ff] mb-3">
              05 / Contact
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4 text-white">
              Let&apos;s <span className="text-neon-blue">Connect</span>
            </h2>
            <p className="text-zinc-300 text-sm sm:text-base mb-8 max-w-md mx-auto">
              Open to aeronautical engineering opportunities, research collaborations, and workshops.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 mb-8 text-sm">
              <a
                href={`mailto:${portfolioData.contact.email}`}
                className="inline-flex items-center gap-2 bg-neon-blue text-[#05070d] font-bold px-6 py-3 rounded-full hover:opacity-90 transition-opacity"
              >
                <Mail className="w-4 h-4" />
                {portfolioData.contact.email}
              </a>
              <a
                href={`tel:${portfolioData.contact.phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-2 border border-sky-400/40 text-white px-5 py-3 rounded-full hover:border-[#00f0ff] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#00f0ff]" />
                {portfolioData.contact.phone}
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-mono uppercase tracking-widest text-zinc-200">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-sky-300" />
                {portfolioData.contact.location}
              </span>
              <a
                href={portfolioData.contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[#00f0ff] hover:underline"
              >
                LinkedIn <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        </section>
      </main>

      <footer className="text-center py-8 text-xs font-mono text-zinc-400 border-t border-white/10">
        © {new Date().getFullYear()} {portfolioData.name}
      </footer>

      {/* Blurred Background Gallery & Details Modal */}
      <AnimatePresence>
        {selectedModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedModal(null)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full bg-[#090d16]/95 border border-sky-400/30 rounded-3xl overflow-hidden shadow-[0_0_60px_rgba(0,240,255,0.15)] max-h-[90vh] flex flex-col"
            >
              <div className="flex items-start justify-between gap-4 px-6 py-4 border-b border-white/10">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-[#00f0ff]">
                    {selectedModal.subtitle}
                  </p>
                  <h3 className="font-display font-bold text-lg sm:text-xl text-white mt-0.5">
                    {selectedModal.title}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedModal(null)}
                  className="p-2 rounded-full bg-white/5 text-zinc-300 hover:text-white hover:bg-white/10 cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="overflow-y-auto p-6 space-y-5">
                {selectedModal.images.length > 0 && (
                  <div className="space-y-3">
                    <div className="relative rounded-2xl overflow-hidden bg-black/60 border border-white/10 flex items-center justify-center h-64 sm:h-80">
                      <img
                        src={selectedModal.images[activeImgIndex]}
                        alt={`${selectedModal.title} ${activeImgIndex + 1}`}
                        className="w-full h-full object-contain"
                      />

                      {selectedModal.images.length > 1 && (
                        <>
                          <button
                            onClick={handlePrevImg}
                            className="absolute left-3 p-2 rounded-full bg-black/70 border border-white/15 text-white hover:border-[#00f0ff] cursor-pointer"
                          >
                            <ChevronLeft className="w-5 h-5" />
                          </button>
                          <button
                            onClick={handleNextImg}
                            className="absolute right-3 p-2 rounded-full bg-black/70 border border-white/15 text-white hover:border-[#00f0ff] cursor-pointer"
                          >
                            <ChevronRight className="w-5 h-5" />
                          </button>
                          <span className="absolute bottom-3 right-3 font-mono text-[11px] bg-black/75 border border-white/15 px-2.5 py-1 rounded-full text-zinc-200">
                            {activeImgIndex + 1} / {selectedModal.images.length}
                          </span>
                        </>
                      )}
                    </div>

                    {selectedModal.images.length > 1 && (
                      <div className="flex gap-2.5 overflow-x-auto pb-1">
                        {selectedModal.images.map((img, i) => (
                          <button
                            key={i}
                            onClick={() => setActiveImgIndex(i)}
                            className={`w-16 h-16 rounded-xl overflow-hidden border-2 shrink-0 cursor-pointer transition-all ${
                              i === activeImgIndex
                                ? "border-[#00f0ff] opacity-100"
                                : "border-white/10 opacity-50 hover:opacity-80"
                            }`}
                          >
                            <img src={img} alt="" className="w-full h-full object-cover" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                <p className="text-zinc-200 text-sm sm:text-base leading-relaxed">
                  {selectedModal.description}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}