"use client"

import { useState } from "react"
import { Entity, RoleRegistry } from "@/lib/por-core"
import EntityCreator from "./entity-creator"
import EntityManager from "./entity-manager"

interface EntityLabProps {
  onLog: (message: string) => void
}

export default function EntityLab({ onLog }: EntityLabProps) {
  const [entities, setEntities] = useState<Entity[]>([])
  const [selectedEntity, setSelectedEntity] = useState<Entity | null>(null)

  const createEntity = (name: string) => {
    const newEntity = new Entity(Date.now().toString(), name)
    setEntities((prev) => [...prev, newEntity])
    setSelectedEntity(newEntity)
    onLog(`Entidad creada: ${name}`)
  }

  const assignRole = (roleName: string) => {
    if (!selectedEntity) return

    try {
      selectedEntity.assignRole(roleName)
      const role = RoleRegistry.get(roleName)
      onLog(`${selectedEntity.name} asignó rol: ${role?.name}`)
      setSelectedEntity({ ...selectedEntity })
      setEntities([...entities])
    } catch (error) {
      onLog(`Error al asignar rol: ${error instanceof Error ? error.message : "error desconocido"}`)
    }
  }

  const removeRole = (roleName: string) => {
    if (!selectedEntity) return

    selectedEntity.removeRole(roleName)
    const role = RoleRegistry.get(roleName)
    onLog(`${selectedEntity.name} removió rol: ${role?.name}`)
    setSelectedEntity({ ...selectedEntity })
    setEntities([...entities])
  }

  const executeAction = (actionName: string, ...args: any[]) => {
    if (!selectedEntity) return

    const result = selectedEntity.executeAction(actionName, ...args)
    if (result) {
      onLog(result)
    }
  }

  const deleteEntity = (id: string) => {
    setEntities((prev) => prev.filter((e) => e.id !== id))
    if (selectedEntity?.id === id) {
      setSelectedEntity(null)
    }
    onLog(`Entidad eliminada`)
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold mb-2 text-foreground">Laboratorio POR</h2>
        <p className="text-muted-foreground">Crea entidades, asigna roles y ejecuta acciones</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <EntityCreator onCreate={createEntity} />
        </div>

        <div className="lg:col-span-2">
          {selectedEntity ? (
            <EntityManager
              entity={selectedEntity}
              entities={entities}
              onSelectEntity={setSelectedEntity}
              onAssignRole={assignRole}
              onRemoveRole={removeRole}
              onExecuteAction={executeAction}
              onDelete={deleteEntity}
            />
          ) : (
            <div className="border border-border rounded-lg p-12 bg-card text-center">
              <p className="text-muted-foreground">Crea una entidad para comenzar</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
