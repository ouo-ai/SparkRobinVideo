"use client"

import { motion } from "framer-motion"

const steps = [
  {
    number: "01",
    title: "Describe Your Vision",
    description:
      "Enter a detailed prompt for the video you want to create. Include style, mood, camera movement, subjects, and visual constraints.",
    example: '"A serene mountain lake at sunrise with mist rising, cinematic drone shot slowly panning left"',
  },
  {
    number: "02",
    title: "Choose Your Settings",
    description:
      "Select your preferred visual style (cinematic, anime, realistic), aspect ratio for your platform, and video duration.",
    example: "Style: Cinematic | Ratio: 16:9 | Duration: 10s",
  },
  {
    number: "03",
    title: "Preview the Brief",
    description:
      "Spark Robin returns a validated video brief in preview mode. Connect a live provider before offering rendered downloads.",
    example: "Mode: transparent preview | Output: structured brief",
  },
]

export function WorkflowSection() {
  return (
    <section id="how-it-works" className="w-full py-24 px-6 md:px-8 bg-white">
      <div className="max-w-5xl mx-auto">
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
            How Spark Robin Works
          </h2>
          <p
            className="text-lg text-[#666666] max-w-2xl mx-auto"
            style={{ fontFamily: "var(--font-figtree), Figtree" }}
          >
            Build a production-ready AI video prompt in three steps. No account or technical setup required for the preview.
          </p>
        </motion.div>

        <div className="space-y-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="flex gap-6 md:gap-8 items-start"
            >
              <div className="flex-shrink-0">
                <div className="w-14 h-14 md:w-16 md:h-16 rounded-lg bg-[#E85D2D] flex items-center justify-center">
                  <span
                    className="text-xl md:text-2xl font-semibold text-white"
                    style={{ fontFamily: "var(--font-geist-mono), monospace" }}
                  >
                    {step.number}
                  </span>
                </div>
              </div>
              <div className="flex-1 pt-1">
                <h3
                  className="text-xl md:text-2xl font-medium text-[#202020] mb-2"
                  style={{ fontFamily: "var(--font-figtree), Figtree" }}
                >
                  {step.title}
                </h3>
                <p
                  className="text-base text-[#666666] mb-3 leading-relaxed"
                  style={{ fontFamily: "var(--font-figtree), Figtree" }}
                >
                  {step.description}
                </p>
                <div className="bg-[#f5f5f5] rounded-lg px-4 py-3">
                  <code
                    className="text-sm text-[#E85D2D]"
                    style={{ fontFamily: "var(--font-geist-mono), monospace" }}
                  >
                    {step.example}
                  </code>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
