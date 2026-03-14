"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useFounderStore } from "@/store/founderStore";
import { ChevronRight, ChevronLeft, Check, X, Plus } from "lucide-react";

const TOTAL_STEPS = 5;

// ==== Tag Input ====
function TagInput({
  tags,
  setTags,
  placeholder,
}: {
  tags: string[];
  setTags: (t: string[]) => void;
  placeholder: string;
}) {
  const [input, setInput] = useState("");
  const add = () => {
    const val = input.trim();
    if (val && !tags.includes(val)) setTags([...tags, val]);
    setInput("");
  };
  return (
    <div>
      <div className="flex gap-2 mb-2">
        <input
          className="ibf-input flex-1"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), add())}
          placeholder={placeholder}
        />
        <button type="button" onClick={add} className="btn-teal py-2 px-4 flex items-center gap-1 text-sm">
          <Plus className="w-4 h-4" />
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {tags.map((t) => (
          <span key={t} className="tag-chip">
            {t}
            <button type="button" onClick={() => setTags(tags.filter((x) => x !== t))}>
              <X className="w-3 h-3" />
            </button>
          </span>
        ))}
      </div>
    </div>
  );
}

// ==== Multi Select ====
const ROLE_OPTIONS = ["Frontend Dev", "Backend Dev", "Full Stack", "ML/AI", "Data Science", "Design/UI", "Marketing", "Product", "Content", "DevOps"];
const INDUSTRY_OPTIONS = ["FinTech", "HealthTech", "EdTech", "SaaS", "E-commerce", "AI/ML", "Climate", "Web3", "Gaming", "Social"];
const CULTURE_OPTIONS = ["Fast-paced", "Flat hierarchy", "Remote-first", "Data-driven", "Mission-driven", "Creative", "Collaborative", "Experimental"];
const WORK_STYLE_OPTIONS = ["Remote", "Hybrid", "Onsite"];

function MultiSelect({ options, selected, onChange, color = "teal" }: { options: string[]; selected: string[]; onChange: (v: string[]) => void; color?: string }) {
  const toggle = (o: string) => selected.includes(o) ? onChange(selected.filter((x) => x !== o)) : onChange([...selected, o]);
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button
          key={o}
          type="button"
          onClick={() => toggle(o)}
          className={`tag-chip transition-all ${selected.includes(o) ? (color === "amber" ? "bg-amber-DEFAULT/20 border-amber-DEFAULT/40 text-amber-DEFAULT" : "active") : ""}`}
        >
          {selected.includes(o) && <Check className="w-3 h-3" />}
          {o}
        </button>
      ))}
    </div>
  );
}

// ==== Step Components ====
function Step1({ data, onChange }: { data: Record<string, string>; onChange: (d: Record<string, string>) => void }) {
  return (
    <div className="space-y-5">
      <StepHeader emoji="👋" title="Let's start with you" subtitle="Tell us a bit about yourself, founder." />
      <div className="grid grid-cols-1 gap-4">
        <Field label="Full Name *" value={data.fullName ?? ""} onChange={(v) => onChange({ ...data, fullName: v })} placeholder="e.g. Priya Sharma" />
        <Field label="Your Role / Title *" value={data.role ?? ""} onChange={(v) => onChange({ ...data, role: v })} placeholder="e.g. CEO & Co-founder" />
        <Field label="LinkedIn URL" value={data.linkedin ?? ""} onChange={(v) => onChange({ ...data, linkedin: v })} placeholder="https://linkedin.com/in/..." />
      </div>
    </div>
  );
}

