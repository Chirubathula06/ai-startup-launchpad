"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { CheckCircle2, Loader2, Sparkles, Wand2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input, Label, Textarea } from "@/components/ui/form-controls"

type Generation = {
  id: string
  output: StartupPlan
}

export type StartupPlan = {
  startup_name?: string
  one_liner?: string
  target_customer?: string
  problem?: string
  solution?: string
  positioning?: string
  pricing_model?: string
  competitive_advantage?: string
  mvp_features?: string[]
  go_to_market?: string[]
  next_steps?: string[]
}

export function StartupGeneratorForm({ projectId }: { projectId: string }) {
  const router = useRouter()
  const [generation, setGeneration] = useState<Generation | null>(null)
  const [error, setError] = useState("")
  const [pending, startTransition] = useTransition()

  async function onSubmit(formData: FormData) {
    setError("")
    setGeneration(null)

    const payload = {
      projectId,
      startupIdea: String(formData.get("startupIdea") || ""),
      industry: String(formData.get("industry") || ""),
      targetAudience: String(formData.get("targetAudience") || ""),
      problemStatement: String(formData.get("problemStatement") || ""),
    }

    startTransition(async () => {
      try {
        const res = await fetch("/api/generate", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        })

        const data = await res.json()

        if (!res.ok) {
          throw new Error(data.error || "Generation failed.")
        }

        setGeneration(data.generation)
        router.refresh()
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unexpected error.")
      }
    })
  }

  return (
    <section className="glass rounded-[2rem] p-6 sm:p-7">
      <form action={onSubmit} className="mx-auto max-w-3xl">
        <div className="mb-6">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm font-medium text-cyan-100">
            <Wand2 className="size-4" />
            OpenAI strategy generator
          </div>

          <h2 className="text-3xl font-black tracking-tight text-white">
            Generate AI startup strategy
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-400">
            Enter startup details. The generated plan will be saved to Supabase
            and shown in the saved history below.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div className="space-y-2">
            <Label>Startup idea</Label>
            <Input
              name="startupIdea"
              required
              placeholder="AI career roadmap generator for students"
            />
          </div>

          <div className="space-y-2">
            <Label>Industry</Label>
            <Input name="industry" required placeholder="EdTech AI" />
          </div>

          <div className="space-y-2 md:col-span-2">
            <Label>Target audience</Label>
            <Input
              name="targetAudience"
              required
              placeholder="College students and job seekers"
            />
          </div>

          <div className="space-y-2 md:col-span-2">
            <Label>Problem statement</Label>
            <Textarea
              name="problemStatement"
              required
              placeholder="Students feel confused about what skills, projects, and technologies they should learn to get software jobs."
            />
          </div>
        </div>

        {error ? (
          <div className="mt-5 rounded-2xl border border-red-400/20 bg-red-400/10 p-4 text-sm text-red-100">
            {error}
          </div>
        ) : null}

        {generation ? (
          <div className="mt-5 rounded-2xl border border-emerald-400/20 bg-emerald-400/10 p-4 text-sm text-emerald-100">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 size-5 shrink-0" />
              <div>
                <p className="font-semibold">AI plan generated successfully.</p>
                <p className="mt-1 text-emerald-100/80">
                  Scroll to saved generation history and click{" "}
                  <span className="font-semibold text-white">View Plan</span> to
                  open the full strategy.
                </p>
              </div>
            </div>
          </div>
        ) : null}

        <Button className="mt-6 h-12 w-full" disabled={pending} type="submit">
          {pending ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Generating and saving...
            </>
          ) : (
            <>
              <Sparkles className="size-4" />
              Generate AI Startup Plan
            </>
          )}
        </Button>
      </form>
    </section>
  )
}

export function StartupPlanOutput({ output }: { output: StartupPlan }) {
  return (
    <div className="space-y-5">
      <div className="rounded-[1.7rem] border border-cyan-300/20 bg-cyan-300/10 p-5">
        <p className="mb-2 text-sm font-semibold text-cyan-200">
          AI Startup Strategy
        </p>

        <h3 className="text-4xl font-black tracking-tight text-white">
          {output.startup_name || "Startup Plan"}
        </h3>

        <p className="mt-4 text-base leading-7 text-cyan-50">
          {output.one_liner}
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card title="Problem" value={output.problem} />
        <Card title="Solution" value={output.solution} />
        <Card title="Target Customer" value={output.target_customer} />
        <Card title="Pricing Model" value={output.pricing_model} />
      </div>

      <List title="MVP Features" items={output.mvp_features} />
      <List title="Go-To-Market" items={output.go_to_market} />
      <List title="Next Steps" items={output.next_steps} />
    </div>
  )
}

function Card({ title, value }: { title: string; value?: string }) {
  if (!value) return null

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
      <p className="text-sm font-semibold text-cyan-200">{title}</p>
      <p className="mt-3 text-sm leading-7 text-zinc-300">{value}</p>
    </div>
  )
}

function List({ title, items }: { title: string; items?: string[] }) {
  if (!items?.length) return null

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
      <p className="text-sm font-semibold text-cyan-200">{title}</p>

      <ul className="mt-4 space-y-3">
        {items.map((item, index) => (
          <li key={index} className="flex gap-3 text-sm leading-7 text-zinc-300">
            <span className="mt-2 size-1.5 rounded-full bg-cyan-300" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}