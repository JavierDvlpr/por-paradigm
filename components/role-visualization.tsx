"use client"

import { RoleRegistry } from "@/lib/por-core"

export default function RoleVisualization() {
  const allRoles = RoleRegistry.getAllNames()

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold mb-2 text-foreground">Visualización de Roles</h2>
        <p className="text-muted-foreground">Estructura y relaciones entre roles</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {allRoles.map((roleName) => {
          const role = RoleRegistry.get(roleName)
          const capabilities = Object.keys(role?.capabilities || {})

          return (
            <div key={roleName} className="border border-border rounded-lg p-6 bg-card">
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-foreground">{role?.name}</h3>
                <p className="text-sm text-muted-foreground">{role?.description}</p>
              </div>

              {role?.requires && role.requires.length > 0 && (
                <div className="mb-4 p-3 bg-accent/10 rounded border border-accent/20">
                  <p className="text-xs font-medium text-accent mb-2">Requiere:</p>
                  <div className="flex flex-wrap gap-2">
                    {role.requires.map((req) => {
                      const reqRole = RoleRegistry.get(req)
                      return (
                        <span key={req} className="text-xs px-2 py-1 bg-accent/20 text-accent rounded">
                          {reqRole?.name}
                        </span>
                      )
                    })}
                  </div>
                </div>
              )}

              <div>
                <p className="text-xs font-medium text-foreground mb-2">Acciones disponibles:</p>
                <div className="space-y-1">
                  {capabilities.map((cap) => (
                    <div key={cap} className="text-sm text-muted-foreground pl-3 border-l-2 border-primary/30">
                      {cap}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
