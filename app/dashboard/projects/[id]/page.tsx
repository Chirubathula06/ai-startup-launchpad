import { notFound } from "next/navigation"

import { createClient } from "@/lib/supabase/server"
import { DeleteProjectButton } from "@/components/projects/delete-project-button"
import { StartupGeneratorForm } from "@/components/generator/startup-generator-form"
import { EmptyState } from "@/components/empty-state"
import Link from "next/link"

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) notFound()

  const { data: project, error: projectError } = await supabase
    .from("projects")
    .select("*")
    .eq("id", id)
    .eq("user_id", user.id)
    .single()

  if (projectError || !project) notFound()

  const { data: generations, error: generationsError } = await supabase
    .from("generations")
    .select("*")
    .eq("project_id", project.id)
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })

  if (generationsError) throw generationsError

  return (
    <div className="space-y-6">
      <section className="glass-strong relative overflow-hidden rounded-[2rem] p-6 sm:p-8">
        <div className="absolute right-[-120px] top-[-120px] size-72 rounded-full bg-cyan-300/15 blur-3xl" />

        <div className="relative flex flex-col justify-between gap-6 xl:flex-row xl:items-start">
          <div>
            <p className="text-sm font-semibold text-cyan-200">
              {project.industry || "Startup Project"}
            </p>

            <h1 className="mt-3 text-4xl font-black tracking-[-0.055em] text-gradient sm:text-5xl">
              {project.name}
            </h1>

            <p className="mt-4 max-w-3xl text-base leading-8 text-zinc-400">
              {project.description || "No description yet."}
            </p>

            {project.target_audience ? (
              <p className="mt-4 inline-flex rounded-full border border-white/10 bg-white/[0.055] px-4 py-2 text-sm font-medium text-zinc-300">
                Target audience: {project.target_audience}
              </p>
            ) : null}
          </div>

          <DeleteProjectButton projectId={project.id} />
        </div>
      </section>

      <StartupGeneratorForm projectId={project.id} />

      <section className="glass rounded-[2rem] p-6 sm:p-7">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-3xl font-black tracking-[-0.04em] text-white">
              Saved generation history
            </h2>

            <p className="mt-2 text-sm leading-6 text-zinc-500">
              Compact list of AI startup plans saved to this project.
            </p>
          </div>

          <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-xs font-medium text-cyan-200">
            {generations?.length || 0} saved
          </span>
        </div>

        {!generations?.length ? (
          <div className="mt-6">
            <EmptyState
              title="No saved AI plans yet"
              description="Use the generator above to create and save the first structured startup plan for this project."
            />
          </div>
        ) : (
          <div className="mt-6 space-y-4">
  {generations.map((generation) => {
    const output = generation.output || {}

    return (
      <div
        key={generation.id}
        className="rounded-2xl border border-white/10 bg-white/[0.035] p-5 transition hover:border-cyan-400/30"
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-xl font-bold text-white">
              {output.startup_name ||
                generation.startup_idea ||
                "Saved Startup Plan"}
            </h3>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-400">
              {output.one_liner ||
                output.problem ||
                "AI-generated startup strategy saved to this project."}
            </p>

            <p className="mt-3 text-xs text-zinc-500">
              Saved{" "}
              {new Date(generation.created_at).toLocaleString()} ·{" "}
              {generation.model || "gpt-4o-mini"}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-200">
              Saved
            </span>

            <Link
  href={`/dashboard/projects/${project.id}/generations/${generation.id}`}
  className="rounded-xl border border-white/10 bg-white/10 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/15"
>
  View Plan
</Link>
          </div>
        </div>
      </div>
    )
  })}
</div>
        )}
      </section>
    </div>
  )
}