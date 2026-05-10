"use client";

import { motion } from "framer-motion";
import {
  FaUser,
  FaGraduationCap,
  FaCode,
  FaRobot,
  FaLanguage,
  FaTools,
  FaLinkedin,
  FaGithub,
} from "react-icons/fa";

/* ---------------- ANIMATION ---------------- */
const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

/* ---------------- GLASS CARD ---------------- */
function GlassCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="group relative transition-all duration-300">
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10 blur-xl opacity-0 group-hover:opacity-100 transition" />

      <div className="relative bg-white/10 backdrop-blur-xl border border-white/10 shadow-lg rounded-2xl p-6 transition-all duration-300 group-hover:scale-[1.015] group-hover:border-white/20">
        {children}
      </div>
    </div>
  );
}

/* ---------------- SKILL BAR ---------------- */
function SkillBar({ name, level }: { name: string; level: number }) {
  return (
    <div className="mb-4">
      <div className="flex justify-between text-sm text-gray-300">
        <span>{name}</span>
        <span className="text-gray-400">{level}%</span>
      </div>

      <div className="w-full bg-white/10 rounded-full h-2 mt-1 overflow-hidden">
        <motion.div
          className="h-2 rounded-full bg-gradient-to-r from-indigo-400 via-purple-500 to-pink-400"
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        />
      </div>
    </div>
  );
}

/* ---------------- PAGE ---------------- */
export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-[#070710] via-[#0b0b1f] to-[#120a1f] text-white snap-y snap-mandatory overflow-y-scroll scroll-smooth">

      {/* HERO */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center px-6">
        <motion.div initial="hidden" animate="show" variants={fadeUp}>

          <h1 className="text-5xl font-bold bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Lama Mohammed Al-Motairi
          </h1>

          <p className="mt-4 text-gray-300 text-lg">
            Computer Science Student | Robotics Enthusiast | Technical Trainer
          </p>

          <p className="mt-3 text-sm text-gray-400">
            📍 Al-Khobar, Saudi Arabia | 📞 0573629441 | ✉️ lamam2028@gmail.com
          </p>

          <div className="flex gap-4 justify-center mt-6">
            <a className="flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 hover:bg-white/20 transition">
              <FaLinkedin /> LinkedIn
            </a>

            <a className="flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 hover:bg-white/20 transition">
              <FaGithub /> GitHub
            </a>
          </div>

        </motion.div>
      </section>

      {/* ABOUT */}
      <section className="max-w-5xl mx-auto px-6 py-28">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-xl font-semibold text-indigo-300 flex items-center gap-2 mb-6">
            <FaUser /> About Me
          </h2>

          <GlassCard>
            Computer Science student and technical trainer passionate about technology, innovation, and continuous growth. Skilled in problem-solving, communication, and teamwork, with experience creating engaging learning environments. Adaptable, driven, and committed to developing both technical and professional skills through hands-on experience.
          </GlassCard>
        </motion.div>
      </section>

      {/* EDUCATION */}
      <section className="max-w-5xl mx-auto px-6 py-28">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-xl font-semibold text-indigo-300 flex items-center gap-2 mb-6">
            <FaGraduationCap /> Education
          </h2>

          <div className="space-y-5">
            <GlassCard>Computer Science — SEU (2025 – Present)</GlassCard>
            <GlassCard>Chemistry — King Abdulaziz University (2022 – 2025)</GlassCard>
            <GlassCard>High School — GPA 97.98 / 100</GlassCard>
          </div>
        </motion.div>
      </section>

      {/* SKILLS */}
      <section className="max-w-5xl mx-auto px-6 py-28">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-xl font-semibold text-indigo-300 flex items-center gap-2 mb-6">
            <FaCode /> Technical Skills
          </h2>

          <GlassCard>
            <SkillBar name="Python" level={40} />
            <SkillBar name="Java" level={50} />
            <SkillBar name="C / C++ (Arduino)" level={10} />
            <SkillBar name="Robotics Programming" level={85} />
            <SkillBar name="Problem Solving" level={90} />
          </GlassCard>

          <h2 className="text-xl font-semibold text-indigo-300 flex items-center gap-2 mt-14 mb-6">
            <FaTools /> Professional Skills
          </h2>

          <GlassCard>
            <SkillBar name="Leadership" level={98} />
            <SkillBar name="Time Management" level={100} />
            <SkillBar name="Teamwork" level={92} />
            <SkillBar name="Communication" level={90} />
            <SkillBar name="Adaptability" level={88} />
          </GlassCard>
        </motion.div>
      </section>

      {/* EXPERIENCE */}
      <section className="max-w-5xl mx-auto px-6 py-28">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-xl font-semibold text-indigo-300 flex items-center gap-2 mb-6">
            <FaRobot /> Experience
          </h2>

          <div className="space-y-5">
            <GlassCard>
              Technical Trainer — NewTech
            </GlassCard>

            <GlassCard>
              University Robotics Club Member
            </GlassCard>

            <GlassCard>
              Peer Training — Hands-on robotics & programming instruction
            </GlassCard>
          </div>
        </motion.div>
      </section>

      {/* LANGUAGES */}
      <section className="max-w-5xl mx-auto px-6 py-28 pb-32">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-xl font-semibold text-indigo-300 flex items-center gap-2 mb-6">
            <FaLanguage /> Languages
          </h2>

          <div className="grid sm:grid-cols-2 gap-5">
            <GlassCard>
              Arabic — Native
            </GlassCard>

            <GlassCard>
              English — Professional Working Proficiency
            </GlassCard>
          </div>
        </motion.div>
      </section>

    </main>
  );
}