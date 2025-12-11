"use client"

import type { Entity } from "@/lib/por-core"

interface ActionExecutorProps {
  entity: Entity
  onExecuteAction: (actionName: string, ...args: any[]) => void
}

export default function ActionExecutor({ entity, onExecuteAction }: ActionExecutorProps) {
  const capabilities = entity.getCapabilities()
  const actionNames = Object.keys(capabilities)

  if (actionNames.length === 0) {
    return <p className="text-sm text-muted-foreground text-center py-8">Asigna roles para desbloquear acciones</p>
  }

  return (
    <div className="space-y-3">
      {actionNames.map((actionName) => (
        <button
          key={actionName}
          onClick={() => onExecuteAction(actionName)}
          className="w-full px-4 py-2 text-left border border-border rounded-lg bg-background hover:bg-muted transition-colors font-medium text-foreground"
        >
          {actionName}
        </button>
      ))}
    </div>
  )
}
