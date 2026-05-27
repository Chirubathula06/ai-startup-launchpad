"use client"

import Link from "next/link"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { createBrowserClient } from "@supabase/ssr"

export default function SignupPage() {
  const router = useRouter()
  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError("")
    setMessage("")

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
        },
      },
    })

    setLoading(false)

    if (error) {
      setError(error.message)
      return
    }
    if (data.user) {
    await supabase.auth.signOut()

    setMessage("Account created successfully. Please login now.")

    setTimeout(() => {
      router.replace("/login")
      router.refresh()
    }, 800)

    return
  }
    


    if (data.user && !data.session) {
      setMessage(
        "Account created. Please confirm your email before logging in."
      )
      return
    }

    setError("Signup failed. Please try again.")
  }

  return (
    <main className="min-h-screen bg-[#05060a] text-white flex items-center justify-center px-4">
      <form
        onSubmit={handleSignup}
        className="w-full max-w-md rounded-[2rem] border border-white/10 bg-white/[0.07] p-8 backdrop-blur-xl"
      >
        <h1 className="text-3xl font-bold">Create your account</h1>
        <p className="mt-2 text-zinc-400">
          Start building AI-powered startup plans.
        </p>

        {message && (
          <div className="mt-6 rounded-xl border border-cyan-400/30 bg-cyan-400/10 p-4 text-sm text-cyan-100">
            {message}
          </div>
        )}

        {error && (
          <div className="mt-6 rounded-xl border border-red-400/30 bg-red-500/10 p-4 text-sm text-red-100">
            {error}
          </div>
        )}

        <div className="mt-6 space-y-4">
          <input
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Full name"
            required
            className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-white"
          />

          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email address"
            type="email"
            required
            className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-white"
          />

          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            type="password"
            required
            minLength={6}
            className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-white"
          />

          <button
            disabled={loading}
            className="w-full rounded-xl bg-white px-4 py-3 font-medium text-black disabled:opacity-60"
          >
            {loading ? "Creating account..." : "Create account"}
          </button>
        </div>

        <p className="mt-6 text-center text-sm text-zinc-400">
          Already have an account?{" "}
          <Link href="/login" className="text-cyan-300">
            Login
          </Link>
        </p>
      </form>
    </main>
  )
}