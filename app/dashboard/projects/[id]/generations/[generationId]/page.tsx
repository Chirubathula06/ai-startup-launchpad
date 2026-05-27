import Link from "next/link"
import { notFound } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { StartupPlanOutput } from "@/components/generator/startup-generator-form"

export default async function GenerationDetailPage({
  params,
}: {
  params: Promise<{ id: string; generationId: string }>
}) {
  const { id, generationId } = await params
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) notFound()

  const { data: generation } = await supabase
    .from("generations")
    .select("*")
    .eq("id", generationId)
    .eq("project_id", id)
    .eq("user_id", user.id)
    .single()

  if (!generation) notFound()

  return (
    <div className="space-y-6">
      <Link
        href={`/dashboard/projects/${id}`}
        className="inline-flex text-sm text-cyan-300 hover:text-cyan-200"
      >
        ← Back to project
      </Link>

      <section className="glass rounded-[2rem] p-6">
        <h1 className="text-4xl font-black text-white">
          {generation.output?.startup_name || generation.startup_idea}
        </h1>

        <p className="mt-2 text-sm text-zinc-500">
          Saved {new Date(generation.created_at).toLocaleString()}
        </p>
        <a
    href={`/api/generations/${generation.id}/pdf`}
    target="_blank"
    rel="noreferrer"
    className="inline-flex h-11 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 px-5 text-sm font-semibold text-cyan-100 transition hover:bg-cyan-400/20"
  >
    Download PDF
  </a>
        <div className="mt-6">
          <StartupPlanOutput output={generation.output} />
        </div>
      </section>
    </div>
  )
}