"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import EntityList from "./entity-list"
import RoleSelector from "./role-selector"
import ActionPanel from "./action-panel"
import { Plus, Users } from "lucide-react"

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

interface InteractiveDemoProps {
  onEntitySelect: (entityId: string | null) => void
  selectedEntity: string | null
  onAddLog: (log: Omit<LogEntry, "id">) => void
}

const AVAILABLE_ROLES = {
  comprador: { name: "Comprador", color: "bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-200" },
  administrador: {
    name: "Administrador",
    color: "bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-200",
  },
  vendedor: { name: "Vendedor", color: "bg-orange-100 text-orange-800 dark:bg-orange-950 dark:text-orange-200" },
  soporte: { name: "Soporte", color: "bg-cyan-100 text-cyan-800 dark:bg-cyan-950 dark:text-cyan-200" },
  mensajero: { name: "Mensajero", color: "bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-200" },
}

export default function InteractiveDemo({ onEntitySelect, selectedEntity, onAddLog }: InteractiveDemoProps) {
  const [entities, setEntities] = useState<Entity[]>([])
  const [newEntityName, setNewEntityName] = useState("")

  const createEntity = () => {
    if (!newEntityName.trim()) return

    const newEntity: Entity = {
      id: Date.now().toString(),
      name: newEntityName,
      roles: [],
    }

    setEntities([...entities, newEntity])
    onAddLog({
      type: "entity-created",
      message: `Entidad creada: ${newEntityName}`,
      timestamp: new Date().toLocaleTimeString("es-ES", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      }),
    })
    setNewEntityName("")
    onEntitySelect(newEntity.id)
  }

  const addRole = (roleKey: string) => {
    if (!selectedEntity) return

    setEntities(
      entities.map((e) => {
        if (e.id === selectedEntity && !e.roles.includes(roleKey)) {
          const role = AVAILABLE_ROLES[roleKey as keyof typeof AVAILABLE_ROLES]
          onAddLog({
            type: "role-added",
            message: `${e.name} obtuvo el rol: ${role.name}`,
            timestamp: new Date().toLocaleTimeString("es-ES", {
              hour: "2-digit",
              minute: "2-digit",
              second: "2-digit",
            }),
          })
          return { ...e, roles: [...e.roles, roleKey] }
        }
        return e
      }),
    )
  }

  const removeRole = (roleKey: string) => {
    setEntities(
      entities.map((e) => {
        if (e.id === selectedEntity && e.roles.includes(roleKey)) {
          const role = AVAILABLE_ROLES[roleKey as keyof typeof AVAILABLE_ROLES]
          onAddLog({
            type: "role-removed",
            message: `${e.name} perdió el rol: ${role.name}`,
            timestamp: new Date().toLocaleTimeString("es-ES", {
              hour: "2-digit",
              minute: "2-digit",
              second: "2-digit",
            }),
          })
          return { ...e, roles: e.roles.filter((r) => r !== roleKey) }
        }
        return e
      }),
    )
  }

  const deleteEntity = (id: string) => {
    const entity = entities.find((e) => e.id === id)
    if (entity) {
      onAddLog({
        type: "entity-created",
        message: `Entidad eliminada: ${entity.name}`,
        timestamp: new Date().toLocaleTimeString("es-ES", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        }),
      })
    }
    setEntities(entities.filter((e) => e.id !== id))
    if (selectedEntity === id) {
      onEntitySelect(null)
    }
  }

  const currentEntity = entities.find((e) => e.id === selectedEntity)

  return (
    <div className="space-y-6">
      {/* Create Entity Section */}
      <Card className="border-accent/30 bg-gradient-to-br from-card to-accent/5">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Plus className="w-5 h-5" />
            Crear Entidad
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            <Input
              placeholder="Nombre de la entidad (ej: Juan, María)"
              value={newEntityName}
              onChange={(e) => setNewEntityName(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && createEntity()}
              className="flex-1"
            />
            <Button onClick={createEntity} disabled={!newEntityName.trim()} className="bg-accent hover:bg-accent/90">
              Crear
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Entity List Section */}
      {entities.length > 0 && (
        <EntityList
          entities={entities}
          selectedId={selectedEntity}
          onSelect={onEntitySelect}
          onDelete={deleteEntity}
          availableRoles={AVAILABLE_ROLES}
        />
      )}

      {/* Empty State */}
      {entities.length === 0 && (
        <Card className="border-dashed border-muted">
          <CardContent className="pt-12 pb-12 text-center">
            <Users className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
            <p className="text-muted-foreground">Crea tu primera entidad para comenzar</p>
          </CardContent>
        </Card>
      )}

      {/* Role Management Section */}
      {selectedEntity && currentEntity && (
        <RoleSelector
          entity={currentEntity}
          availableRoles={AVAILABLE_ROLES}
          onAddRole={addRole}
          onRemoveRole={removeRole}
        />
      )}

      {/* Actions Panel Section */}
      {selectedEntity && currentEntity && <ActionPanel entity={currentEntity} onAddLog={onAddLog} />}
    </div>
  )
}
