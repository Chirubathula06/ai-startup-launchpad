import Link from "next/link"
import { FolderKanban, LayoutDashboard, PlusCircle, Rocket } from "lucide-react"
import { logout } from "@/lib/auth/actions"
import { Button } from "@/components/ui/button"

const links = [
  { href: "/dashboard", label: "Command Center", icon: LayoutDashboard },
  { href: "/dashboard/projects", label: "Startup Projects", icon: FolderKanban },
  { href: "/dashboard/projects/new", label: "Create Project", icon: PlusCircle },
]

export function Sidebar() {
  return (
    <aside className="hidden w-64 min-h-screen shrink-0 border-r border-white/10 bg-black/25 p-5 backdrop-blur-2xl lg:block">
      <div className="mb-10 flex items-center gap-3">
        <div className="relative grid size-12 place-items-center rounded-2xl bg-white text-black shadow-[0_0_45px_rgba(34,211,238,0.20)]">
          <div className="absolute inset-0 rounded-2xl bg-cyan-300/30 blur-xl" />
          <Rocket className="relative size-5" />
        </div>
        <div>
          <p className="text-sm font-black tracking-tight text-white">AI Launchpad</p>
          <p className="text-xs text-zinc-500">MVP Workspace</p>
        </div>
      </div>

      <nav className="space-y-2">
        {links.map((item) => (
          <Link
            key={item.href}
            className="group flex items-center gap-3 rounded-2xl px-3 py-3 text-sm font-medium text-zinc-400 transition hover:bg-white/[0.075] hover:text-white"
            href={item.href}
          >
            <span className="grid size-8 place-items-center rounded-xl bg-white/[0.045] text-zinc-400 transition group-hover:bg-cyan-300/10 group-hover:text-cyan-200">
              <item.icon className="size-4" />
            </span>
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="glass mt-10 rounded-3xl p-4">
        <p className="text-sm font-semibold text-white">Workflow</p>
        <p className="mt-2 text-xs leading-5 text-zinc-500">
          Create one project, generate structured AI strategy, and save every result to Supabase.
        </p>
      </div>

      <form action={logout} className="mt-5">
        <Button variant="secondary" className="w-full" type="submit">Logout</Button>
      </form>
    </aside>
  )
}
