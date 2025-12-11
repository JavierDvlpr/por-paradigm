"use client"

import { type Entity, RoleRegistry } from "@/lib/por-core"

interface RoleAssignerProps {
  entity: Entity
  onAssignRole: (roleName: string) => void
  onRemoveRole: (roleName: string) => void
}

export default function RoleAssigner({ entity, onAssignRole, onRemoveRole }: RoleAssignerProps) {
  const allRoles = RoleRegistry.getAllNames()
  const activeRoles = entity.getRolesList()

  return (
    <div className="space-y-6">
      <div>
        <h4 className="font-semibold mb-3 text-foreground">Roles Asignados</h4>
        {activeRoles.length === 0 ? (
          <p className="text-sm text-muted-foreground">No hay roles asignados</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {activeRoles.map((roleName) => {
              const role = RoleRegistry.get(roleName)
              return (
                <div
                  key={roleName}
                  className="flex items-center gap-2 px-3 py-1 bg-primary/10 border border-primary/20 rounded-lg"
                >
                  <span className="text-sm font-medium text-primary">{role?.name}</span>
                  <button
                    onClick={() => onRemoveRole(roleName)}
                    className="ml-1 text-primary hover:text-primary/80 font-bold"
                  >
                    ✕
                  </button>
                </div>
              )
            })}
          </div>
        )}
      </div>

      <div>
        <h4 className="font-semibold mb-3 text-foreground">Roles Disponibles</h4>
        <div className="space-y-2">
          {allRoles
            .filter((r) => !activeRoles.includes(r))
            .map((roleName) => {
              const role = RoleRegistry.get(roleName)
              const requires = role?.requires || []
              const canAssign = requires.length === 0 || requires.every((r) => activeRoles.includes(r))

              return (
                <div key={roleName} className="p-3 border border-border rounded-lg bg-background/50">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="font-medium text-foreground">{role?.name}</p>
                      <p className="text-xs text-muted-foreground">{role?.description}</p>
                      {requires.length > 0 && (
                        <p className="text-xs text-accent mt-1">
                          Requiere: {requires.map((r) => RoleRegistry.get(r)?.name).join(", ")}
                        </p>
                      )}
                    </div>
                    <button
                      onClick={() => onAssignRole(roleName)}
                      disabled={!canAssign}
                      className="px-3 py-1 bg-secondary text-secondary-foreground rounded text-sm font-medium hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
                    >
                      Asignar
                    </button>
                  </div>
                </div>
              )
            })}
        </div>
      </div>
    </div>
  )
}
