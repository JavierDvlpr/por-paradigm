// =============================
// Programación Orientada a Roles (POR) - Mini Framework
// =============================

export interface RoleConfig {
  name: string
  description?: string
}

export interface TimelineEvent {
  type: "assigned" | "removed"
  role: string
  time: Date
}

// Registro global de roles
export const RoleRegistry = {
  roles: new Map<string, RoleConfig>(),

  register(name: string, config: RoleConfig) {
    this.roles.set(name, config)
  },

  get(name: string): RoleConfig | undefined {
    return this.roles.get(name)
  },

  has(name: string): boolean {
    return this.roles.has(name)
  },

  getAll(): RoleConfig[] {
    return Array.from(this.roles.values())
  },

  getAllNames(): string[] {
    return Array.from(this.roles.keys())
  },
}

// Clase Entity
export class Entity {
  id: string
  name: string
  roles: Set<string> = new Set()
  timeline: TimelineEvent[] = []

  constructor(id: string, name: string) {
    this.id = id
    this.name = name
  }

  assignRole(roleName: string): void {
    const role = RoleRegistry.get(roleName)

    if (!role) {
      throw new Error(`El rol "${roleName}" no existe en el registry`)
    }

    this.roles.add(roleName)

    this.timeline.push({
      type: "assigned",
      role: roleName,
      time: new Date(),
    })
  }

  removeRole(roleName: string): void {
    if (this.roles.has(roleName)) {
      this.roles.delete(roleName)

      this.timeline.push({
        type: "removed",
        role: roleName,
        time: new Date(),
      })
    }
  }

  getRolesList(): string[] {
    return Array.from(this.roles)
  }
}

// Obtener estadísticas del sistema
export function getSystemStats() {
  return {
    totalRoles: RoleRegistry.getAllNames().length,
    allRoles: RoleRegistry.getAllNames(),
  }
}
