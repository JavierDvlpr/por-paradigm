"use client"

type Tab = "dashboard" | "lab" | "visualization" | "dependencies" | "docs"

interface NavigationProps {
  activeTab: Tab
  onTabChange: (tab: Tab) => void
}

export default function Navigation({ activeTab, onTabChange }: NavigationProps) {
  const tabs: Array<{ id: Tab; label: string; icon: string }> = [
    { id: "dashboard", label: "Dashboard", icon: "📊" },
    { id: "lab", label: "Laboratorio", icon: "🧪" },
    { id: "visualization", label: "Visualización", icon: "📐" },
    { id: "dependencies", label: "Dependencias", icon: "🔗" },
    { id: "docs", label: "Documentación", icon: "📖" },
  ]

  return (
    <header className="border-b border-border bg-card">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">POR</span>
            </div>
            <div>
              <h1 className="font-bold text-foreground">Programación Orientada a Roles</h1>
              <p className="text-xs text-muted-foreground">Mini-framework interactivo</p>
            </div>
          </div>
        </div>

        <nav className="flex gap-1 overflow-x-auto pb-4 -mb-4">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`px-4 py-2 rounded-t-lg font-medium whitespace-nowrap transition-colors ${
                activeTab === tab.id
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  )
}
