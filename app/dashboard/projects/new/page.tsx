import { createProject } from "@/lib/projects/actions"
import { Button } from "@/components/ui/button"
import { Input, Label, Textarea } from "@/components/ui/form-controls"
import { Rocket } from "lucide-react"

export default async function NewProjectPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>
}) {
  const params = await searchParams

  return (
    <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[.9fr_1.1fr]">
      <section className="glass-strong rounded-[2rem] p-8">
        <div className="mb-6 grid size-14 place-items-center rounded-2xl bg-white text-black shadow-[0_0_45px_rgba(34,211,238,0.20)]">
          <Rocket className="size-6" />
        </div>
        <h1 className="text-4xl font-black tracking-[-0.05em] text-gradient">Create a startup project</h1>
        <p className="mt-4 text-base leading-8 text-zinc-400">
          A project is the container for your startup idea. After creating it, you can generate structured AI plans and every result will be stored in the generations table.
        </p>
        <div className="mt-8 grid gap-3 text-sm text-zinc-400">
          <p className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">1. Add project context</p>
          <p className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">2. Generate with OpenAI</p>
          <p className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">3. Review saved history</p>
        </div>
      </section>

      <form action={createProject} className="glass rounded-[2rem] p-7">
        <h2 className="text-2xl font-bold tracking-tight text-white">Project details</h2>
        <p className="mt-2 text-sm leading-6 text-zinc-500">Use clear details. Better project context creates better startup plans.</p>

        {params.error ? (
          <div className="mt-5 rounded-2xl border border-red-400/20 bg-red-400/10 p-3 text-sm text-red-100">
            {params.error}
          </div>
        ) : null}

        <div className="mt-6 space-y-5">
          <div className="space-y-2">
            <Label>Project name</Label>
            <Input name="name" required placeholder="FounderOS AI" />
          </div>
          <div className="space-y-2">
            <Label>Industry</Label>
            <Input name="industry" placeholder="B2B SaaS, Fintech, Health AI..." />
          </div>
          <div className="space-y-2">
            <Label>Target audience</Label>
            <Input name="target_audience" placeholder="Early-stage founders, agency owners..." />
          </div>
          <div className="space-y-2">
            <Label>Description</Label>
            <Textarea name="description" placeholder="Describe the startup opportunity, customer pain, or product direction." />
          </div>
          <Button className="w-full" type="submit">Create project and continue</Button>
        </div>
      </form>
    </div>
  )
}
