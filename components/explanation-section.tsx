import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Target, Sparkles } from "lucide-react"

export default function ExplanationSection() {
  return (
    <div className="space-y-6 sticky top-8">
      {/* What is POR */}
      <Card className="border-primary/20 bg-gradient-to-br from-card to-card/80">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl">
            <Target className="w-5 h-5" />
            ¿Qué es POR?
          </CardTitle>
          <p className="text-xs text-muted-foreground mt-2">Paradigma propuesto por Javier Castillo</p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3 text-sm leading-relaxed">
            <p>
              <strong>POR</strong> es un paradigma donde una <strong>Entidad</strong> base puede adoptar{" "}
              <strong>Roles</strong> dinámicos que definen sus características.
            </p>
            <p>
              Los Roles se pueden <strong>añadir o quitar</strong> sin modificar la entidad original.
            </p>
            <p>
              Esto permite que una misma entidad <strong>"cambie de identidad"</strong> según el contexto, de forma
              flexible y modular.
            </p>
          </div>

          <div className="mt-6 pt-6 border-t border-primary/20">
            <div className="text-xs font-mono flex items-center justify-center gap-2 bg-muted/50 p-4 rounded-lg">
              <span className="text-primary font-bold">ENTIDAD</span>
              <span className="text-muted-foreground">→</span>
              <span className="text-secondary font-bold">[ Roles ]</span>
              <span className="text-muted-foreground">→</span>
              <span className="text-accent font-bold">[ Acciones ]</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Benefits */}
      <Card className="border-secondary/20 bg-gradient-to-br from-card to-secondary/5">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Sparkles className="w-5 h-5" />
            Beneficios
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm">
            <li className="flex gap-2">
              <span className="text-primary font-bold">•</span>
              <span>Flexibilidad y modularidad</span>
            </li>
            <li className="flex gap-2">
              <span className="text-secondary font-bold">•</span>
              <span>Reutilización de código</span>
            </li>
            <li className="flex gap-2">
              <span className="text-accent font-bold">•</span>
              <span>Cambios dinámicos en tiempo real</span>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}
