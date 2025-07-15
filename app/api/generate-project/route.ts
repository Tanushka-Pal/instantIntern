import { type NextRequest, NextResponse } from "next/server"
import { generateText } from "ai"
import { openai } from "@ai-sdk/openai"

export async function POST(request: NextRequest) {
  try {
    const { role, experience, interests } = await request.json()

    const { text } = await generateText({
      model: openai("gpt-4o"),
      system: `You are an AI internship coordinator that generates realistic project assignments for students. 
      Create detailed project briefs that simulate real workplace scenarios.`,
      prompt: `Generate a realistic internship project for a ${role} with ${experience} experience level, interested in ${interests}. 

      Include:
      1. Company name and brief description
      2. Project title and overview
      3. Specific tasks and deliverables
      4. Timeline (2-4 weeks)
      5. Required skills and technologies
      6. Success metrics
      7. Team structure (AI teammates)
      
      Format as JSON with these fields: company, projectTitle, description, tasks, timeline, skills, metrics, team`,
    })

    const project = JSON.parse(text)

    return NextResponse.json({
      success: true,
      project: {
        ...project,
        id: Date.now(),
        status: "assigned",
        progress: 0,
      },
    })
  } catch (error) {
    console.error("Error generating project:", error)
    return NextResponse.json({ success: false, error: "Failed to generate project" }, { status: 500 })
  }
}
