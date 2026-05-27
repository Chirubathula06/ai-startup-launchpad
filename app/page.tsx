import Link from "next/link"
import { ArrowRight, BrainCircuit, CheckCircle2, Database, LockKeyhole, Rocket, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function LandingPage() {
  return (
    <main className="relative min-h-screen overflow-hidden px-5">
      <div className="absolute left-1/2 top-[-260px] -z-10 size-[620px] -translate-x-1/2 rounded-full bg-cyan-400/20 blur-[140px]" />
      <div className="absolute right-[-220px] top-36 -z-10 size-[520px] rounded-full bg-violet-500/20 blur-[150px]" />

      <header className="mx-auto flex max-w-6xl items-center justify-between py-8">
        <Link href="/" className="flex items-center gap-3">
          <div className="grid size-11 place-items-center rounded-2xl bg-white text-black shadow-[0_0_45px_rgba(34,211,238,0.18)]">
            <Rocket className="size-5" />
          </div>
          <div>
            <p className="text-sm font-bold text-white">AI Startup Launchpad</p>
            <p className="text-xs text-zinc-500">Full-stack SaaS MVP</p>
          </div>
        </Link>
        <Link href="/login">
          <Button variant="secondary">Login</Button>
        </Link>
      </header>

      <section className="mx-auto grid max-w-6xl items-center gap-12 pb-24 pt-16 lg:grid-cols-[1.05fr_.95fr] lg:pt-24">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm font-medium text-cyan-100">
            <Sparkles className="size-4" />
            Real workflow: projects, OpenAI, Supabase history
          </div>

          <h1 className="max-w-4xl text-balance text-5xl font-black tracking-[-0.07em] text-gradient sm:text-7xl lg:text-8xl">
            Turn raw startup ideas into structured launch plans.
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-zinc-400">
            AI Startup Launchpad is a working full-stack SaaS MVP. Users sign up, create real startup projects, generate AI strategy plans with OpenAI, save every result to Supabase, and review project history from a protected dashboard.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/signup">
              <Button className="h-12 px-6">
                Start building <ArrowRight className="size-4" />
              </Button>
            </Link>
            <Link href="/login">
              <Button variant="secondary" className="h-12 px-6">
                Open dashboard
              </Button>
            </Link>
          </div>

          <div className="mt-10 grid gap-3 text-sm text-zinc-400 sm:grid-cols-3">
            {["Supabase Auth protected", "Real database records", "OpenAI generation route"].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-cyan-300" />
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="glass-strong relative rounded-[2rem] p-4">
          <div className="absolute -inset-1 -z-10 rounded-[2rem] bg-gradient-to-r from-cyan-400/20 via-violet-500/20 to-fuchsia-500/10 blur-2xl" />
          <div className="rounded-[1.5rem] border border-white/10 bg-black/35 p-5">
            <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="text-sm text-cyan-200">Launch Plan Preview</p>
                <h2 className="mt-1 text-2xl font-bold tracking-tight text-white">AI-Generated Launch Plan</h2>
              </div>
              <div className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-200">
                Saved
              </div>
            </div>

            <div className="grid gap-3">
              {[
                [BrainCircuit, "AI Strategy", "Positioning, customer profile, and MVP roadmap."],
                [Database, "Supabase History", "Every generation is attached to a real project."],
                [LockKeyhole, "Protected Workspace", "Only the authenticated owner can view records."],
              ].map(([Icon, title, text]) => {
                const IconComponent = Icon as typeof BrainCircuit
                return (
                  <div key={title as string} className="rounded-2xl border border-white/10 bg-white/[0.055] p-4">
                    <div className="flex items-start gap-3">
                      <div className="grid size-10 place-items-center rounded-xl bg-cyan-300/10 text-cyan-200">
                        <IconComponent className="size-5" />
                      </div>
                      <div>
                        <p className="font-semibold text-white">{title as string}</p>
                        <p className="mt-1 text-sm leading-6 text-zinc-400">{text as string}</p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
