"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ROLE_ACTIONS } from "@/lib/role-definitions"
import { Zap } from "lucide-react"

interface Entity {
  id: string
  name: string
  roles: string[]
}

interface LogEntry {
  id: string
  type: "role-added" | "role-removed" | "entity-created" | "action-executed"
  message: string
  timestamp: string
}

interface ActionPanelProps {
  entity: Entity
  onAddLog: (log: Omit<LogEntry, "id">) => void
}

export default function ActionPanel({ entity, onAddLog }: ActionPanelProps) {
  const [actionParams, setActionParams] = useState<Record<string, string>>({})

  const getAvailableActions = () => {
    const actions = entity.roles.flatMap((role) => {
      const roleActions = ROLE_ACTIONS[role as keyof typeof ROLE_ACTIONS] || []
      return Array.isArray(roleActions)
        ? roleActions.map((action) => ({
            action: action.action,
            role,
            placeholder: action.placeholder || `Ingresar parámetro para ${action.action.toLowerCase()}...`,
          }))
        : []
    })
    const seen = new Set<string>()
    return actions.filter(({ action }) => {
      if (seen.has(action)) return false
      seen.add(action)
      return true
    })
  }

  const executeAction = (action: string) => {
    const paramKey = `action-${action}`
    const paramValue = actionParams[paramKey]?.trim()
    if (!paramValue) return

    onAddLog({
      type: "action-executed",
      message: `${entity.name} realizó un ${action} de ${paramValue}.`,
      timestamp: new Date().toLocaleTimeString("es-ES", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      }),
    })
    setActionParams((prev) => ({ ...prev, [paramKey]: "" }))
  }

  const availableActions = getAvailableActions()

  if (availableActions.length === 0) {
    return null
  }

  return (
    <Card className="border-accent/30 bg-gradient-to-br from-card to-accent/5">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Zap className="w-5 h-5" />
          Acciones Disponibles
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {availableActions.map(({ action, placeholder }) => (
            <div key={action} className="p-4 border border-accent/30 rounded-lg bg-muted/30">
              <label className="text-sm font-semibold text-foreground block mb-2">{action}</label>
              <div className="flex gap-2">
                <Input
                  placeholder={placeholder}
                  value={actionParams[`action-${action}`] || ""}
                  onChange={(e) =>
                    setActionParams((prev) => ({
                      ...prev,
                      [`action-${action}`]: e.target.value,
                    }))
                  }
                  onKeyPress={(e) => {
                    if (e.key === "Enter") {
                      executeAction(action)
                    }
                  }}
                  className="flex-1"
                />
                <Button
                  onClick={() => executeAction(action)}
                  disabled={!actionParams[`action-${action}`]?.trim()}
                  className="bg-accent hover:bg-accent/90"
                >
                  Ejecutar
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
