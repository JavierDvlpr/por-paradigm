"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Users, Trash2 } from "lucide-react"

interface Entity {
  id: string
  name: string
  roles: string[]
}

interface EntityListProps {
  entities: Entity[]
  selectedId: string | null
  onSelect: (id: string) => void
  onDelete: (id: string) => void
  availableRoles: Record<string, { name: string; color: string }>
}

export default function EntityList({ entities, selectedId, onSelect, onDelete, availableRoles }: EntityListProps) {
  return (
    <Card className="border-primary/20">
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <Users className="w-5 h-5" />
          Entidades Creadas ({entities.length})
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {entities.map((entity) => (
            <div
              key={entity.id}
              onClick={() => onSelect(entity.id)}
              className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                selectedId === entity.id
                  ? "border-primary bg-primary/10"
                  : "border-border hover:border-primary/50 bg-card"
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="font-bold text-foreground">{entity.name}</h3>
                  <p className="text-xs text-muted-foreground">
                    {entity.roles.length} rol{entity.roles.length !== 1 ? "es" : ""}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation()
                    onDelete(entity.id)
                  }}
                  className="text-destructive hover:bg-destructive/10"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
              {entity.roles.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {entity.roles.map((role) => {
                    const roleInfo = availableRoles[role as keyof typeof availableRoles]
                    return (
                      <span key={role} className={`px-2 py-1 rounded text-xs font-semibold ${roleInfo.color}`}>
                        {roleInfo.name}
                      </span>
                    )
                  })}
                </div>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
