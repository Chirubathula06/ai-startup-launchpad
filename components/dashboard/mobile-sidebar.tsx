"use client"

import Link from "next/link"
import { useState } from "react"
import {
  FolderKanban,
  LayoutDashboard,
  Menu,
  PlusCircle,
  Rocket,
  X,
} from "lucide-react"

export function MobileSidebar() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="rounded-xl border border-white/10 bg-white/10 p-3 text-white lg:hidden"
      >
        <Menu className="h-5 w-5" />
      </button>

      {open && (
        <div className="fixed inset-0 z-[999] lg:hidden">
          <div
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />

          <aside className="absolute left-0 top-0 h-full w-72 border-r border-white/10 bg-[#050914] p-5 text-white shadow-2xl">
            <div className="mb-8 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-2xl bg-white text-black">
                  <Rocket className="h-5 w-5" />
                </div>

                <div>
                  <p className="font-semibold">AI Launchpad</p>
                  <p className="text-xs text-zinc-500">MVP Workspace</p>
                </div>
              </div>

              <button onClick={() => setOpen(false)}>
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="space-y-2">
              <MobileLink href="/dashboard" label="Command Center">
                <LayoutDashboard className="h-4 w-4" />
              </MobileLink>

              <MobileLink href="/dashboard/projects" label="Startup Projects">
                <FolderKanban className="h-4 w-4" />
              </MobileLink>

              <MobileLink href="/dashboard/projects/new" label="Create Project">
                <PlusCircle className="h-4 w-4" />
              </MobileLink>
            </nav>
          </aside>
        </div>
      )}
    </>
  )
}

function MobileLink({
  href,
  label,
  children,
}: {
  href: string
  label: string
  children: React.ReactNode
}) {
  return (
    <Link
      href={href}
      className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm text-zinc-300 hover:bg-white/10 hover:text-white"
    >
      {children}
      {label}
    </Link>
  )
}