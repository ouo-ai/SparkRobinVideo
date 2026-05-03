"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Sparkles, Play, Image, Clock, Ratio, Loader2, AlertCircle, CheckCircle2, Video } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"

type VideoStyle = "cinematic" | "anime" | "realistic" | "artistic" | "3d"
type AspectRatio = "16:9" | "9:16" | "1:1" | "4:3"
type Duration = "5s" | "10s" | "15s"

type GenerationStatus = "idle" | "generating" | "complete" | "error"

interface GenerationResult {
  videoUrl?: string
  thumbnailUrl?: string
  message?: string
  isPreview?: boolean
  brief?: {
    title: string
    motionDirection: string
    recommendedNextStep: string
  }
}

const styles: { value: VideoStyle; label: string; description: string }[] = [
  { value: "cinematic", label: "Cinematic", description: "Hollywood-style visuals" },
  { value: "anime", label: "Anime", description: "Japanese animation style" },
  { value: "realistic", label: "Realistic", description: "Photorealistic footage" },
  { value: "artistic", label: "Artistic", description: "Creative and abstract" },
  { value: "3d", label: "3D Render", description: "CGI and 3D graphics" },
]

const aspectRatios: { value: AspectRatio; label: string; icon: string }[] = [
  { value: "16:9", label: "Landscape", icon: "▬" },
  { value: "9:16", label: "Portrait", icon: "▮" },
  { value: "1:1", label: "Square", icon: "■" },
  { value: "4:3", label: "Standard", icon: "▭" },
]

const durations: { value: Duration; label: string }[] = [
  { value: "5s", label: "5 seconds" },
  { value: "10s", label: "10 seconds" },
  { value: "15s", label: "15 seconds" },
]

