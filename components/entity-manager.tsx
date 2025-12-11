"use client"

import { useState } from "react"
import type { Entity } from "@/lib/por-core"
import RoleAssigner from "./role-assigner"
import RoleTimeline from "./role-timeline"
import ActionExecutor from "./action-executor"

interface EntityManagerProps {
  entity: Entity
  entities: Entity[]
  onSelectEntity: (entity: Entity) => void
  onAssignRole: (roleName: string) => void
  onRemoveRole: (roleName: string) => void
  onExecuteAction: (actionName: string, ...args: any[]) => void
  onDelete: (id: string) => void
}

export default function EntityManager({
  entity,
  entities,
  onSelectEntity,
  onAssignRole,
  onRemoveRole,
  onExecuteAction,
  onDelete,
}: EntityManagerProps) {
  const [activeTab, setActiveTab] = useState<"roles" | "timeline" | "actions">("roles")

  return (
    <div className="space-y-6">
      <div className="border border-border rounded-lg p-6 bg-card">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-2xl font-bold text-foreground">{entity.name}</h3>
            <p className="text-sm text-muted-foreground">ID: {entity.id}</p>
          </div>
          <button
            onClick={() => onDelete(entity.id)}
            className="px-4 py-2 bg-destructive/10 text-destructive rounded-lg text-sm font-medium hover:bg-destructive/20 transition-colors"
          >
            Eliminar
          </button>
        </div>

        <div className="flex gap-2 border-b border-border mb-6">
          {["roles", "timeline", "actions"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`px-4 py-2 font-medium text-sm transition-colors ${
                activeTab === tab
                  ? "text-primary border-b-2 border-primary -mb-[2px]"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab === "roles" && "Roles"}
              {tab === "timeline" && "Línea de Tiempo"}
              {tab === "actions" && "Acciones"}
            </button>
          ))}
        </div>

        {activeTab === "roles" && (
          <RoleAssigner entity={entity} onAssignRole={onAssignRole} onRemoveRole={onRemoveRole} />
        )}

        {activeTab === "timeline" && <RoleTimeline entity={entity} />}

        {activeTab === "actions" && <ActionExecutor entity={entity} onExecuteAction={onExecuteAction} />}
      </div>

      <div className="border border-border rounded-lg p-6 bg-card">
        <h4 className="font-semibold mb-3 text-foreground">Otras Entidades</h4>
        <div className="flex flex-wrap gap-2">
          {entities.map((e) => (
            <button
              key={e.id}
              onClick={() => onSelectEntity(e)}
              className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                e.id === entity.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              {e.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
