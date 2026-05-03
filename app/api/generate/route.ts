import { NextRequest, NextResponse } from "next/server"

const VALID_STYLES = ["cinematic", "anime", "realistic", "artistic", "3d"] as const
const VALID_RATIOS = ["16:9", "9:16", "1:1", "4:3"] as const
const VALID_DURATIONS = ["5s", "10s", "15s"] as const
const VALID_INPUT_TYPES = ["text", "image"] as const

type VideoStyle = (typeof VALID_STYLES)[number]
type AspectRatio = (typeof VALID_RATIOS)[number]
type Duration = (typeof VALID_DURATIONS)[number]
type InputType = (typeof VALID_INPUT_TYPES)[number]

const isOneOf = <T extends readonly string[]>(value: unknown, options: T): value is T[number] =>
  typeof value === "string" && options.includes(value)

const titleCase = (value: string) =>
  value
    .split(/[\s-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ")

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const prompt = typeof body.prompt === "string" ? body.prompt.trim() : ""

    if (!prompt) {
      return NextResponse.json({ error: "A prompt is required to preview a video brief" }, { status: 400 })
    }

    if (prompt.length > 1800) {
      return NextResponse.json({ error: "Prompt must be 1800 characters or fewer" }, { status: 400 })
    }

    const style: VideoStyle = isOneOf(body.style, VALID_STYLES) ? body.style : "cinematic"
    const aspectRatio: AspectRatio = isOneOf(body.aspectRatio, VALID_RATIOS) ? body.aspectRatio : "16:9"
    const duration: Duration = isOneOf(body.duration, VALID_DURATIONS) ? body.duration : "5s"
    const inputType: InputType = isOneOf(body.inputType, VALID_INPUT_TYPES) ? body.inputType : "text"

    const briefId = `preview-${Date.now().toString(36)}`
    const motionDirection =
      inputType === "image"
        ? "Animate the source image with controlled camera movement, restrained effects, and clear subject continuity."
        : "Generate a scene from the text prompt with coherent motion, camera direction, and visual continuity."

    return NextResponse.json({
      success: true,
      isPreview: true,
      id: briefId,
      message:
        "Preview mode: Spark Robin validated the request and created a production-ready video brief. A live video provider is not connected on this deployment.",
      brief: {
        title: `${titleCase(style)} ${duration} ${inputType === "image" ? "image-to-video" : "text-to-video"} brief`,
        prompt,
        motionDirection,
        style,
        aspectRatio,
        duration,
        inputType,
        recommendedNextStep:
          "Connect a real video provider before promising rendered MP4 downloads or commercial output rights.",
      },
      settings: {
        style,
        aspectRatio,
        duration,
        inputType,
      },
    })
  } catch (error) {
    console.error("Video preview error:", error)
    return NextResponse.json({ error: "Failed to process the Spark Robin preview request" }, { status: 500 })
  }
}

export async function GET() {
  return NextResponse.json({
    service: "Spark Robin Video Generator API",
    version: "1.0.0",
    status: "preview",
    liveProviderConnected: false,
    description:
      "Validates text-to-video and image-to-video inputs and returns a transparent preview brief. It does not claim to render real videos until a live provider is implemented.",
    endpoints: {
      generate: {
        method: "POST",
        path: "/api/generate",
        body: {
          prompt: "string (required, max 1800 characters)",
          style: "cinematic | anime | realistic | artistic | 3d",
          aspectRatio: "16:9 | 9:16 | 1:1 | 4:3",
          duration: "5s | 10s | 15s",
          inputType: "text | image",
        },
      },
    },
  })
}