function Step2({ data, onChange }: { data: Record<string, string>; onChange: (d: Record<string, string>) => void }) {
  const stages = ["Idea", "MVP", "Scaling", "Growth"];
  return (
    <div className="space-y-5">
      <StepHeader emoji="🏢" title="About your company" subtitle="Help us understand your startup's current state." />
      <Field label="Company Name *" value={data.companyName ?? ""} onChange={(v) => onChange({ ...data, companyName: v })} placeholder="e.g. NeuralHub" />
      <div>
        <label className="block text-sm text-muted mb-2">Company Stage *</label>
        <div className="flex gap-3 flex-wrap">
          {stages.map((s) => (
            <button key={s} type="button" onClick={() => onChange({ ...data, stage: s })}
              className={`px-5 py-2 rounded-xl border font-syne text-sm font-semibold transition-all ${data.stage === s ? "border-teal-DEFAULT bg-teal-glow text-teal-DEFAULT" : "border-navy-border text-muted hover:border-teal-DEFAULT/40"}`}>
              {s}
            </button>
          ))}
        </div>
      </div>
      <div>
        <label className="block text-sm text-muted mb-2">Industry *</label>
        <MultiSelect options={INDUSTRY_OPTIONS} selected={data.industry ? [data.industry] : []} onChange={(v) => onChange({ ...data, industry: v[v.length - 1] ?? "" })} />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <Field label="Website" value={data.website ?? ""} onChange={(v) => onChange({ ...data, website: v })} placeholder="https://yoursite.com" />
        <Field label="Location" value={data.location ?? ""} onChange={(v) => onChange({ ...data, location: v })} placeholder="e.g. Bangalore, India" />
        <Field label="Team Size" value={data.teamSize ?? ""} onChange={(v) => onChange({ ...data, teamSize: v })} placeholder="e.g. 5" type="number" />
      </div>
    </div>
  );
}

function Step3({ data, onChange, features, setFeatures }: {
  data: Record<string, string>; onChange: (d: Record<string, string>) => void;
  features: string[]; setFeatures: (f: string[]) => void;
}) {
  return (
    <div className="space-y-5">
      <StepHeader emoji="💡" title="Your product" subtitle="What are you building, and for whom?" />
      <TextAreaField label="One-liner Pitch *" value={data.pitch ?? ""} onChange={(v) => onChange({ ...data, pitch: v })} placeholder="e.g. We build AI-powered tools that help doctors diagnose rare diseases faster." rows={2} />
      <TextAreaField label="Problem Being Solved *" value={data.problem ?? ""} onChange={(v) => onChange({ ...data, problem: v })} placeholder="What pain point are you solving?" rows={3} />
      <Field label="Target Audience" value={data.targetAudience ?? ""} onChange={(v) => onChange({ ...data, targetAudience: v })} placeholder="e.g. SME owners in Southeast Asia" />
      <Field label="Tech Stack Used" value={data.techStack ?? ""} onChange={(v) => onChange({ ...data, techStack: v })} placeholder="e.g. React, Python, PostgreSQL, AWS" />
      <div>
        <label className="block text-sm text-muted mb-2">Key Features (press Enter to add)</label>
        <TagInput tags={features} setTags={setFeatures} placeholder="e.g. Real-time collaboration" />
      </div>
    </div>
  );
}

function Step4({ data, onChange, rolesNeeded, setRolesNeeded }: {
  data: Record<string, string>; onChange: (d: Record<string, string>) => void;
  rolesNeeded: string[]; setRolesNeeded: (r: string[]) => void;
}) {
  return (
    <div className="space-y-5">
      <StepHeader emoji="🎯" title="Internship requirements" subtitle="What kind of intern are you looking for?" />
      <div>
        <label className="block text-sm text-muted mb-2">Roles Needed *</label>
        <MultiSelect options={ROLE_OPTIONS} selected={rolesNeeded} onChange={setRolesNeeded} />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <Field label="Duration" value={data.duration ?? ""} onChange={(v) => onChange({ ...data, duration: v })} placeholder="e.g. 3 months" />
        <Field label="Start Date" value={data.startDate ?? ""} onChange={(v) => onChange({ ...data, startDate: v })} type="date" />
      </div>
      <div>
        <label className="block text-sm text-muted mb-2">Compensation</label>
        <div className="flex gap-3">
          {["Paid", "Unpaid", "Equity"].map((o) => (
            <button key={o} type="button" onClick={() => onChange({ ...data, isPaid: o })}
              className={`px-5 py-2 rounded-xl border font-syne text-sm font-semibold transition-all ${data.isPaid === o ? "border-amber-DEFAULT bg-amber-glow text-amber-DEFAULT" : "border-navy-border text-muted hover:border-amber-DEFAULT/40"}`}>
              {o}
            </button>
          ))}
        </div>
      </div>
      <div>
        <label className="block text-sm text-muted mb-2">Work Style</label>
        <MultiSelect options={WORK_STYLE_OPTIONS} selected={data.workStyle ? [data.workStyle] : []} onChange={(v) => onChange({ ...data, workStyle: v[v.length - 1] ?? "" })} />
      </div>
    </div>
  );
}

