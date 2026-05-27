import Link from "next/link"
import {
  ArrowRight,
  FolderKanban,
  PlusCircle,
  Sparkles,
} from "lucide-react"

import { createClient } from "@/lib/supabase/server"
import { Button } from "@/components/ui/button"
import { EmptyState } from "@/components/empty-state"

export default async function DashboardPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return null

  const { data: projects, error: projectsError } = await supabase
    .from("projects")
    .select("*, generations(count)")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })

  if (projectsError) throw projectsError

  const { data: generations, error: generationsError } = await supabase
    .from("generations")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })

  if (generationsError) throw generationsError

  const projectCount = projects?.length ?? 0
  const generationCount = generations?.length ?? 0
  const latestProjects = projects?.slice(0, 3) ?? []

  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-cyan-500/15 via-white/[0.06] to-purple-500/20 p-8 shadow-2xl shadow-cyan-950/30 md:p-12">
        <div className="absolute right-[-120px] top-[-120px] size-80 rounded-full bg-cyan-300/20 blur-3xl" />

        <div className="relative max-w-3xl">
          <span className="inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200">
            Real AI startup workflow
          </span>

          <h1 className="mt-6 text-4xl font-black tracking-tight text-white md:text-6xl">
            Build startup plans from real project data.
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-8 text-zinc-400">
            Create a project, generate an AI startup strategy, save it to
            Supabase, and review every plan from your protected workspace.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/dashboard/projects/new">
              <Button className="h-12 px-6">
                <PlusCircle className="size-4" />
                Create Project
              </Button>
            </Link>

            <Link href="/dashboard/projects">
              <Button variant="secondary" className="h-12 px-6">
                View Projects
                <ArrowRight className="size-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-2">
        <div className="glass rounded-[2rem] p-6">
          <div className="grid size-12 place-items-center rounded-2xl bg-cyan-300/10 text-cyan-200">
            <FolderKanban className="size-5" />
          </div>

          <p className="mt-6 text-4xl font-black text-white">
            {projectCount}
          </p>

          <p className="mt-2 text-sm text-zinc-400">
            Startup projects created
          </p>
        </div>

        <div className="glass rounded-[2rem] p-6">
          <div className="grid size-12 place-items-center rounded-2xl bg-purple-300/10 text-purple-200">
            <Sparkles className="size-5" />
          </div>

          <p className="mt-6 text-4xl font-black text-white">
            {generationCount}
          </p>

          <p className="mt-2 text-sm text-zinc-400">
            AI startup plans generated
          </p>
        </div>
      </section>

      <section className="glass rounded-[2rem] p-6">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-3xl font-black tracking-tight text-white">
              Recent Projects
            </h2>

            <p className="mt-2 text-sm text-zinc-500">
              Open a project to generate or review AI startup plans.
            </p>
          </div>

          <Link href="/dashboard/projects">
            <Button variant="secondary">View all</Button>
          </Link>
        </div>

        {!latestProjects.length ? (
          <EmptyState
            title="No projects yet"
            description="Create your first startup project to start generating AI plans."
            href="/dashboard/projects/new"
            action="Create Project"
          />
        ) : (
          <div className="grid gap-4 md:grid-cols-3">
            {latestProjects.map((project) => (
              <Link
                key={project.id}
                href={`/dashboard/projects/${project.id}`}
                className="rounded-2xl border border-white/10 bg-white/[0.035] p-5 transition hover:border-cyan-400/20 hover:bg-white/[0.06]"
              >
                <h3 className="text-xl font-bold text-white">
                  {project.name}
                </h3>

                <p className="mt-2 text-sm font-medium text-cyan-200">
                  {project.industry || "Startup project"}
                </p>

                <p className="mt-4 line-clamp-3 text-sm leading-6 text-zinc-400">
                  {project.description || "Open this project to add AI plans."}
                </p>

                <p className="mt-5 text-xs text-zinc-500">
                  {project.generations?.[0]?.count ?? 0} saved plans
                </p>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}