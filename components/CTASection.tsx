"use client"

import { motion } from "framer-motion"
import { Sparkles, ArrowRight } from "lucide-react"

export function CTASection() {
  const scrollToGenerator = () => {
    const element = document.querySelector("#generator")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section className="w-full py-24 px-6 md:px-8 bg-[#202020]">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 bg-[#E85D2D]/20 text-[#E85D2D] px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            <span>Start creating now</span>
          </div>

          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-medium text-white tracking-tight mb-6"
            style={{ fontFamily: "var(--font-figtree), Figtree" }}
          >
            Ready to shape your Spark Robin video brief?
          </h2>

          <p
            className="text-lg text-white/70 max-w-2xl mx-auto mb-8"
            style={{ fontFamily: "var(--font-figtree), Figtree" }}
          >
            Test the Spark Robin AI video generator preview, refine the prompt, and keep the live provider boundary clear.
          </p>

          <button
            onClick={scrollToGenerator}
            className="inline-flex items-center gap-2 bg-[#E85D2D] hover:bg-[#d04f23] text-white px-8 py-4 rounded-full text-lg font-medium transition-all duration-200 group"
          >
            <span>Preview Your First Brief</span>
            <ArrowRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" />
          </button>

          <p className="text-sm text-white/50 mt-6">
            Free preview. No account needed.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