function Step5({ data, onChange, cultureTags, setCultureTags }: {
  data: Record<string, string>; onChange: (d: Record<string, string>) => void;
  cultureTags: string[]; setCultureTags: (c: string[]) => void;
}) {
  return (
    <div className="space-y-5">
      <StepHeader emoji="🌱" title="Goals & culture" subtitle="What will interns experience working with you?" />
      <TextAreaField label="What will the intern learn? *" value={data.internLearning ?? ""} onChange={(v) => onChange({ ...data, internLearning: v })} placeholder="e.g. They'll own and ship features end-to-end, work directly with me, and learn startup operations." rows={3} />
      <div>
        <label className="block text-sm text-muted mb-2">Company Culture Tags</label>
        <MultiSelect options={CULTURE_OPTIONS} selected={cultureTags} onChange={setCultureTags} />
      </div>
      <TextAreaField label="Equity / Perks Offered" value={data.perks ?? ""} onChange={(v) => onChange({ ...data, perks: v })} placeholder="e.g. 0.1% equity, letter of recommendation, flexible hours, mentorship sessions" rows={2} />
    </div>
  );
}

// ==== Helpers ====
function StepHeader({ emoji, title, subtitle }: { emoji: string; title: string; subtitle: string }) {
  return (
    <div className="mb-2">
      <span className="text-3xl">{emoji}</span>
      <h2 className="font-syne text-2xl font-bold text-white mt-2">{title}</h2>
      <p className="text-muted text-sm mt-1">{subtitle}</p>
    </div>
  );
}

function Field({ label, value, onChange, placeholder, type = "text" }: {
  label: string; value: string; onChange: (v: string) => void; placeholder?: string; type?: string;
}) {
  return (
    <div>
      <label className="block text-sm text-muted mb-1.5">{label}</label>
      <input type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="ibf-input" />
    </div>
  );
}

function TextAreaField({ label, value, onChange, placeholder, rows = 3 }: {
  label: string; value: string; onChange: (v: string) => void; placeholder?: string; rows?: number;
}) {
  return (
    <div>
      <label className="block text-sm text-muted mb-1.5">{label}</label>
      <textarea rows={rows} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="ibf-input resize-none" />
    </div>
  );
}

