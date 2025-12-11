"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ListChecks, Trash2, UserPlus, UserMinus } from "lucide-react"

interface LogEntry {
  id: string
  type: "role-added" | "role-removed" | "entity-created"
  message: string
  timestamp: string
}

interface ActionLogsProps {
  logs: LogEntry[]
  onClear: () => void
}

const getLogIcon = (type: LogEntry["type"]) => {
  switch (type) {
    case "entity-created":
      return <UserPlus className="w-4 h-4" />
    case "role-added":
      return <UserPlus className="w-4 h-4" />
    case "role-removed":
      return <UserMinus className="w-4 h-4" />
    default:
      return <ListChecks className="w-4 h-4" />
  }
}

const getLogColor = (type: LogEntry["type"]) => {
  switch (type) {
    case "entity-created":
      return "bg-blue-50 border-blue-200 dark:bg-blue-950 dark:border-blue-800"
    case "role-added":
      return "bg-green-50 border-green-200 dark:bg-green-950 dark:border-green-800"
    case "role-removed":
      return "bg-red-50 border-red-200 dark:bg-red-950 dark:border-red-800"
    default:
      return "bg-muted border-border"
  }
}

export default function ActionLogs({ logs, onClear }: ActionLogsProps) {
  return (
    <Card className="border-primary/20">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2">
          <ListChecks className="w-5 h-5" />
          Registro de Acciones ({logs.length})
        </CardTitle>
        {logs.length > 0 && (
          <Button
            variant="outline"
            size="sm"
            onClick={onClear}
            className="text-muted-foreground hover:text-foreground bg-transparent"
          >
            <Trash2 className="w-4 h-4 mr-1" />
            Limpiar
          </Button>
        )}
      </CardHeader>
      <CardContent>
        {logs.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <ListChecks className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
            <p>Los registros aparecerán aquí cuando realices acciones</p>
          </div>
        ) : (
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {logs.map((log) => (
              <div key={log.id} className={`p-3 rounded-lg border-l-4 flex items-start gap-3 ${getLogColor(log.type)}`}>
                <span className="mt-0.5 flex-shrink-0">{getLogIcon(log.type)}</span>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm break-words">{log.message}</p>
                </div>
                <span className="text-xs text-muted-foreground flex-shrink-0 whitespace-nowrap ml-2">
                  {log.timestamp}
                </span>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
