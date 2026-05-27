import * as React from "react"
import { cn } from "@/lib/utils"

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger"
}

export function Button({ className, variant = "primary", ...props }: ButtonProps) {
  const styles = {
    primary:
      "bg-white text-black shadow-[0_0_40px_rgba(34,211,238,0.12)] hover:bg-cyan-50 hover:shadow-[0_0_54px_rgba(34,211,238,0.20)]",
    secondary:
      "border border-white/12 bg-white/[0.075] text-white hover:border-cyan-300/30 hover:bg-white/[0.12]",
    ghost: "text-zinc-300 hover:bg-white/10 hover:text-white",
    danger:
      "border border-red-400/25 bg-red-500/10 text-red-100 hover:bg-red-500/18 hover:border-red-300/40",
  }

  return (
    <button
      className={cn(
        "inline-flex h-11 items-center justify-center gap-2 rounded-2xl px-5 text-sm font-semibold transition-all duration-200 disabled:pointer-events-none disabled:opacity-60 active:scale-[0.98]",
        styles[variant],
        className
      )}
      {...props}
    />
  )
}
