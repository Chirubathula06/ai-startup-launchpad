import Link from "next/link"
import { Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

export function EmptyState({
  title,
  description,
  href,
  action,
}: {
  title: string
  description: string
  href?: string
  action?: string
}) {
  return (
    <div className="rounded-[1.7rem] border border-dashed border-white/14 bg-white/[0.035] p-8 text-center">
      <div className="mx-auto mb-4 grid size-12 place-items-center rounded-2xl bg-cyan-300/10 text-cyan-200 cyan-glow">
        <Sparkles className="size-5" />
      </div>
      <p className="text-lg font-bold tracking-tight text-white">{title}</p>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-zinc-500">{description}</p>
      {href && action ? (
        <Link href={href} className="mt-5 inline-flex">
          <Button>{action}</Button>
        </Link>
      ) : null}
    </div>
  )
}
