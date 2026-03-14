"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useStudentStore } from "@/store/studentStore";
import { ChevronRight, ChevronLeft, Check, X, Plus } from "lucide-react";

const TOTAL_STEPS = 5;

// ==== Tag Input ====
function TagInput({ tags, setTags, placeholder }: { tags: string[]; setTags: (t: string[]) => void; placeholder: string }) {
  const [input, setInput] = useState("");
  const add = () => {
    const val = input.trim();
    if (val && !tags.includes(val)) setTags([...tags, val]);
    setInput("");
  };
  return (
    <div>
      <div className="flex gap-2 mb-2">
        <input className="ibf-input flex-1" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), add())} placeholder={placeholder} />
        <button type="button" onClick={add} className="btn-teal py-2 px-4 flex items-center"><Plus className="w-4 h-4" /></button>
      </div>
      <div className="flex flex-wrap gap-2">
        {tags.map((t) => (
          <span key={t} className="tag-chip">{t}<button type="button" onClick={() => setTags(tags.filter((x) => x !== t))}><X className="w-3 h-3" /></button></span>
        ))}
      </div>
    </div>
  );
}

// ==== Multi-select ====
const TECH_SKILLS = ["JavaScript", "TypeScript", "Python", "React", "Next.js", "Node.js", "SQL", "MongoDB", "Figma", "Machine Learning", "Data Analysis", "Flutter", "Go", "Rust"];
const DOMAIN_PREFS = ["AI/ML", "Web Dev", "Mobile Dev", "Design/UX", "Marketing", "Finance", "Product", "Data Science", "DevOps", "Content"];
const WORK_STYLES = ["Remote", "Hybrid", "Onsite"];
const COMPANY_TYPES = ["Early-stage startup", "Series A/B", "Tech giant", "Social enterprise", "Agency", "Research lab"];

function MultiSelect({ options, selected, onChange, color = "teal" }: { options: string[]; selected: string[]; onChange: (v: string[]) => void; color?: string }) {
  const toggle = (o: string) => selected.includes(o) ? onChange(selected.filter((x) => x !== o)) : onChange([...selected, o]);
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button key={o} type="button" onClick={() => toggle(o)}
          className={`tag-chip transition-all ${selected.includes(o) ? (color === "amber" ? "bg-amber-DEFAULT/20 border-amber-DEFAULT/40 text-amber-DEFAULT" : "active") : ""}`}>
          {selected.includes(o) && <Check className="w-3 h-3" />}{o}
        </button>
      ))}
    </div>
  );
}

// ==== Step Components ====
function Field({ label, value, onChange, placeholder, type = "text" }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string; type?: string }) {
  return (
    <div>
      <label className="block text-sm text-muted mb-1.5">{label}</label>
      <input type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="ibf-input" />
    </div>
  );
}

function TextArea({ label, value, onChange, placeholder, rows = 3 }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string; rows?: number }) {
  return (
    <div>
      <label className="block text-sm text-muted mb-1.5">{label}</label>
      <textarea rows={rows} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="ibf-input resize-none" />
    </div>
  );
}

function StepHeader({ emoji, title, subtitle }: { emoji: string; title: string; subtitle: string }) {
  return (
    <div className="mb-2">
      <span className="text-3xl">{emoji}</span>
      <h2 className="font-syne text-2xl font-bold text-white mt-2">{title}</h2>
      <p className="text-muted text-sm mt-1">{subtitle}</p>
    </div>
  );
}

