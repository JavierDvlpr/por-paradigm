"use client"

import type React from "react"

import { useState } from "react"

interface EntityCreatorProps {
  onCreate: (name: string) => void
}

export default function EntityCreator({ onCreate }: EntityCreatorProps) {
  const [name, setName] = useState("")
  const [error, setError] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!name.trim()) {
      setError("El nombre no puede estar vacío")
      return
    }

    if (name.length > 50) {
      setError("El nombre debe tener máximo 50 caracteres")
      return
    }

    onCreate(name.trim())
    setName("")
  }

  return (
    <div className="border border-border rounded-lg p-6 bg-card h-fit sticky top-4">
      <h3 className="text-lg font-semibold mb-4 text-foreground">Nueva Entidad</h3>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="entity-name" className="block text-sm font-medium text-foreground mb-2">
            Nombre de la Entidad
          </label>
          <input
            id="entity-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="ej: Juan, María, etc."
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
          {error && <p className="text-xs text-destructive mt-1">{error}</p>}
        </div>

        <button
          type="submit"
          className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition-opacity"
        >
          Crear Entidad
        </button>
      </form>
    </div>
  )
}
