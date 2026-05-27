import Link from "next/link"
import { CalendarDays, PlusCircle, Sparkles } from "lucide-react"
import { createClient } from "@/lib/supabase/server"
import { Button } from "@/components/ui/button"
import { EmptyState } from "@/components/empty-state"

export default async function ProjectsPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return null

  const { data: projects, error } = await supabase
    .from("projects")
    .select("*, generations(count)")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })

  if (error) throw error

  return (
    <div className="space-y-6">
      <section className="glass-strong rounded-[2rem] p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm font-medium text-cyan-100">
              <Sparkles className="size-4" />
              Startup workspace
            </div>

            <h1 className="text-4xl font-black tracking-[-0.05em] text-gradient sm:text-5xl">
              Startup Projects
            </h1>

            <p className="mt-3 max-w-2xl text-zinc-400">
              Create startup workspaces, open a project, and generate AI startup plans saved in Supabase.
            </p>
          </div>

          <Link href="/dashboard/projects/new">
            <Button className="h-12 px-6">
              <PlusCircle className="size-4" />
              New Project
            </Button>
          </Link>
        </div>
      </section>

      {!projects?.length ? (
        <EmptyState
          title="No projects found"
          description="Create your first startup project to unlock AI plan generation."
          href="/dashboard/projects/new"
          action="Create Project"
        />
      ) : (
        <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <Link
              key={project.id}
              href={`/dashboard/projects/${project.id}`}
              className="glass soft-card-hover rounded-[2rem] p-5"
            >
              <div className="mb-5 flex items-start justify-between gap-4">
                <div className="grid size-12 place-items-center rounded-2xl bg-cyan-300/10 text-cyan-200 cyan-glow">
                  <Sparkles className="size-5" />
                </div>

                <span className="rounded-full bg-white/[0.06] px-3 py-1 text-xs font-semibold text-zinc-400">
                  {project.generations?.[0]?.count ?? 0} plans
                </span>
              </div>

              <h2 className="text-2xl font-black tracking-[-0.035em] text-white">
                {project.name}
              </h2>

              <p className="mt-2 text-sm font-semibold text-cyan-200">
                {project.industry || "Uncategorized startup"}
              </p>

              <p className="mt-4 line-clamp-3 text-sm leading-6 text-zinc-400">
                {project.description ||
                  "No description yet. Open this project to generate startup strategy."}
              </p>

              <div className="mt-6 flex items-center gap-2 border-t border-white/10 pt-4 text-xs text-zinc-500">
                <CalendarDays className="size-4" />
                Created {new Date(project.created_at).toLocaleDateString()}
              </div>
            </Link>
          ))}
        </section>
      )}
    </div>
  )
}