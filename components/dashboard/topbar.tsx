import Link from "next/link"
import {
  PlusCircle,
  Rocket,
  ShieldCheck,
} from "lucide-react"

import { logout } from "@/lib/auth/actions"
import { Button } from "@/components/ui/button"
import { MobileSidebar } from "@/components/dashboard/mobile-sidebar"

export function Topbar({
  email,
}: {
  email?: string | null
}) {
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-[#03040a]/72 px-4 py-4 backdrop-blur-2xl lg:px-6">
      <div className="flex items-center justify-between gap-4">

        {/* LEFT */}
        <div className="flex items-center gap-3">

          {/* Mobile Sidebar Button */}
          <MobileSidebar />

          {/* User Status */}
          <div className="hidden sm:block">
            <div className="flex items-center gap-2 text-xs font-medium text-emerald-200">
              <ShieldCheck className="size-3.5" />

              <span>Protected dashboard</span>
            </div>

            <p className="mt-1 text-sm text-zinc-400">
              Signed in as{" "}
              <span className="font-semibold text-white">
                {email}
              </span>
            </p>
          </div>
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-2">

          <Link
            className="hidden sm:inline-flex"
            href="/dashboard/projects/new"
          >
            <Button>
              <PlusCircle className="size-4" />
              New Project
            </Button>
          </Link>

          <form action={logout}>
            <Button variant="secondary" type="submit">
              Logout
            </Button>
          </form>

        </div>
      </div>
    </header>
  )
}