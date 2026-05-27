import { NextResponse } from "next/server"
import OpenAI from "openai"
import { createClient } from "@/lib/supabase/server"

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
})

export async function POST(req: Request) {
  try {
    const supabase = await createClient()

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await req.json()

    const {
      projectId,
      startupIdea,
      industry,
      targetAudience,
      problemStatement,
    } = body

    if (!projectId || !startupIdea || !industry || !targetAudience || !problemStatement) {
      return NextResponse.json(
        { error: "All fields are required." },
        { status: 400 }
      )
    }

    const prompt = `
Create a detailed startup launch plan.

Startup idea: ${startupIdea}
Industry: ${industry}
Target audience: ${targetAudience}
Problem statement: ${problemStatement}

Return ONLY valid JSON using this exact structure:
{
  "startup_name": "string",
  "one_liner": "string",
  "problem": "string",
  "solution": "string",
  "target_customer": "string",
  "mvp_features": ["string"],
  "go_to_market": ["string"],
  "pricing_model": "string",
  "competitive_advantage": "string",
  "landing_page_headline": "string",
  "next_steps": ["string"]
}
`

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content:
            "You are an expert startup strategist. Always return complete valid JSON only.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
    })

    const raw = completion.choices[0]?.message?.content

    if (!raw) {
      return NextResponse.json(
        { error: "OpenAI returned an empty response." },
        { status: 500 }
      )
    }

    let output

    try {
      output = JSON.parse(raw)
    } catch {
      return NextResponse.json(
        { error: "OpenAI returned invalid JSON." },
        { status: 500 }
      )
    }

    const { data, error } = await supabase
      .from("generations")
      .insert({
        user_id: user.id,
        project_id: projectId,
        startup_idea: startupIdea,
        industry,
        target_audience: targetAudience,
        problem_statement: problemStatement,
        prompt,
        output,
        model: "gpt-4o-mini",
      })
      .select()
      .single()

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ generation: data })
  } catch (error) {
    console.error("Generate API error:", error)

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "AI generation failed.",
      },
      { status: 500 }
    )
  }
}