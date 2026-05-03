"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Plus } from "lucide-react"
type FAQItem = {
  question: string
  answer: string
}
type FAQSectionProps = {
  title?: string
  faqs?: FAQItem[]
}
const defaultFAQs: FAQItem[] = [
  {
    question: "What is Spark Robin?",
    answer:
      "Spark Robin is an AI video generator preview for creating structured text-to-video and image-to-video briefs. Describe the shot, select a style, choose an aspect ratio and duration, then preview the production brief without creating an account.",
  },
  {
    question: "Is Spark Robin generating real videos right now?",
    answer:
      "The current sparkrobin.video deployment runs in transparent preview mode. It validates your request and returns a structured video brief. It does not claim to render or host a real MP4 until a live video provider is connected.",
  },
  {
    question: "What can I prepare with the Spark Robin AI video generator preview?",
    answer:
      "You can prepare prompts for social clips, marketing concepts, storyboards, educational explainers, product demos, and presentation visuals. The preview captures prompt text, input type, style, aspect ratio, duration, and motion direction.",
  },
  {
    question: "Do I need an account to use Spark Robin?",
    answer:
      "No. The preview workflow does not require registration, email, password, or payment method. A future live provider integration may add provider-specific limits or terms.",
  },
  {
    question: "Why does the API say preview mode?",
    answer:
      "Preview mode keeps the product honest. The /api/generate route proves the request flow, validation, and response shape while making it clear that no production video model is connected on this deployment.",
  },
  {
    question: "Can I use Spark Robin briefs commercially?",
    answer:
      "You can use the prompt briefs in your own workflow, but rendered video rights depend on the live generation provider and source material you use later. Avoid prompts that infringe copyrights, trademarks, or personal rights.",
  },
]
export const FAQSection = ({ title = "Frequently asked questions", faqs = defaultFAQs }: FAQSectionProps) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }
  return (
    <section id="faq" className="w-full py-24 px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-16">
          {/* Left Column - Title */}
          <div className="lg:col-span-4">
            <h2
              className="text-[40px] leading-tight font-normal text-[#202020] tracking-tight sticky top-24"
              style={{
                fontFamily: "var(--font-figtree), Figtree",
                fontWeight: "400",
                fontSize: "40px",
              }}
            >
              {title}
            </h2>
          </div>

          {/* Right Column - FAQ Items */}
          <div className="lg:col-span-8">
            <div className="space-y-0">
              {faqs.map((faq, index) => (
                <div key={index} className="border-b border-[#e5e5e5] last:border-b-0">
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full flex items-center justify-between py-6 text-left group hover:opacity-70 transition-opacity duration-150"
                    aria-expanded={openIndex === index}
                  >
                    <span
                      className="text-lg leading-7 text-[#202020] pr-8"
                      style={{
                        fontFamily: "var(--font-figtree), Figtree",
                        fontWeight: "400",
                      }}
                    >
                      {faq.question}
                    </span>
                    <motion.div
                      animate={{
                        rotate: openIndex === index ? 45 : 0,
                      }}
                      transition={{
                        duration: 0.2,
                        ease: [0.4, 0, 0.2, 1],
                      }}
                      className="flex-shrink-0"
                    >
                      <Plus className="w-6 h-6 text-[#202020]" strokeWidth={1.5} />
                    </motion.div>
                  </button>

                  <AnimatePresence initial={false}>
                    {openIndex === index && (
                      <motion.div
                        initial={{
                          height: 0,
                          opacity: 0,
                        }}
                        animate={{
                          height: "auto",
                          opacity: 1,
                        }}
                        exit={{
                          height: 0,
                          opacity: 0,
                        }}
                        transition={{
                          duration: 0.3,
                          ease: [0.4, 0, 0.2, 1],
                        }}
                        className="overflow-hidden"
                      >
                        <div className="pb-6 pr-12">
                          <p
                            className="text-lg leading-6 text-[#666666]"
                            style={{
                              fontFamily: "var(--font-figtree), Figtree",
                            }}
                          >
                            {faq.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
