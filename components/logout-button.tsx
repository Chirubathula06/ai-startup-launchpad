"use client"

import { useRouter } from "next/navigation"
import { createBrowserClient } from "@supabase/ssr"

export function LogoutButton() {
  const router = useRouter()

  async function handleLogout() {
    const supabase = createBrowserClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    )

    await supabase.auth.signOut()

    router.push("/login")
    router.refresh()
  }

  return (
    <button
      onClick={handleLogout}
      className="rounded-2xl border border-white/10 bg-white/10 px-5 py-3 text-white hover:bg-white/20"
    >
      Logout
    </button>
  )
}