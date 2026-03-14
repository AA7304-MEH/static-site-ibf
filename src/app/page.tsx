"use client";
import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useInView, Variants } from "framer-motion";
import Link from "next/link";
import {
  Zap,
  Users,
  MessageSquare,
  Star,
  Github,
  Twitter,
  Linkedin,
  ArrowRight,
  ChevronRight,
  Bot
} from "lucide-react";

// ==== Particle Canvas (Kept from original for the Hero) ====
function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const particles: {
      x: number; y: number; vx: number; vy: number; radius: number; alpha: number;
    }[] = [];

    const COUNT = 80;
    for (let i = 0; i < COUNT; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 1.5 + 0.5,
        alpha: Math.random() * 0.5 + 0.2,
      });
    }

    let animId: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(0,245,212,${0.06 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0,245,212,${p.alpha})`;
        ctx.fill();

        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      }

      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />;
}

// ==== Animated Title ====
function AnimatedTitle({ text }: { text: string }) {
  const words = text.split(" ");
  const container: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.06 } },
  };
  const child: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
  };
  return (
    <motion.h1
      className="font-syne text-5xl md:text-7xl lg:text-8xl font-extrabold leading-[1.1] tracking-tight text-white mb-6"
      variants={container}
      initial="hidden"
      animate="visible"
    >
      {words.map((word, wi) => (
        <span key={wi} className="inline-block mr-3 md:mr-4">
          {word.split("").map((char, ci) => (
            <motion.span key={ci} variants={child} className="inline-block">
              {char}
            </motion.span>
          ))}
        </span>
      ))}
    </motion.h1>
  );
}

// ==== Bento Grid Components ====
const BentoBox = ({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50, scale: 0.95 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.02, y: -5 }}
      className={`glass rounded-3xl p-8 border border-white/10 hover:border-teal-DEFAULT/40 hover:shadow-glow transition-all duration-300 relative overflow-hidden group ${className}`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      <div className="relative z-10 h-full flex flex-col">{children}</div>
    </motion.div>
  );
};

// ==== Data for Testimonials ====
const testimonials = [
  { name: "Aisha K.", role: "Founder @ NeuralHub", text: "IBF found me a brilliant ML intern in 48 hours. The AI matching is uncanny." },
  { name: "Rahul M.", role: "CS Student, IIT Delhi", text: "Got placed at a stealth-mode startup within a week. The chatbot helped me prep my pitch too." },
  { name: "Sara L.", role: "Founder @ GreenScale", text: "The onboarding was the smoothest I've ever experienced. Feels like a product from the future." },
  { name: "Dev P.", role: "Design Student, NID", text: "IBF actually understood what I was looking for. Matched to a design-first startup immediately." },
];

export default function LandingPageBento() {
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.2], [0, 150]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

  return (
    <div className="relative min-h-screen bg-navy text-white overflow-x-hidden selection:bg-teal-DEFAULT/30">
      {/* ===== NAVBAR ===== */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <span className="font-syne text-2xl font-black tracking-tighter gradient-text">IBF</span>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted">
            <a href="#how" className="hover:text-teal-DEFAULT transition-colors">Platform</a>
            <a href="#bento" className="hover:text-teal-DEFAULT transition-colors">Features</a>
            <a href="#testimonials" className="hover:text-teal-DEFAULT transition-colors">Wall of Love</a>
          </div>
          <div className="flex gap-3">
            <Link href="/onboarding/founder"><button className="btn-outline text-xs py-2.5 px-5 hidden sm:block">Log In</button></Link>
            <Link href="/onboarding/student"><button className="btn-teal text-xs py-2.5 px-5">Get Started</button></Link>
          </div>
        </div>
      </nav>

      {/* ===== HERO SECTION ===== */}
      <section className="relative min-h-screen flex items-center justify-center pt-24 pb-20 overflow-hidden">
        <ParticleCanvas />
        
        {/* Massive background core glows */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-teal-DEFAULT/10 rounded-full blur-[120px] pointer-events-none -z-10" />
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-amber-DEFAULT/10 rounded-full blur-[100px] pointer-events-none -z-10" />

        <motion.div 
          style={{ y: heroY, opacity: heroOpacity }}
          className="relative z-10 max-w-5xl mx-auto px-6 text-center mt-10"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="inline-flex items-center gap-2 glass-teal rounded-full px-5 py-2 text-teal-DEFAULT text-sm font-bold mb-8 border border-teal-DEFAULT/30 shadow-[0_0_20px_rgba(0,245,212,0.2)]"
          >
            <SparklesIcon /> Next-Gen Startup Matching
          </motion.div>

          <AnimatedTitle text="Where Visionaries Meet Prodigies" />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="text-muted text-xl md:text-2xl leading-relaxed max-w-2xl mx-auto font-light mb-12"
          >
            The world&apos;s first platform utilizing AI contextual matching to connect elite student talent with high-growth startup founders.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="flex flex-col sm:flex-row gap-5 justify-center items-center"
          >
            <Link href="/onboarding/founder" className="w-full sm:w-auto">
              <button className="btn-teal w-full sm:w-auto text-lg py-4 px-8 flex items-center justify-center gap-3 group">
                I&apos;m a Founder <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
            <Link href="/onboarding/student" className="w-full sm:w-auto">
              <button className="btn-amber w-full sm:w-auto text-lg py-4 px-8 flex items-center justify-center gap-3 group">
                I&apos;m a Student <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* ===== BENTO GRID SECTION ===== */}
      <section id="bento" className="py-32 relative z-20 bg-navy">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="font-syne text-5xl font-bold mb-5">Built for Scale & Speed</h2>
            <p className="text-muted text-lg max-w-xl mx-auto">Everything you need to hire, onboard, and build incredibly fast, powered by our custom RAG engine.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[340px]">
            {/* Bento 1: Large Span-2 - AI Matching */}
            <BentoBox className="md:col-span-2 overflow-hidden" delay={0.1}>
              <div className="flex flex-col md:flex-row h-full">
                <div className="flex-1 flex flex-col justify-center pr-8 z-10">
                  <div className="w-12 h-12 rounded-2xl bg-teal-glow text-teal-DEFAULT flex items-center justify-center mb-6">
                    <Zap className="w-6 h-6" />
                  </div>
                  <h3 className="font-syne text-3xl font-bold mb-3">Hyper-Accurate AI Matching</h3>
                  <p className="text-muted leading-relaxed">Gemini 1.5 powers our multidimensional compatibility scoring. We don&apos;t just match skills; we match culture, pace, and ambition.</p>
                </div>
                {/* Visual Mockup inside the bento */}
                <div className="flex-1 relative mt-8 md:mt-0 flex items-center justify-center">
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-teal-DEFAULT/20 rounded-full blur-3xl pointer-events-none" />
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="relative w-48 h-48 rounded-full border-2 border-dashed border-teal-DEFAULT/30 flex items-center justify-center"
                  >
                    <div className="absolute inset-2 rounded-full border border-amber-DEFAULT/20 border-t-amber-DEFAULT animate-spin" style={{ animationDuration: '3s' }} />
                  </motion.div>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                    <span className="text-5xl font-syne font-black text-teal-DEFAULT drop-shadow-[0_0_15px_rgba(45,212,191,0.5)]">98%</span>
                    <p className="text-xs text-white font-bold uppercase tracking-widest mt-1">Match Rate</p>
                  </div>
                </div>
              </div>
            </BentoBox>

            {/* Bento 2: Chatbot */}
            <BentoBox delay={0.2}>
              <div className="w-12 h-12 rounded-2xl bg-amber-glow text-amber-DEFAULT flex items-center justify-center mb-6">
                <MessageSquare className="w-6 h-6" />
              </div>
              <h3 className="font-syne text-2xl font-bold mb-3">Contextual AI Coach</h3>
              <p className="text-muted text-sm mb-6">Your personal RAG-powered chatbot knows your exact profile, goals, and history.</p>
              
              <div className="glass-teal p-3 rounded-xl border border-teal-DEFAULT/20">
                <div className="flex items-center gap-2 mb-2">
                  <Bot className="w-4 h-4 text-teal-DEFAULT" /> <span className="text-xs font-bold text-white">IBF Advisor</span>
                </div>
                <p className="text-xs text-muted">&quot;Based on your seed stage, I highly recommend looking at students with full-stack React experience.&quot;</p>
              </div>
            </BentoBox>

            {/* Bento 3: Smart Onboarding */}
            <BentoBox delay={0.3}>
              <div className="h-full flex flex-col justify-end">
                <div className="w-12 h-12 rounded-2xl bg-teal-glow text-teal-DEFAULT flex items-center justify-center mb-6">
                  <Users className="w-6 h-6" />
                </div>
                <h3 className="font-syne text-2xl font-bold mb-3">Conversational Onboarding</h3>
                <p className="text-muted text-sm">No boring forms. Our 5-step interactive chat gathers deep context effortlessly to build your unique vector profile.</p>
              </div>
            </BentoBox>

            {/* Bento 4: Progress / Timeline Span-2 */}
            <BentoBox className="md:col-span-2 overflow-hidden" delay={0.4}>
              <div className="flex flex-col md:flex-row h-full gap-8">
                <div className="flex-1 flex flex-col justify-center">
                  <h3 className="font-syne text-3xl font-bold mb-3">Track Milestones</h3>
                  <p className="text-muted leading-relaxed">Once matched, our platform provides a shared dashboard to track internship progress, weekly goals, and equity vesting schedules automatically.</p>
                </div>
                <div className="flex-1 flex flex-col justify-center space-y-4 pr-4">
                  {[
                    { title: "Onboarding Week", status: "Done", color: "teal" },
                    { title: "Core Feature Dev", status: "In Progress", color: "amber" },
                    { title: "MVP Launch", status: "Upcoming", color: "navy" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <div className={`w-3 h-3 rounded-full bg-${item.color}-DEFAULT shadow-[0_0_10px_currentColor]`} />
                      <div className="flex-1 glass p-3 rounded-lg border border-white/5 flex justify-between items-center">
                        <span className="text-sm font-bold">{item.title}</span>
                        <span className={`text-[10px] uppercase font-bold text-${item.color}-DEFAULT`}>{item.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </BentoBox>
          </div>
        </div>
      </section>

      {/* ===== INFINITE SCROLL TESTIMONIALS ===== */}
      <section id="testimonials" className="py-32 bg-navy border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 mb-16 text-center">
          <h2 className="font-syne text-4xl font-bold">Trusted by Thousands</h2>
        </div>
        <div className="relative flex overflow-x-hidden">
          <div className="animate-marquee whitespace-nowrap flex items-center gap-6 py-4">
            {[...testimonials, ...testimonials, ...testimonials].map((t, i) => (
              <div key={i} className="glass rounded-2xl p-8 w-[400px] flex-shrink-0 border border-white/5 hover:border-teal-DEFAULT/20 transition-colors">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, si) => <Star key={si} className="w-4 h-4 fill-amber-DEFAULT text-amber-DEFAULT" />)}
                </div>
                <p className="text-muted text-base leading-relaxed mb-6 whitespace-normal h-20">&quot;{t.text}&quot;</p>
                <div className="flex items-center gap-3 border-t border-white/5 pt-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-DEFAULT to-teal-dim flex items-center justify-center text-navy font-bold text-sm">
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="text-white text-sm font-bold">{t.name}</p>
                    <p className="text-muted text-xs">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {/* Gradient Edges */}
          <div className="absolute top-0 bottom-0 left-0 w-32 bg-gradient-to-r from-navy to-transparent z-10" />
          <div className="absolute top-0 bottom-0 right-0 w-32 bg-gradient-to-l from-navy to-transparent z-10" />
        </div>
      </section>

      {/* ===== CTA FOOTER ===== */}
      <footer className="relative bg-navy pt-32 pb-16 overflow-hidden border-t border-white/5">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] bg-teal-DEFAULT/5 rounded-t-[100%] blur-3xl pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="font-syne text-5xl md:text-7xl font-black mb-8">Begin Your Journey</h2>
          <div className="flex flex-col sm:flex-row gap-5 justify-center items-center mb-32">
            <Link href="/onboarding/founder"><button className="btn-teal py-4 px-10 text-lg">Post a Role</button></Link>
            <Link href="/onboarding/student"><button className="btn-amber py-4 px-10 text-lg">Find a Startup</button></Link>
          </div>
          
          <div className="flex flex-col md:flex-row items-center justify-between border-t border-white/10 pt-8 gap-4">
            <span className="font-syne text-xl font-bold gradient-text">IBF</span>
            <p className="text-muted text-sm px-4 text-center">© 2026 IBF. Engineered with Next.js 14 & Framer Motion.</p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 glass rounded-full flex items-center justify-center text-white hover:text-teal-DEFAULT hover:border-teal-DEFAULT/50 transition-all"><Github className="w-4 h-4" /></a>
              <a href="#" className="w-10 h-10 glass rounded-full flex items-center justify-center text-white hover:text-teal-DEFAULT hover:border-teal-DEFAULT/50 transition-all"><Twitter className="w-4 h-4" /></a>
              <a href="#" className="w-10 h-10 glass rounded-full flex items-center justify-center text-white hover:text-teal-DEFAULT hover:border-teal-DEFAULT/50 transition-all"><Linkedin className="w-4 h-4" /></a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function SparklesIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M10 1L12.5 7.5L19 10L12.5 12.5L10 19L7.5 12.5L1 10L7.5 7.5L10 1Z" fill="currentColor" />
      <path d="M19 17L19.5 19.5L22 20L19.5 20.5L19 23L18.5 20.5L16 20L18.5 19.5L19 17Z" fill="currentColor" />
      <path d="M20 3L20.5 4.5L22 5L20.5 5.5L20 7L19.5 5.5L18 5L19.5 4.5L20 3Z" fill="currentColor" />
    </svg>
  );
}
