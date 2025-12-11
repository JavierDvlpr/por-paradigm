"use client"

import { useState, useEffect } from "react"
import { initializeRoles } from "@/lib/role-definitions"
import ExplanationSection from "@/components/explanation-section"
import InteractiveDemo from "@/components/interactive-demo"
import ActionLogs from "@/components/action-logs"
import PORDocumentation from "@/components/por-documentation"
import { Monitor } from "lucide-react"

interface LogEntry {
  id: string
  type: "role-added" | "role-removed" | "entity-created" | "action-executed"
  message: string
  timestamp: string
}

export default function Home() {
  const [selectedEntity, setSelectedEntity] = useState<string | null>(null)
  const [logs, setLogs] = useState<LogEntry[]>([])
  const [activeTab, setActiveTab] = useState<"demo" | "docs">("demo")

  useEffect(() => {
    initializeRoles()
  }, [])

  const addLog = (log: Omit<LogEntry, "id">) => {
    setLogs((prev) => [{ id: Date.now().toString(), ...log }, ...prev].slice(0, 50))
  }

  const clearLogs = () => {
    setLogs([])
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-6 text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Monitor className="w-6 h-6 text-primary" />
            <h1 className="text-3xl font-bold">Programación Orientada a Roles</h1>
          </div>
          <p className="text-muted-foreground text-sm">
            Aprende y experimenta con el paradigma POR de forma interactiva
          </p>
        </div>
      </header>

      {/* Tab Navigation */}
      <div className="border-b border-border bg-card/30">
        <div className="container mx-auto px-4">
          <div className="flex justify-center gap-8">
            <button
              onClick={() => setActiveTab("demo")}
              className={`px-0 py-4 text-sm font-medium transition-colors border-b-2 ${
                activeTab === "demo"
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              Demostración
            </button>
            <button
              onClick={() => setActiveTab("docs")}
              className={`px-0 py-4 text-sm font-medium transition-colors border-b-2 ${
                activeTab === "docs"
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              Documentación
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        {activeTab === "demo" ? (
          <>
            {/* Top Row - Explanation + Demo Areas */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
              {/* Left Column - Explanation (35%) */}
              <div className="lg:col-span-1">
                <ExplanationSection />
              </div>

              {/* Right Column - Create Entity & Entity List (65%) */}
              <div className="lg:col-span-2 space-y-6">
                <InteractiveDemo onEntitySelect={setSelectedEntity} selectedEntity={selectedEntity} onAddLog={addLog} />
              </div>
            </div>

            {/* Bottom Row - Action Logs Full Width */}
            <ActionLogs logs={logs} onClear={clearLogs} />
          </>
        ) : (
          <div>
            <PORDocumentation />
          </div>
        )}
      </div>
    </main>
  )
}
