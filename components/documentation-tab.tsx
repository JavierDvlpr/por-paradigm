"use client"

export default function DocumentationTab() {
  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h2 className="text-3xl font-bold mb-2 text-foreground">¿Qué es POR?</h2>
        <p className="text-muted-foreground">Documentación oficial del paradigma</p>
      </div>

      <div className="space-y-8">
        {/* Definición */}
        <section className="border border-border rounded-lg p-6 bg-card">
          <h3 className="text-xl font-semibold mb-3 text-foreground">Definición</h3>
          <p className="text-foreground leading-relaxed">
            La Programación Orientada a Roles (POR) es un paradigma de programación que enfatiza la asignación dinámica
            de comportamientos a entidades a través de roles. A diferencia de la Programación Orientada a Objetos (POO),
            donde el comportamiento es definido en la clase del objeto, en POR el comportamiento es definido por los
            roles que una entidad adopta en tiempo de ejecución.
          </p>
        </section>

        {/* Comparativa POO vs POR */}
        <section className="border border-border rounded-lg p-6 bg-card">
          <h3 className="text-xl font-semibold mb-4 text-foreground">POO vs POR</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-semibold mb-2 text-primary">Programación Orientada a Objetos</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>Comportamiento definido en la clase</li>
                <li>Difícil cambiar comportamiento en tiempo de ejecución</li>
                <li>Jerarquía rígida de herencia</li>
                <li>La identidad está en el objeto</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2 text-secondary">Programación Orientada a Roles</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>Comportamiento definido en roles</li>
                <li>Fácil cambiar roles dinámicamente</li>
                <li>Composición flexible de comportamientos</li>
                <li>La identidad está en la entidad, los roles definen acciones</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Ejemplo Sencillo */}
        <section className="border border-border rounded-lg p-6 bg-card">
          <h3 className="text-xl font-semibold mb-4 text-foreground">Ejemplo Sencillo</h3>
          <div className="bg-background rounded p-4 font-mono text-sm mb-4">
            <pre className="text-foreground">
              {`// Crear una entidad
const usuario = new Entity("1", "Juan")

// Asignar un rol
usuario.assignRole("comprador")

// Ejecutar acción disponible en el rol
usuario.executeAction("pagar", 100)
// Output: "Juan pagó $100 exitosamente"

// Cambiar rol dinámicamente
usuario.assignRole("vendedor")
usuario.executeAction("crearOrden", "Laptop")
// Output: "Juan creó una orden para Laptop"`}
            </pre>
          </div>
        </section>

        {/* Características Clave */}
        <section className="border border-border rounded-lg p-6 bg-card">
          <h3 className="text-xl font-semibold mb-4 text-foreground">Características Clave</h3>
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold text-primary mb-2">Habilidades Dinámicas</h4>
              <p className="text-sm text-muted-foreground">
                Los roles contienen "capabilities" (habilidades) que definen qué acciones puede realizar una entidad.
                Las habilidades se combinan según los roles asignados.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-secondary mb-2">Dependencias de Roles</h4>
              <p className="text-sm text-muted-foreground">
                Un rol puede requerir que otros roles estén asignados. Por ejemplo, "Vendedor" requiere "Comprador".
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-accent mb-2">MetaRoles</h4>
              <p className="text-sm text-muted-foreground">
                Combinación de múltiples roles en uno solo. Útil para crear roles complejos que se basan en otros.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-primary mb-2">Línea de Tiempo</h4>
              <p className="text-sm text-muted-foreground">
                Cada entidad mantiene un historial de cuándo se asignaron o removieron roles, permitiendo auditoría y
                trazabilidad.
              </p>
            </div>
          </div>
        </section>

        {/* Casos de Uso */}
        <section className="border border-border rounded-lg p-6 bg-card">
          <h3 className="text-xl font-semibold mb-4 text-foreground">Casos de Uso</h3>
          <ul className="text-sm text-muted-foreground space-y-2">
            <li>Sistemas de permisos dinámicos en aplicaciones web</li>
            <li>Juegos con sistemas de progresión y clases dinámicas</li>
            <li>Plataformas de marketplace con múltiples tipos de usuarios</li>
            <li>Sistemas de workflow donde los usuarios toman diferentes roles</li>
            <li>APIs que necesitan comportamiento flexible según el contexto</li>
          </ul>
        </section>

        {/* Ventajas */}
        <section className="border border-border rounded-lg p-6 bg-card">
          <h3 className="text-xl font-semibold mb-4 text-foreground">Ventajas</h3>
          <ul className="text-sm text-muted-foreground space-y-2">
            <li>Flexibilidad: Cambiar comportamiento sin modificar código</li>
            <li>Modularidad: Cada rol es independiente y reutilizable</li>
            <li>Claridad: El comportamiento es explícito en el rol</li>
            <li>Escalabilidad: Fácil agregar nuevos roles sin afectar existentes</li>
            <li>Testabilidad: Roles pequeños y enfocados son fáciles de probar</li>
          </ul>
        </section>
      </div>
    </div>
  )
}
