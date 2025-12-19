import { Card } from "@/components/ui/card"
import { User, Share2, FileText, Award, Calendar, Bell } from "lucide-react"

/**
 * Representa una actividad dentro del feed de actividad reciente.
 */
interface Activity {
  title: string
  daysAgo: number
  icon: "profile" | "share" | "document" | "achievement" | "calendar" | "notification"
  color: "color"
}

/**
 * Lista de actividades simuladas.
 * En un escenario real, estos datos vendrían de una API o base de datos.
 */
const activities: Activity[] = [
  { title: "Actualización de perfil", daysAgo: 2, icon: "profile", color: "color" },
  { title: "Compartiste un curso con tus amigos", daysAgo: 5, icon: "share", color: "color" },
  { title: "Nuevo documento subido", daysAgo: 7, icon: "document", color: "color" },
]

/**
 * Mapeo de estilos por color.
 * Permite asignar colores establecidos a las actividades.
 */
const colorStyles = {
  color: "border-primary text-primary group-hover:bg-primary/10",
}

/**
 * Devuelve el ícono correspondiente según el tipo de actividad.
 *
 * Se utiliza un switch para evitar condicionales en el JSX
 * y mantener el render más limpio.
 */
const getIcon = (iconType: Activity["icon"], className: string) => {
  const iconProps = { size: 16, className }

  switch (iconType) {
    case "profile":
      return <User {...iconProps} />
    case "share":
      return <Share2 {...iconProps} />
    case "document":
      return <FileText {...iconProps} />
    case "achievement":
      return <Award {...iconProps} />
    case "calendar":
      return <Calendar {...iconProps} />
    case "notification":
      return <Bell {...iconProps} />
  }
}

/**
 * Convierte un número de días en un texto legible para el usuario.
 *
 * Ejemplos:
 * - 0 → "Hoy"
 * - 1 → "Hace 1 día"
 * - 7 → "Hace 1 semana"
 */
const getDaysText = (days: number) => {
  if (days === 0) return "Hoy"
  if (days === 1) return "Hace 1 día"
  if (days < 7) return `Hace ${days} días`
  if (days < 14) return "Hace 1 semana"
  if (days < 30) return `Hace ${Math.floor(days / 7)} semanas`

  const months = Math.floor(days / 30)
  return `Hace ${months} mes${months > 1 ? "es" : ""}`
}

/**
 * Feed de actividad reciente del usuario.
 *
 * Muestra una lista cronológica con:
 * - Ícono representativo
 * - Descripción de la actividad
 * - Tiempo transcurrido
 *
 * El timeline se adapta dinámicamente al número de actividades.
 */
export function ActivityFeed() {
  return (
    <Card className="p-5">
      {/* Encabezado */}
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold">Actividad Reciente</h3>
        <button className="text-sm text-primary hover:text-primary/80 font-medium hover:underline transition-colors">
          Ver todo
        </button>
      </div>

      <div className="relative">
        <div className="space-y-4">
          {activities.map((activity, index) => (
            <div
              key={index}
              className="relative flex items-start gap-4 group"
            >
              {/* 
                Línea del timeline.
                Solo se muestra si no es el último elemento
                para evitar que la línea sobresalga.
              */}
              {index !== activities.length - 1 && (
                <div
                  className="
                    absolute
                    left-[15px]
                    top-[32px]
                    bottom-[-16px]
                    w-0.5
                    bg-gradient-to-b
                    from-primary/20
                    via-primary/40
                    to-primary/60
                  "
                  aria-hidden="true"
                />
              )}

              {/* Ícono de la actividad */}
              <div
                className={`
                  relative z-10
                  flex items-center justify-center
                  w-8 h-8
                  rounded-full
                  border
                  transition-all duration-200
                  ${colorStyles[activity.color]}
                  group-hover:scale-110
                `}
              >
                {getIcon(activity.icon, "w-4 h-4")}
              </div>

              {/* Contenido de la actividad */}
              <div className="flex-1">
                <div className="flex items-start justify-between gap-3">
                  <p className="text-sm font-medium text-gray-800 group-hover:text-gray-900 transition-colors">
                    {activity.title}
                  </p>

                  <span className="text-xs text-gray-500 whitespace-nowrap font-medium">
                    {getDaysText(activity.daysAgo)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  )
}
