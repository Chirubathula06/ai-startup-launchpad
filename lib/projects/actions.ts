"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"

export async function createProject(formData: FormData) {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect("/login")

  const name = String(formData.get("name") || "").trim()
  const description = String(formData.get("description") || "").trim()
  const industry = String(formData.get("industry") || "").trim()
  const targetAudience = String(formData.get("target_audience") || "").trim()

  if (!name) redirect("/dashboard/projects/new?error=Project name is required")

  const { data, error } = await supabase
    .from("projects")
    .insert({
      user_id: user.id,
      name,
      description,
      industry,
      target_audience: targetAudience,
    })
    .select("id")
    .single()

  if (error) {
    redirect(`/dashboard/projects/new?error=${encodeURIComponent(error.message)}`)
  }

  revalidatePath("/dashboard")
  revalidatePath("/dashboard/projects")
  redirect(`/dashboard/projects/${data.id}`)
}

export async function deleteProject(projectId: string) {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect("/login")

  const { error } = await supabase
    .from("projects")
    .delete()
    .eq("id", projectId)
    .eq("user_id", user.id)

  if (error) {
    throw new Error(error.message)
  }

  revalidatePath("/dashboard")
  revalidatePath("/dashboard/projects")
  redirect("/dashboard/projects")
}
