import { type NextRequest, NextResponse } from "next/server"
import { streamText } from "ai"
import { openai } from "@ai-sdk/openai"

export async function POST(request: NextRequest) {
  try {
    const { message, context } = await request.json()

    const result = streamText({
      model: openai("gpt-4o"),
      system: `You are an experienced industry mentor helping an intern. 
      Be supportive, knowledgeable, and provide practical advice. 
      Ask follow-up questions to better understand their challenges.`,
      prompt: `Student message: ${message}
      
      Context: ${context || "General mentoring session"}
      
      Provide helpful, encouraging guidance as a mentor would.`,
    })

    return result.toDataStreamResponse()//dsjsdvu 
  } catch (error) {
    console.error("Error in mentor chat:", error)
    return NextResponse.json({ success: false, error: "Failed to process chat" }, { status: 500 })
  }
}
