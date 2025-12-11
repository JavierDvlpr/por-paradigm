"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users } from "lucide-react"

export default function RolesTable() {
  const roles = [
    {
      role: "Comprador",
      description: "Puede realizar compras",
      action: "Pagar",
      parameter: "Monto",
    },
    {
      role: "Vendedor",
      description: "Puede publicar productos",
      action: "Publicar Producto",
      parameter: "Nombre del producto",
    },
    {
      role: "Administrador",
      description: "Acceso a funciones administrativas",
      action: "Banear",
      parameter: "Usuario",
    },
    {
      role: "Soporte",
      description: "Puede atender tickets",
      action: "Abrir Ticket",
      parameter: "Asunto",
    },
    {
      role: "Mensajero",
      description: "Entrega de pedidos",
      action: "Entregar Pedido",
      parameter: "Número de pedido",
    },
  ]

  return (
    <Card className="border-primary/20 bg-gradient-to-br from-card to-card/80">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Users className="w-6 h-6" />
          Roles Disponibles
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-primary/20">
                <th className="text-left py-3 px-4 font-semibold text-primary">Rol</th>
                <th className="text-left py-3 px-4 font-semibold text-primary">Descripción</th>
                <th className="text-left py-3 px-4 font-semibold text-primary">Acción</th>
                <th className="text-left py-3 px-4 font-semibold text-primary">Parámetro</th>
              </tr>
            </thead>
            <tbody>
              {roles.map((role, index) => (
                <tr key={index} className="border-b border-primary/10 hover:bg-primary/5 transition-colors">
                  <td className="py-3 px-4 font-semibold">{role.role}</td>
                  <td className="py-3 px-4 text-muted-foreground">{role.description}</td>
                  <td className="py-3 px-4 text-primary font-medium">{role.action}</td>
                  <td className="py-3 px-4 text-muted-foreground">{role.parameter}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
