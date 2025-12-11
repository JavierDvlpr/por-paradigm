"use client"

import { RoleRegistry, getSystemStats } from "@/lib/por-core"
import { useMemo } from "react"

interface DashboardProps {
  actionLogs: Array<{ id: string; message: string; timestamp: string }>
}

export default function Dashboard({ actionLogs }: DashboardProps) {
  const stats = useMemo(() => getSystemStats(), [])

  const roleStats = useMemo(() => {
    return {
      totalRoles: stats.totalRoles,
      baseRoles: stats.allRoles.filter((r) => {
        const role = RoleRegistry.get(r)
        return !role?.description?.includes("compuesto")
      }).length,
      metaRoles: stats.allRoles.filter((r) => {
        const role = RoleRegistry.get(r)
        return role?.description?.includes("compuesto")
      }).length,
    }
  }, [stats])

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold mb-2 text-foreground">Dashboard del Sistema</h2>
        <p className="text-muted-foreground">Vista general de la plataforma POR</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="border border-border rounded-lg p-6 bg-card">
          <p className="text-sm font-medium text-muted-foreground mb-2">Total de Roles</p>
          <p className="text-4xl font-bold text-primary">{roleStats.totalRoles}</p>
        </div>
        <div className="border border-border rounded-lg p-6 bg-card">
          <p className="text-sm font-medium text-muted-foreground mb-2">Roles Base</p>
          <p className="text-4xl font-bold text-secondary">{roleStats.baseRoles}</p>
        </div>
        <div className="border border-border rounded-lg p-6 bg-card">
          <p className="text-sm font-medium text-muted-foreground mb-2">MetaRoles</p>
          <p className="text-4xl font-bold text-accent">{roleStats.metaRoles}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="border border-border rounded-lg p-6 bg-card">
          <h3 className="text-lg font-semibold mb-4 text-foreground">Todos los Roles Registrados</h3>
          <div className="space-y-3">
            {stats.allRoles.map((roleName) => {
              const role = RoleRegistry.get(roleName)
              const capabilities = role?.capabilities || {}
              const capCount = Object.keys(capabilities).length

              return (
                <div key={roleName} className="border border-border rounded p-3 bg-background/50">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="font-medium text-foreground">{role?.name}</p>
                      <p className="text-xs text-muted-foreground">{role?.description}</p>
                    </div>
                    <span className="inline-block px-2 py-1 bg-primary/10 text-primary text-xs rounded font-medium">
                      {capCount} acciones
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="border border-border rounded-lg p-6 bg-card">
          <h3 className="text-lg font-semibold mb-4 text-foreground">Registros de Actividad</h3>
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {actionLogs.length === 0 ? (
              <p className="text-sm text-muted-foreground">No hay actividad registrada</p>
            ) : (
              actionLogs.map((log) => (
                <div key={log.id} className="text-sm border-l-2 border-primary/30 pl-3 py-1">
                  <p className="text-foreground">{log.message}</p>
                  <p className="text-xs text-muted-foreground">{log.timestamp}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