function Step1({ data, onChange }: { data: Record<string, string>; onChange: (d: Record<string, string>) => void }) {
  const YEARS = ["1st Year", "2nd Year", "3rd Year", "4th Year", "Masters", "PhD"];
  return (
    <div className="space-y-4">
      <StepHeader emoji="🎓" title="Tell us about yourself" subtitle="We'll use this to find your perfect startup match." />
      <Field label="Full Name *" value={data.fullName ?? ""} onChange={(v) => onChange({ ...data, fullName: v })} placeholder="e.g. Arjun Mehta" />
      <Field label="University / College *" value={data.university ?? ""} onChange={(v) => onChange({ ...data, university: v })} placeholder="e.g. IIT Bombay" />
      <Field label="Degree / Major *" value={data.degree ?? ""} onChange={(v) => onChange({ ...data, degree: v })} placeholder="e.g. B.Tech Computer Science" />
      <div>
        <label className="block text-sm text-muted mb-2">Year of Study *</label>
        <div className="flex flex-wrap gap-2">
          {YEARS.map((y) => (
            <button key={y} type="button" onClick={() => onChange({ ...data, yearOfStudy: y })}
              className={`px-4 py-2 rounded-xl border font-syne text-sm font-semibold transition-all ${data.yearOfStudy === y ? "border-teal-DEFAULT bg-teal-glow text-teal-DEFAULT" : "border-navy-border text-muted hover:border-teal-DEFAULT/40"}`}>
              {y}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function Step2({ data, onChange, hobbies, setHobbies }: { data: Record<string, string>; onChange: (d: Record<string, string>) => void; hobbies: string[]; setHobbies: (h: string[]) => void }) {
  return (
    <div className="space-y-5">
      <StepHeader emoji="✨" title="Your interests & passions" subtitle="This helps us match you with a culture you'll love." />
      <div>
        <label className="block text-sm text-muted mb-2">Hobbies & Interests (press Enter)</label>
        <TagInput tags={hobbies} setTags={setHobbies} placeholder="e.g. Open source, Photography..." />
      </div>
      <TextArea label="What drives you? *" value={data.motivation ?? ""} onChange={(v) => onChange({ ...data, motivation: v })} placeholder="e.g. I'm driven by building tools that make complex things simple for everyday people." rows={3} />
      <div>
        <label className="block text-sm text-muted mb-2">Dream company type</label>
        <MultiSelect options={COMPANY_TYPES} selected={data.dreamCompanyType ? [data.dreamCompanyType] : []} onChange={(v) => onChange({ ...data, dreamCompanyType: v[v.length - 1] ?? "" })} />
      </div>
    </div>
  );
}

function Step3({ data, onChange, techSkills, setTechSkills }: { data: Record<string, string>; onChange: (d: Record<string, string>) => void; techSkills: string[]; setTechSkills: (s: string[]) => void }) {
  const LEVELS = ["Beginner", "Intermediate", "Advanced"];
  return (
    <div className="space-y-5">
      <StepHeader emoji="🛠️" title="Skills & domain" subtitle="Show us what you're great at." />
      <div>
        <label className="block text-sm text-muted mb-2">Technical Skills *</label>
        <MultiSelect options={TECH_SKILLS} selected={techSkills} onChange={setTechSkills} />
      </div>
      <div>
        <label className="block text-sm text-muted mb-2">Domain Preference *</label>
        <MultiSelect options={DOMAIN_PREFS} selected={data.domainPreference ? [data.domainPreference] : []} onChange={(v) => onChange({ ...data, domainPreference: v[v.length - 1] ?? "" })} />
      </div>
      <div>
        <label className="block text-sm text-muted mb-2">Overall Skill Level</label>
        <div className="flex gap-3">
          {LEVELS.map((l) => (
            <button key={l} type="button" onClick={() => onChange({ ...data, skillLevel: l })}
              className={`px-5 py-2 rounded-xl border font-syne text-sm font-semibold transition-all flex-1 ${data.skillLevel === l ? "border-amber-DEFAULT bg-amber-glow text-amber-DEFAULT" : "border-navy-border text-muted hover:border-amber-DEFAULT/40"}`}>
              {l}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function Step4({ data, onChange }: { data: Record<string, string>; onChange: (d: Record<string, string>) => void }) {
  return (
    <div className="space-y-5">
      <StepHeader emoji="📅" title="Availability" subtitle="When and how can you work?" />
      <div className="grid grid-cols-2 gap-4">
        <Field label="Hours Per Week" value={data.hoursPerWeek ?? ""} onChange={(v) => onChange({ ...data, hoursPerWeek: v })} placeholder="e.g. 20" type="number" />
        <Field label="Start Date" value={data.startDate ?? ""} onChange={(v) => onChange({ ...data, startDate: v })} type="date" />
        <Field label="Duration" value={data.duration ?? ""} onChange={(v) => onChange({ ...data, duration: v })} placeholder="e.g. 3 months" />
      </div>
      <div>
        <label className="block text-sm text-muted mb-2">Preferred Work Style</label>
        <MultiSelect options={WORK_STYLES} selected={data.workStyle ? [data.workStyle] : []} onChange={(v) => onChange({ ...data, workStyle: v[v.length - 1] ?? "" })} />
      </div>
    </div>
  );
}

function Step5({ data, onChange }: { data: Record<string, string>; onChange: (d: Record<string, string>) => void }) {
  return (
    <div className="space-y-5">
      <StepHeader emoji="🚀" title="Goals & aspirations" subtitle="What do you want to achieve through this internship?" />
      <TextArea label="What do you want to learn? *" value={data.wantToLearn ?? ""} onChange={(v) => onChange({ ...data, wantToLearn: v })} placeholder="e.g. I want to learn how to build scalable ML pipelines and work closely with a founding team." rows={3} />
      <Field label="Career goal (1 sentence) *" value={data.careerGoal ?? ""} onChange={(v) => onChange({ ...data, careerGoal: v })} placeholder="e.g. Become a full-stack ML engineer at a product startup within 2 years." />
      <div>
        <label className="block text-sm text-muted mb-3">Open to equity-only internship?</label>
        <div className="flex gap-3">
          {["Yes, I'm in!", "No, need stipend"].map((o) => (
            <button key={o} type="button" onClick={() => onChange({ ...data, openToEquity: o })}
              className={`px-5 py-2 rounded-xl border font-syne text-sm font-semibold transition-all flex-1 ${data.openToEquity === o ? "border-teal-DEFAULT bg-teal-glow text-teal-DEFAULT" : "border-navy-border text-muted hover:border-teal-DEFAULT/40"}`}>
              {o}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ==== Main Page ====
export default function StudentOnboarding() {
  const router = useRouter();
  const { setStudentProfile } = useStudentStore();
  const [step, setStep] = useState(1);
  const [dir, setDir] = useState(1);

  const [s1, setS1] = useState<Record<string, string>>({});
  const [s2, setS2] = useState<Record<string, string>>({});
  const [s2hobbies, setS2hobbies] = useState<string[]>([]);
  const [s3, setS3] = useState<Record<string, string>>({});
  const [s3skills, setS3skills] = useState<string[]>([]);
  const [s4, setS4] = useState<Record<string, string>>({});
  const [s5, setS5] = useState<Record<string, string>>({});

  const next = () => { if (step < TOTAL_STEPS) { setDir(1); setStep(step + 1); } else handleFinish(); };
  const back = () => { if (step > 1) { setDir(-1); setStep(step - 1); } };

  const handleFinish = () => {
    setStudentProfile({
      fullName: s1.fullName, university: s1.university, degree: s1.degree,
      yearOfStudy: s1.yearOfStudy, photoUrl: "",
      hobbies: s2hobbies, motivation: s2.motivation, dreamCompanyType: s2.dreamCompanyType,
      technicalSkills: s3skills, domainPreference: s3.domainPreference, skillLevel: s3.skillLevel,
      hoursPerWeek: s4.hoursPerWeek, startDate: s4.startDate, workStyle: s4.workStyle, duration: s4.duration,
      wantToLearn: s5.wantToLearn, careerGoal: s5.careerGoal, openToEquity: s5.openToEquity === "Yes, I'm in!",
    });
    router.push("/chat");
  };

  const variants = {
    enter: (d: number) => ({ x: d > 0 ? 80 : -80, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d: number) => ({ x: d > 0 ? -80 : 80, opacity: 0 }),
  };

  return (
    <div className="min-h-screen bg-navy flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-2xl mb-8">
        <div className="flex items-center justify-between mb-6">
          <span className="font-syne text-xl font-bold gradient-text">IBF</span>
          <span className="text-muted text-sm">Student Onboarding</span>
        </div>
        <div className="flex gap-2">
          {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
            <div key={i} className="flex-1 h-1 rounded-full overflow-hidden bg-navy-border">
              <motion.div className="h-full bg-amber-DEFAULT rounded-full" initial={{ width: "0%" }} animate={{ width: step > i ? "100%" : "0%" }} transition={{ duration: 0.4 }} />
            </div>
          ))}
        </div>
        <p className="text-muted text-xs mt-2">Step {step} of {TOTAL_STEPS}</p>
      </div>

      <div className="w-full max-w-2xl glass rounded-2xl border border-white/5 overflow-hidden min-h-[480px] relative">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-DEFAULT to-teal-DEFAULT" />
        <div className="p-8 pt-7">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div key={step} custom={dir} variants={variants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
              {step === 1 && <Step1 data={s1} onChange={setS1} />}
              {step === 2 && <Step2 data={s2} onChange={setS2} hobbies={s2hobbies} setHobbies={setS2hobbies} />}
              {step === 3 && <Step3 data={s3} onChange={setS3} techSkills={s3skills} setTechSkills={setS3skills} />}
              {step === 4 && <Step4 data={s4} onChange={setS4} />}
              {step === 5 && <Step5 data={s5} onChange={setS5} />}
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="px-8 pb-8 flex justify-between items-center">
          <button onClick={back} disabled={step === 1} className="flex items-center gap-2 text-muted hover:text-white transition-colors disabled:opacity-30 text-sm font-semibold">
            <ChevronLeft className="w-4 h-4" /> Back
          </button>
          <button onClick={next} className="btn-amber flex items-center gap-2 py-3 px-6">
            {step === TOTAL_STEPS ? <><Check className="w-4 h-4" /> Complete &amp; Go to Chat</> : <>Continue <ChevronRight className="w-4 h-4" /></>}
          </button>
        </div>
      </div>

      <div className="fixed top-1/3 right-20 w-80 h-80 bg-amber-DEFAULT/5 rounded-full blur-3xl pointer-events-none" />
      <div className="fixed bottom-1/4 left-20 w-64 h-64 bg-teal-DEFAULT/5 rounded-full blur-3xl pointer-events-none" />
    </div>
  );
}
