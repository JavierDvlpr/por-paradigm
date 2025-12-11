"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Cast as Mask, X } from "lucide-react"

interface Entity {
  id: string
  name: string
  roles: string[]
}

interface RoleSelectorProps {
  entity: Entity
  availableRoles: Record<string, { name: string; color: string }>
  onAddRole: (role: string) => void
  onRemoveRole: (role: string) => void
}

export default function RoleSelector({ entity, availableRoles, onAddRole, onRemoveRole }: RoleSelectorProps) {
  const roleKeys = Object.keys(availableRoles) as Array<keyof typeof availableRoles>
  const unassignedRoles = roleKeys.filter((role) => !entity.roles.includes(role as string))

  return (
    <Card className="border-secondary/20 bg-gradient-to-br from-card to-secondary/5">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Mask className="w-5 h-5" />
          Gestionar Roles para {entity.name}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {entity.roles.length > 0 && (
          <div>
            <h4 className="font-semibold text-sm mb-2 text-foreground">Roles Actuales</h4>
            <div className="flex flex-wrap gap-2">
              {entity.roles.map((role) => {
                const roleInfo = availableRoles[role as keyof typeof availableRoles]
                return (
                  <div
                    key={role}
                    className={`px-3 py-2 rounded-lg font-semibold text-sm flex items-center gap-2 ${roleInfo.color}`}
                  >
                    {roleInfo.name}
                    <button onClick={() => onRemoveRole(role)} className="ml-1 hover:opacity-70 transition">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* Available Roles */}
        {unassignedRoles.length > 0 && (
          <div>
            <h4 className="font-semibold text-sm mb-2 text-foreground">Roles Disponibles</h4>
            <div className="grid grid-cols-2 gap-2">
              {unassignedRoles.map((role) => {
                const roleInfo = availableRoles[role as keyof typeof availableRoles]
                return (
                  <Button
                    key={role}
                    onClick={() => onAddRole(role)}
                    variant="outline"
                    className="justify-start gap-2 border-secondary/40 hover:bg-secondary/10"
                  >
                    {roleInfo.name}
                  </Button>
                )
              })}
            </div>
          </div>
        )}

        {entity.roles.length === Object.keys(availableRoles).length && (
          <p className="text-sm text-muted-foreground text-center py-4">Todos los roles asignados</p>
        )}
      </CardContent>
    </Card>
  )
}
