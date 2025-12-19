import { Card } from "@/components/ui/card"

/**
 * Props del componente CourseLevelCard.
 *
 * Permiten mostrar el progreso del usuario dentro de un curso
 * o programa de aprendizaje.
 */
interface CourseLevelCardProps {
  /**
   * Nombre del nivel actual del curso.
   * Ejemplo: "Nivel 2 · Intermedio"
   */
  level?: string

  /**
   * Porcentaje de progreso total (0 a 100).
   */
  progress?: number

  /**
   * Número de lecciones completadas.
   */
  completed?: number

  /**
   * Número total de lecciones del nivel.
   */
  total?: number
}

/**
 * Tarjeta que muestra el nivel actual del curso y su progreso.
 *
 * Incluye:
 * - Nombre del nivel
 * - Barra de progreso animada
 * - Información de avance (lecciones completadas)
 *
 * Es un componente presentacional y reutilizable.
 */
export function CourseLevelCard({
  level = "Nivel 2 · Intermedio",
  progress = 65,
  completed = 13,
  total = 20,
}: CourseLevelCardProps) {
  return (
    <Card className="w-full bg-gradient-to-br border-none shadow-md">
      <div className="p-5">
        <div className="space-y-3">
          {/* Encabezado con nivel y porcentaje */}
          <div className="flex justify-between items-center">
            <span className="font-semibold text-primary">
              {level}
            </span>

            <span className="text-sm font-semibold text-primary/80">
              {progress}%
            </span>
          </div>

          {/* Barra de progreso del curso */}
          <div className="h-2.5 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="
                h-full
                bg-gradient-to-r
                from-primary
                to-primary/60
                rounded-full
                transition-all
                duration-300
              "
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Información adicional del progreso */}
          <p className="text-xs text-gray-600">
            {completed} de {total} lecciones completadas
          </p>
        </div>
      </div>
    </Card>
  )
}
