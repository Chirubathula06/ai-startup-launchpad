import { jsPDF } from "jspdf"
import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function GET(
  request: Request,
  { params }: { params: Promise<{ generationId: string }> }
) {
  try {
    const { generationId } = await params
    const supabase = await createClient()

    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { data: generation, error } = await supabase
      .from("generations")
      .select("*")
      .eq("id", generationId)
      .eq("user_id", user.id)
      .single()

    if (error || !generation) {
      return NextResponse.json({ error: "Generation not found" }, { status: 404 })
    }

    const output = generation.output || {}
    const doc = new jsPDF()

    let y = 20

    const addText = (text: string, size = 12) => {
      doc.setFontSize(size)
      const lines = doc.splitTextToSize(text, 170)

      lines.forEach((line: string) => {
        if (y > 280) {
          doc.addPage()
          y = 20
        }

        doc.text(line, 20, y)
        y += 8
      })

      y += 4
    }

    const addSection = (title: string, value?: string) => {
      if (!value) return

      addText(title, 16)
      addText(value, 11)
    }

    const addList = (title: string, items?: string[]) => {
      if (!items?.length) return

      addText(title, 16)

      items.forEach((item) => {
        addText(`• ${item}`, 11)
      })
    }

    addText(output.startup_name || "Startup Strategy", 22)
    addText(output.one_liner || "", 12)

    addSection("Problem", output.problem)
    addSection("Solution", output.solution)
    addSection("Target Customer", output.target_customer)
    addSection("Pricing Model", output.pricing_model)
    addSection("Competitive Advantage", output.competitive_advantage)

    addList("MVP Features", output.mvp_features)
    addList("Go-To-Market Plan", output.go_to_market)
    addList("Next Execution Steps", output.next_steps)

    const pdfArrayBuffer = doc.output("arraybuffer")

    return new Response(pdfArrayBuffer, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${
          output.startup_name || "startup-plan"
        }.pdf"`,
      },
    })
  } catch (error) {
    console.error("PDF generation error:", error)

    return NextResponse.json(
      { error: "Failed to generate PDF" },
      { status: 500 }
    )
  }
}