export function VideoGeneratorHero() {
  const [prompt, setPrompt] = useState("")
  const [selectedStyle, setSelectedStyle] = useState<VideoStyle>("cinematic")
  const [selectedRatio, setSelectedRatio] = useState<AspectRatio>("16:9")
  const [selectedDuration, setSelectedDuration] = useState<Duration>("5s")
  const [status, setStatus] = useState<GenerationStatus>("idle")
  const [result, setResult] = useState<GenerationResult | null>(null)
  const [inputType, setInputType] = useState<"text" | "image">("text")

  const handleGenerate = async () => {
    if (!prompt.trim()) return

    setStatus("generating")
    setResult(null)

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt,
          style: selectedStyle,
          aspectRatio: selectedRatio,
          duration: selectedDuration,
          inputType,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Generation failed")
      }

      setResult(data)
      setStatus("complete")
    } catch (error) {
      setResult({ message: error instanceof Error ? error.message : "An error occurred" })
      setStatus("error")
    }
  }

  const handleReset = () => {
    setStatus("idle")
    setResult(null)
  }

  return (
    <section className="w-full px-6 md:px-8 pt-28 md:pt-32 pb-16 min-h-[100vh]" id="generator">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 md:mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-[#E85D2D]/10 text-[#E85D2D] px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            <span>No registration required</span>
          </div>
          <h1
            className="text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-[#202020] mb-4"
            style={{ fontFamily: "var(--font-figtree), Figtree" }}
          >
            Spark Robin AI Video Generator Preview
          </h1>
          <p
            className="text-lg md:text-xl text-[#666666] max-w-2xl mx-auto"
            style={{ fontFamily: "var(--font-figtree), Figtree" }}
          >
            Shape text-to-video and image-to-video prompts with Spark Robin before sending them to a live video provider.
          </p>
        </motion.div>

        {/* Generator Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-white rounded-lg border border-[#e5e5e5] shadow-xl overflow-hidden"
        >
          <div className="p-6 md:p-8">
            {/* Input Type Toggle */}
            <div className="flex gap-2 mb-6">
              <button
                onClick={() => setInputType("text")}
                className={cn(
                  "flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all",
                  inputType === "text"
                    ? "bg-[#E85D2D] text-white"
                    : "bg-[#f5f5f5] text-[#666666] hover:bg-[#e9e9e9]"
                )}
              >
                <Sparkles className="w-4 h-4" />
                Text to Video
              </button>
              <button
                onClick={() => setInputType("image")}
                className={cn(
                  "flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all",
                  inputType === "image"
                    ? "bg-[#E85D2D] text-white"
                    : "bg-[#f5f5f5] text-[#666666] hover:bg-[#e9e9e9]"
                )}
              >
                <Image className="w-4 h-4" />
                Image to Video
              </button>
            </div>

            {/* Prompt Input */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-[#404040] mb-2">
                {inputType === "text" ? "Describe your video" : "Describe how to animate your image"}
              </label>
              <Textarea
                placeholder={
                  inputType === "text"
                    ? "A majestic eagle soaring through golden sunset clouds over snow-capped mountains..."
                    : "Zoom slowly into the scene, add gentle particle effects and subtle camera movement..."
                }
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="min-h-[120px] text-base resize-none border-[#e5e5e5] rounded-xl focus:ring-2 focus:ring-[#E85D2D]/20 focus:border-[#E85D2D]"
              />
            </div>

            {/* Options Grid */}
            <div className="grid md:grid-cols-3 gap-6 mb-6">
              {/* Style Selector */}
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-[#404040] mb-3">
                  <Play className="w-4 h-4 text-[#E85D2D]" />
                  Style
                </label>
                <div className="space-y-2">
                  {styles.map((style) => (
                    <button
                      key={style.value}
                      onClick={() => setSelectedStyle(style.value)}
                      className={cn(
                        "w-full text-left px-3 py-2.5 rounded-lg text-sm transition-all",
                        selectedStyle === style.value
                          ? "bg-[#E85D2D]/10 text-[#E85D2D] border border-[#E85D2D]/30"
                          : "bg-[#f9f9f9] text-[#404040] hover:bg-[#f0f0f0] border border-transparent"
                      )}
                    >
                      <span className="font-medium">{style.label}</span>
                      <span className="text-xs text-[#888888] ml-2">{style.description}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Aspect Ratio */}
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-[#404040] mb-3">
                  <Ratio className="w-4 h-4 text-[#E85D2D]" />
                  Aspect Ratio
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {aspectRatios.map((ratio) => (
                    <button
                      key={ratio.value}
                      onClick={() => setSelectedRatio(ratio.value)}
                      className={cn(
                        "flex flex-col items-center gap-1 px-3 py-3 rounded-lg text-sm transition-all",
                        selectedRatio === ratio.value
                          ? "bg-[#E85D2D]/10 text-[#E85D2D] border border-[#E85D2D]/30"
                          : "bg-[#f9f9f9] text-[#404040] hover:bg-[#f0f0f0] border border-transparent"
                      )}
                    >
                      <span className="text-lg opacity-60">{ratio.icon}</span>
                      <span className="font-medium text-xs">{ratio.label}</span>
                      <span className="text-xs opacity-60">{ratio.value}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Duration */}
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-[#404040] mb-3">
                  <Clock className="w-4 h-4 text-[#E85D2D]" />
                  Duration
                </label>
                <div className="space-y-2">
                  {durations.map((dur) => (
                    <button
                      key={dur.value}
                      onClick={() => setSelectedDuration(dur.value)}
                      className={cn(
                        "w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-all",
                        selectedDuration === dur.value
                          ? "bg-[#E85D2D]/10 text-[#E85D2D] border border-[#E85D2D]/30"
                          : "bg-[#f9f9f9] text-[#404040] hover:bg-[#f0f0f0] border border-transparent"
                      )}
                    >
                      {dur.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Generate Button */}
            <Button
              onClick={handleGenerate}
              disabled={!prompt.trim() || status === "generating"}
              className="w-full py-6 text-lg font-medium bg-[#E85D2D] hover:bg-[#d04f23] text-white rounded-xl transition-all disabled:opacity-50"
            >
              {status === "generating" ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Generating your video...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5 mr-2" />
                  Preview Video Brief
                </>
              )}
            </Button>
          </div>

          {/* Result Panel */}
          <AnimatePresence>
            {(status === "complete" || status === "error") && result && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="border-t border-[#e5e5e5] bg-[#fafafa]"
              >
                <div className="p-6 md:p-8">
                  {status === "complete" && result.isPreview && (
                    <div className="flex items-start gap-3 mb-4 p-4 bg-amber-50 border border-amber-200 rounded-xl">
                      <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-amber-800">Preview Mode</p>
                        <p className="text-sm text-amber-700">
                          This deployment validates prompts and returns a structured video brief. It does not render an MP4 until a live provider is connected.
                        </p>
                      </div>
                    </div>
                  )}

                  {status === "error" ? (
                    <div className="flex items-center gap-3 text-red-600">
                      <AlertCircle className="w-5 h-5" />
                      <p>{result.message}</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-[#E85D2D]">
                        <CheckCircle2 className="w-5 h-5" />
                        <span className="font-medium">Preview Brief Created</span>
                      </div>

                      {/* Video Preview Placeholder */}
                      <div className="relative aspect-video bg-gradient-to-br from-[#202020] to-[#404040] rounded-lg overflow-hidden flex items-center justify-center">
                        <div className="text-center text-white/80">
                          <Video className="w-16 h-16 mx-auto mb-4 opacity-50" />
                          <p className="text-sm px-4">{result.message}</p>
                          {result.brief && (
                            <div className="mt-4 max-w-xl px-5 text-left text-sm leading-6 text-white/75">
                              <p className="font-medium text-white">{result.brief.title}</p>
                              <p>{result.brief.motionDirection}</p>
                              <p className="mt-2 text-white/60">{result.brief.recommendedNextStep}</p>
                            </div>
                          )}
                          {result.videoUrl && (
                            <p className="text-xs mt-2 opacity-60">Preview: {result.videoUrl}</p>
                          )}
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <Button onClick={handleReset} variant="outline" className="flex-1">
                          Generate Another
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Trust indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 text-center"
        >
          <p className="text-sm text-[#888888]">
            Transparent preview mode. No account needed to test the Spark Robin workflow.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
