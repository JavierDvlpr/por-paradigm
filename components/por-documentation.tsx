"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BookOpen, Code2 } from "lucide-react"
import RolesTable from "./roles-table"

export default function PORDocumentation() {
  return (
    <div className="space-y-6 max-w-4xl">
      <Card className="border-primary/20 bg-gradient-to-br from-card to-card/80">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="w-6 h-6" />
            ¿Qué es POR?
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm leading-relaxed">
            <strong>Programación Orientada a Roles</strong> es un paradigma de programación donde las entidades adoptan
            roles dinámicamente. A diferencia de la Programación Orientada a Objetos tradicional, POR permite que una
            misma entidad pueda cambiar su identidad y comportamiento en tiempo de ejecución.
          </p>

          <div className="mt-6 pt-6 border-t border-primary/20 space-y-4">
            <h3 className="font-bold text-sm flex items-center gap-2">
              <Code2 className="w-4 h-4" />
              Definiendo un Rol
            </h3>

            <div className="bg-slate-900 text-green-400 p-4 rounded font-mono text-xs overflow-x-auto">
              <div className="space-y-1">
                <div>
                  <span className="text-blue-400">interface</span> <span className="text-yellow-300">RoleConfig</span>
                  {" {"}
                </div>
                <div className="ml-4">
                  <span className="text-purple-400">name</span>: <span className="text-cyan-400">string</span>
                </div>
                <div className="ml-4">
                  <span className="text-purple-400">description</span>?: <span className="text-cyan-400">string</span>
                </div>
                <div>{"}"}</div>
              </div>
            </div>

            <p className="text-xs text-muted-foreground">
              Cada rol se define con un nombre y descripción opcional. Los roles se registran en el RoleRegistry para
              que cualquier entidad pueda adoptarlos.
            </p>
          </div>

          <div className="mt-6 pt-6 border-t border-primary/20 space-y-4">
            <h3 className="font-bold text-sm flex items-center gap-2">
              <Code2 className="w-4 h-4" />
              Creando una Entidad
            </h3>

            <div className="bg-slate-900 text-green-400 p-4 rounded font-mono text-xs overflow-x-auto">
              <div className="space-y-1">
                <div>
                  <span className="text-blue-400">class</span> <span className="text-yellow-300">Entity</span> {"{"}
                </div>
                <div className="ml-4">
                  <span className="text-purple-400">id</span>: <span className="text-cyan-400">string</span>
                </div>
                <div className="ml-4">
                  <span className="text-purple-400">name</span>: <span className="text-cyan-400">string</span>
                </div>
                <div className="ml-4">
                  <span className="text-purple-400">roles</span>: <span className="text-cyan-400">Set</span>&lt;
                  <span className="text-cyan-400">string</span>&gt;
                </div>
                <div>{"}"}</div>
              </div>
            </div>

            <p className="text-xs text-muted-foreground">
              Una entidad es una instancia que puede llevar múltiples roles. Los roles se almacenan en un Set para
              evitar duplicados.
            </p>
          </div>

          <div className="mt-6 pt-6 border-t border-primary/20 space-y-4">
            <h3 className="font-bold text-sm flex items-center gap-2">
              <Code2 className="w-4 h-4" />
              Asignando Roles Dinámicamente
            </h3>

            <div className="bg-slate-900 text-green-400 p-4 rounded font-mono text-xs overflow-x-auto">
              <div className="space-y-1">
                <div>
                  <span className="text-blue-400">const</span> entity = <span className="text-blue-400">new</span>{" "}
                  <span className="text-yellow-300">Entity</span>(<span className="text-orange-300">"1"</span>,{" "}
                  <span className="text-orange-300">"Juan"</span>)
                </div>
                <div className="mt-2">
                  entity.<span className="text-yellow-300">assignRole</span>(
                  <span className="text-orange-300">"comprador"</span>)
                </div>
                <div>
                  entity.<span className="text-yellow-300">assignRole</span>("vendedor")
                </div>
              </div>
            </div>

            <p className="text-xs text-muted-foreground">
              Puedes asignar múltiples roles a una entidad en tiempo de ejecución. La entidad adquiere las
              características definidas por cada rol.
            </p>
          </div>

          <div className="mt-6 pt-6 border-t border-primary/20 space-y-4">
            <h3 className="font-bold text-sm">Casos de Uso</h3>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li className="flex gap-2">
                <span className="text-primary font-bold">•</span>
                <span>Sistemas de permisos y autorizaciones dinámicas</span>
              </li>
              <li className="flex gap-2">
                <span className="text-primary font-bold">•</span>
                <span>Plataformas de marketplace con múltiples tipos de usuarios</span>
              </li>
              <li className="flex gap-2">
                <span className="text-primary font-bold">•</span>
                <span>Juegos donde personajes pueden cambiar clases dinámicamente</span>
              </li>
              <li className="flex gap-2">
                <span className="text-primary font-bold">•</span>
                <span>Sistemas de workflow donde documentos cambian de estado</span>
              </li>
            </ul>
          </div>
        </CardContent>
      </Card>

      <RolesTable />
    </div>
  )
}