// ==== Main Page ====
export default function FounderOnboarding() {
  const router = useRouter();
  const { setFounderProfile } = useFounderStore();
  const [step, setStep] = useState(1);
  const [dir, setDir] = useState(1);

  // Step data
  const [s1, setS1] = useState<Record<string, string>>({});
  const [s2, setS2] = useState<Record<string, string>>({});
  const [s3, setS3] = useState<Record<string, string>>({});
  const [s3features, setS3features] = useState<string[]>([]);
  const [s4, setS4] = useState<Record<string, string>>({});
  const [s4roles, setS4roles] = useState<string[]>([]);
  const [s5, setS5] = useState<Record<string, string>>({});
  const [s5culture, setS5culture] = useState<string[]>([]);

  const next = () => {
    if (step < TOTAL_STEPS) { setDir(1); setStep(step + 1); }
    else handleFinish();
  };
  const back = () => { if (step > 1) { setDir(-1); setStep(step - 1); } };

  const handleFinish = () => {
    setFounderProfile({
      fullName: s1.fullName, role: s1.role, linkedin: s1.linkedin, photoUrl: "",
      companyName: s2.companyName, stage: s2.stage, industry: s2.industry,
      website: s2.website, location: s2.location, teamSize: s2.teamSize,
      pitch: s3.pitch, problem: s3.problem, targetAudience: s3.targetAudience,
      techStack: s3.techStack, features: s3features,
      rolesNeeded: s4roles, duration: s4.duration, isPaid: s4.isPaid === "Paid",
      workStyle: s4.workStyle, startDate: s4.startDate,
      internLearning: s5.internLearning, cultureTags: s5culture, perks: s5.perks,
    } as Parameters<typeof setFounderProfile>[0]);
    router.push("/chat");
  };

  const variants = {
    enter: (d: number) => ({ x: d > 0 ? 80 : -80, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d: number) => ({ x: d > 0 ? -80 : 80, opacity: 0 }),
  };

  return (
    <div className="min-h-screen bg-navy flex flex-col items-center justify-center px-4 py-12">
      {/* Header */}
      <div className="w-full max-w-2xl mb-8">
        <div className="flex items-center justify-between mb-6">
          <span className="font-syne text-xl font-bold gradient-text">IBF</span>
          <span className="text-muted text-sm">Founder Onboarding</span>
        </div>
        {/* Progress bar */}
        <div className="flex gap-2">
          {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
            <div key={i} className="flex-1 h-1 rounded-full overflow-hidden bg-navy-border">
              <motion.div
                className="h-full bg-teal-DEFAULT rounded-full"
                initial={{ width: "0%" }}
                animate={{ width: step > i ? "100%" : "0%" }}
                transition={{ duration: 0.4 }}
              />
            </div>
          ))}
        </div>
        <p className="text-muted text-xs mt-2">Step {step} of {TOTAL_STEPS}</p>
      </div>

      {/* Card */}
      <div className="w-full max-w-2xl glass rounded-2xl border border-white/5 overflow-hidden min-h-[480px] relative">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-teal-DEFAULT to-amber-DEFAULT" />
        <div className="p-8 pt-7">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={step}
              custom={dir}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              {step === 1 && <Step1 data={s1} onChange={setS1} />}
              {step === 2 && <Step2 data={s2} onChange={setS2} />}
              {step === 3 && <Step3 data={s3} onChange={setS3} features={s3features} setFeatures={setS3features} />}
              {step === 4 && <Step4 data={s4} onChange={setS4} rolesNeeded={s4roles} setRolesNeeded={setS4roles} />}
              {step === 5 && <Step5 data={s5} onChange={setS5} cultureTags={s5culture} setCultureTags={setS5culture} />}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <div className="px-8 pb-8 flex justify-between items-center">
          <button
            onClick={back}
            disabled={step === 1}
            className="flex items-center gap-2 text-muted hover:text-white transition-colors disabled:opacity-30 text-sm font-semibold"
          >
            <ChevronLeft className="w-4 h-4" /> Back
          </button>
          <button onClick={next} className="btn-teal flex items-center gap-2 py-3 px-6">
            {step === TOTAL_STEPS ? (
              <><Check className="w-4 h-4" /> Complete &amp; Go to Chat</>
            ) : (
              <>Continue <ChevronRight className="w-4 h-4" /></>
            )}
          </button>
        </div>
      </div>

      {/* Decorative glow */}
      <div className="fixed top-1/3 left-20 w-80 h-80 bg-teal-DEFAULT/5 rounded-full blur-3xl pointer-events-none" />
      <div className="fixed bottom-1/4 right-20 w-64 h-64 bg-amber-DEFAULT/5 rounded-full blur-3xl pointer-events-none" />
    </div>
  );
}
