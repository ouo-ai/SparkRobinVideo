"use client"

import { motion } from "framer-motion"
import { Sparkles, Zap, Lock, Palette, Film, Globe } from "lucide-react"

const features = [
  {
    icon: Sparkles,
    title: "Text-to-video briefs",
    description:
      "Turn a raw idea into a structured Spark Robin prompt with scene details, motion direction, style, and timing ready for a video provider.",
    color: "#E85D2D",
  },
  {
    icon: Film,
    title: "Image motion direction",
    description:
      "Plan how a still image should move by defining camera behavior, subject continuity, and effects before rendering starts.",
    color: "#2D7DE8",
  },
  {
    icon: Zap,
    title: "Preview API",
    description:
      "The /api/generate endpoint validates inputs and returns a transparent preview response instead of faking a finished MP4.",
    color: "#E8B82D",
  },
  {
    icon: Lock,
    title: "No registration",
    description:
      "Try the Spark Robin AI video generator preview without an email, password, or payment method.",
    color: "#2DE87D",
  },
  {
    icon: Palette,
    title: "Multiple Styles",
    description:
      "Choose from cinematic, anime, realistic, artistic, or 3D render directions so every brief has a clear visual target.",
    color: "#7D2DE8",
  },
  {
    icon: Globe,
    title: "Platform aspect ratios",
    description:
      "Prepare 16:9, 9:16, 1:1, or 4:3 briefs for YouTube, Shorts, Reels, social ads, and presentation concepts.",
    color: "#E82D7D",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="w-full py-24 px-6 md:px-8 bg-[#fafafa]">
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
            Everything you need to plan AI videos
          </h2>
          <p
            className="text-lg text-[#666666] max-w-2xl mx-auto"
            style={{ fontFamily: "var(--font-figtree), Figtree" }}
          >
            Spark Robin keeps the first step fast and explicit: describe the shot, choose constraints, and get a clean video brief.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-lg p-8 border border-[#e5e5e5] hover:shadow-lg transition-shadow duration-300"
            >
              <div
                className="w-12 h-12 rounded-lg flex items-center justify-center mb-5"
                style={{ backgroundColor: `${feature.color}15` }}
              >
                <feature.icon className="w-6 h-6" style={{ color: feature.color }} />
              </div>
              <h3
                className="text-xl font-medium text-[#202020] mb-3"
                style={{ fontFamily: "var(--font-figtree), Figtree" }}
              >
                {feature.title}
              </h3>
              <p
                className="text-base text-[#666666] leading-relaxed"
                style={{ fontFamily: "var(--font-figtree), Figtree" }}
              >
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
