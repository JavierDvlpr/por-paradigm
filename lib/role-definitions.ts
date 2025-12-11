import { RoleRegistry } from "./por-core"

export const ROLE_ACTIONS: Record<string, Array<{ action: string; params?: string[]; placeholder?: string }>> = {
  comprador: [
    {
      action: "Pagar",
      params: ["monto"],
      placeholder: "Ingresa el monto a pagar",
    },
  ],
  vendedor: [
    {
      action: "Publicar Producto",
      params: ["nombre_producto"],
      placeholder: "Ingresa el nombre del producto",
    },
  ],
  administrador: [
    {
      action: "Banear",
      params: ["usuario"],
      placeholder: "Ingresa el usuario a banear",
    },
  ],
  soporte: [
    {
      action: "Abrir Ticket",
      params: ["asunto"],
      placeholder: "Ingresa el asunto del ticket",
    },
  ],
  mensajero: [
    {
      action: "Entregar Pedido",
      params: ["numero_pedido"],
      placeholder: "Ingresa el número de pedido",
    },
  ],
}

export function initializeRoles() {
  RoleRegistry.register("comprador", {
    name: "Comprador",
    description: "Puede realizar compras",
  })

  RoleRegistry.register("vendedor", {
    name: "Vendedor",
    description: "Puede publicar productos",
  })

  RoleRegistry.register("administrador", {
    name: "Administrador",
    description: "Acceso a funciones administrativas",
  })

  RoleRegistry.register("soporte", {
    name: "Soporte",
    description: "Puede atender tickets de clientes",
  })

  RoleRegistry.register("mensajero", {
    name: "Mensajero",
    description: "Entrega de pedidos",
  })
}
