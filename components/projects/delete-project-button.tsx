"use client"

import { useTransition } from "react"
import { useRouter } from "next/navigation"
import { Trash2 } from "lucide-react"
import { deleteProject } from "@/lib/projects/actions"
import { Button } from "@/components/ui/button"

export function DeleteProjectButton({ projectId }: { projectId: string }) {
  const router = useRouter()
  const [pending, startTransition] = useTransition()

  return (
    <Button
      variant="danger"
      disabled={pending}
      onClick={() => {
        if (!confirm("Delete this project and all saved generations?")) return
        startTransition(async () => {
          await deleteProject(projectId)
          router.refresh()
        })
      }}
      type="button"
    >
      <Trash2 className="size-4" />
      {pending ? "Deleting..." : "Delete Project"}
    </Button>
  )
}
