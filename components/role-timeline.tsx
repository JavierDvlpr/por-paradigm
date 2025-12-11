"use client"

import type { Entity } from "@/lib/por-core"

interface RoleTimelineProps {
  entity: Entity
}

export default function RoleTimeline({ entity }: RoleTimelineProps) {
  if (entity.timeline.length === 0) {
    return <p className="text-sm text-muted-foreground text-center py-8">No hay eventos en la línea de tiempo</p>
  }

  return (
    <div className="space-y-4">
      {entity.timeline.map((event, index) => (
        <div key={index} className="flex gap-4">
          <div className="flex flex-col items-center">
            <div
              className={`w-4 h-4 rounded-full border-2 ${
                event.type === "assigned" ? "bg-primary border-primary" : "bg-destructive border-destructive"
              }`}
            />
            {index < entity.timeline.length - 1 && (
              <div className={`w-0.5 h-12 ${event.type === "assigned" ? "bg-primary" : "bg-destructive"}`} />
            )}
          </div>
          <div className="pb-4">
            <div className="flex items-baseline gap-2 mb-1">
              <span className="font-medium text-foreground">
                {event.type === "assigned" ? "Rol asignado" : "Rol removido"}
              </span>
              <span className="text-xs text-muted-foreground">{event.time.toLocaleTimeString("es-ES")}</span>
            </div>
            <p className="text-sm text-muted-foreground">{event.role}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
