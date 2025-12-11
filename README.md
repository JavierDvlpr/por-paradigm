# Programación Orientada a Roles (POR)

Una aplicación interactiva que demuestra el paradigma de **Programación Orientada a Roles (POR)**, un enfoque innovador de desarrollo de software propuesto por **Javier Castillo**.

## ¿Qué es POR?

POR es un paradigma donde una **Entidad base** puede adoptar **Roles dinámicos** que definen sus comportamientos y acciones disponibles. A diferencia de la POO tradicional, los roles se pueden **añadir o quitar** sin modificar la entidad original, permitiendo que una misma entidad **cambie de habilidades** según el contexto, de forma flexible y modular.

### Características clave

- **Flexibilidad**: Las entidades pueden cambiar de roles en tiempo real
- **Reutilización de código**: Los roles se pueden aplicar a múltiples entidades
- **Cambios dinámicos**: Las capacidades se adaptan sin modificar la estructura original
- **Modularidad**: Cada rol es independiente y reutilizable

### Diferencia con POO

En POO tradicional, los comportamientos están fijos en la clase. Con POR, los comportamientos (roles) son dinámicos y se pueden asignar en tiempo de ejecución.

## Estructura del Proyecto

\`\`\`
.
├── lib/
│   ├── por-core.ts              # Mini-framework POR principal
│   ├── role-definitions.ts      # Definición de roles y acciones
│   └── utils.ts                 # Utilidades
├── components/
│   ├── explanation-section.tsx  # Sección educativa de POR
│   ├── interactive-demo.tsx     # Demostración interactiva
│   ├── entity-creator.tsx       # Crear nuevas entidades
│   ├── entity-list.tsx          # Listar entidades
│   ├── role-selector.tsx        # Asignar/quitar roles
│   ├── action-panel.tsx         # Panel de acciones disponibles
│   ├── action-logs.tsx          # Registro histórico de acciones
│   ├── por-documentation.tsx    # Documentación estilo terminal
│   └── ui/                      # Componentes UI reutilizables
├── app/
│   ├── layout.tsx               # Layout principal
│   ├── page.tsx                 # Página principal
│   └── globals.css              # Estilos globales
└── README.md
\`\`\`

## Tecnologías Utilizadas

- **Next.js 16** - Framework React con App Router
- **React 19** - Librería de componentes
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Framework de utilidades CSS
- **shadcn/ui** - Componentes UI de alta calidad
- **Lucide React** - Iconos modernos

## Instalación

### Requisitos previos
- Node.js 18+
- npm o pnpm

### Pasos

1. **Clonar el repositorio**
\`\`\`bash
git clone https://github.com/tu-usuario/por-paradigm.git
cd por-paradigm
\`\`\`

2. **Instalar dependencias**
\`\`\`bash
npm install
# o
pnpm install
\`\`\`

3. **Ejecutar en desarrollo**
\`\`\`bash
npm run dev
# o
pnpm dev
\`\`\`

4. **Abrir en el navegador**
\`\`\`
http://localhost:3000
\`\`\`

## Cómo Usar

### 1. Crear una Entidad
- Ingresa el nombre de la entidad (ej: "Juan", "María")
- Haz clic en "Crear"

### 2. Asignar Roles
- Selecciona la entidad de la lista
- Elige los roles disponibles y haz clic para asignarlos
- Los roles se añaden dinámicamente sin modificar la entidad

### 3. Ejecutar Acciones
- Cada rol tiene acciones específicas disponibles:
  - **Comprador**: Pagar (ingresa el monto)
  - **Vendedor**: Publicar Producto (nombre del producto)
  - **Administrador**: Banear (usuario a banear)
  - **Soporte**: Abrir Ticket (asunto del ticket)
  - **Mensajero**: Entregar Pedido (número de pedido)

### 4. Ver Histórico
- El "Registro de Acciones" muestra todas las operaciones realizadas con timestamps

## Ejemplo de Uso en Código

\`\`\`typescript
import { Entity, RoleRegistry } from "@/lib/por-core"
import { initializeRoles } from "@/lib/role-definitions"

// Inicializar los roles disponibles
initializeRoles()

// Crear una entidad
const usuario = new Entity("1", "Juan")

// Asignar roles dinámicamente
usuario.assignRole("comprador")
usuario.assignRole("vendedor")

// Consultar roles asignados
console.log(usuario.getRolesList()) // ["comprador", "vendedor"]

// Remover un rol
usuario.removeRole("comprador")

// Ver historial de cambios
console.log(usuario.timeline)
\`\`\`

## Mini-Framework POR

### Interfaz `RoleConfig`
\`\`\`typescript
interface RoleConfig {
  name: string
  description?: string
}
\`\`\`

### Clase `Entity`
\`\`\`typescript
class Entity {
  id: string
  name: string
  roles: Set<string>
  timeline: TimelineEvent[]
  
  assignRole(roleName: string): void
  removeRole(roleName: string): void
  getRolesList(): string[]
}
\`\`\`

### Registro Global `RoleRegistry`
\`\`\`typescript
RoleRegistry.register(name: string, config: RoleConfig)
RoleRegistry.get(name: string): RoleConfig | undefined
RoleRegistry.getAll(): RoleConfig[]
RoleRegistry.getAllNames(): string[]
\`\`\`

## Roles Disponibles

| Rol | Descripción | Acción | Parámetro |
|-----|-------------|--------|-----------|
| **Comprador** | Puede realizar compras | Pagar | Monto |
| **Vendedor** | Puede publicar productos | Publicar Producto | Nombre del producto |
| **Administrador** | Acceso a funciones administrativas | Banear | Usuario |
| **Soporte** | Puede atender tickets | Abrir Ticket | Asunto |
| **Mensajero** | Entrega de pedidos | Entregar Pedido | Número de pedido |

## Pestaña de Documentación

La aplicación incluye una sección de "Documentación" con ejemplos de código y explicaciones del paradigma POR, presentado en estilo terminal para una experiencia educativa interactiva.

## Flujo de Datos

\`\`\`
ENTIDAD → [ Roles ] → [ Acciones ]
\`\`\`

1. **ENTIDAD**: La base sobre la que se asignan roles
2. **ROLES**: Comportamientos dinámicos que definen capacidades
3. **ACCIONES**: Operaciones específicas que cada rol puede ejecutar

## Características de la Aplicación

✅ Crear y gestionar entidades  
✅ Asignar/remover roles dinámicamente  
✅ Ejecutar acciones específicas por rol  
✅ Historial de operaciones con timestamps  
✅ Documentación interactiva estilo terminal  
✅ Interfaz intuitiva y responsive  
✅ Componentes UI reutilizables  

## Autor

**Javier Castillo** - Propuestas del paradigma Programación Orientada a Roles (POR)

## Licencia

MIT - Siéntete libre de usar este proyecto en tus propios desarrollos.

## Contribuciones

¡Las contribuciones son bienvenidas! Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## Soporte

Si tienes preguntas o encuentras problemas, por favor abre un issue en el repositorio.

## Recursos Adicionales

- Documentación de Next.js: https://nextjs.org/docs
- Tailwind CSS: https://tailwindcss.com
- shadcn/ui: https://ui.shadcn.com
- TypeScript: https://www.typescriptlang.org

---

Hecho con ❤️ para la comunidad del desarrollo.
