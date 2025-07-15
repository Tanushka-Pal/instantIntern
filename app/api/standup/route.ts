import { type NextRequest, NextResponse } from "next/server"
import { generateText } from "ai"
import { openai } from "@ai-sdk/openai"

export async function POST(request: NextRequest) {
  try {
    const { completed, planned, blockers, projectContext } = await request.json()

    const { text } = await generateText({
      model: openai("gpt-4o"),
      system: `You are an AI project manager providing feedback on daily standups. 
      Give constructive, encouraging feedback that helps the intern improve.`,
      prompt: `Review this standup update:
      
      Completed: ${completed.join(", ")}
      Planned: ${planned.join(", ")}
      Blockers: ${blockers.join(", ")}
      Project: ${projectContext}
      
      Provide:
      1. Positive feedback on completed work
      2. Suggestions for planned tasks
      3. Help with blockers
      4. Overall performance rating (1-5)
      5. Areas for improvement
      
      Keep it encouraging and professional.`,
    })

    return NextResponse.json({
      success: true,
      feedback: text,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error("Error processing standup:", error)
    return NextResponse.json({ success: false, error: "Failed to process standup" }, { status: 500 })
  }
}
