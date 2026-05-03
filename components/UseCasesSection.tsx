"use client"

import { motion } from "framer-motion"
import { Play, Megaphone, Palette, BookOpen, Briefcase, Music } from "lucide-react"

const useCases = [
  {
    icon: Play,
    title: "Social Media Content",
    description: "Draft shot-ready briefs for TikTok, Instagram Reels, and YouTube Shorts before rendering.",
    tags: ["TikTok", "Reels", "Shorts"],
  },
  {
    icon: Megaphone,
    title: "Marketing & Ads",
    description: "Plan product videos, promotional concepts, and ad creative directions before production spend.",
    tags: ["Product demos", "Ads", "Promos"],
  },
  {
    icon: Palette,
    title: "Creative Projects",
    description: "Shape visual ideas for music videos, art installations, and experimental concept work.",
    tags: ["Music videos", "Art", "NFTs"],
  },
  {
    icon: BookOpen,
    title: "Education & Training",
    description: "Prepare prompts for explainers, training materials, and classroom-friendly visual summaries.",
    tags: ["Tutorials", "E-learning", "Demos"],
  },
  {
    icon: Briefcase,
    title: "Business Presentations",
    description: "Outline dynamic visuals for pitches, reports, and corporate communications.",
    tags: ["Pitch decks", "Reports", "Internal"],
  },
  {
    icon: Music,
    title: "Entertainment",
    description: "Plan concept videos, storyboard animation beats, and visual-effect directions for media projects.",
    tags: ["Storyboards", "VFX", "Concepts"],
  },
]

export function UseCasesSection() {
  return (
    <section id="use-cases" className="w-full py-24 px-6 md:px-8 bg-[#fafafa]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2
            className="text-[40px] leading-tight font-normal text-[#202020] tracking-tight mb-4"
            style={{ fontFamily: "var(--font-figtree), Figtree" }}
          >
            Built for creators of all kinds
          </h2>
          <p
            className="text-lg text-[#666666] max-w-2xl mx-auto"
            style={{ fontFamily: "var(--font-figtree), Figtree" }}
          >
            From social creators to internal teams, Spark Robin turns rough ideas into clearer video briefs.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {useCases.map((useCase, index) => (
            <motion.div
              key={useCase.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-lg p-6 border border-[#e5e5e5] hover:border-[#E85D2D]/30 transition-all duration-300 group"
            >
              <div className="w-10 h-10 rounded-lg bg-[#E85D2D]/10 flex items-center justify-center mb-4 group-hover:bg-[#E85D2D] transition-colors duration-300">
                <useCase.icon className="w-5 h-5 text-[#E85D2D] group-hover:text-white transition-colors duration-300" />
              </div>
              <h3
                className="text-lg font-medium text-[#202020] mb-2"
                style={{ fontFamily: "var(--font-figtree), Figtree" }}
              >
                {useCase.title}
              </h3>
              <p
                className="text-sm text-[#666666] mb-4 leading-relaxed"
                style={{ fontFamily: "var(--font-figtree), Figtree" }}
              >
                {useCase.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {useCase.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2.5 py-1 rounded-full bg-[#f5f5f5] text-[#666666]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
