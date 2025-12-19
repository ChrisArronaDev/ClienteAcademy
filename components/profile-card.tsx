import { Card } from "@/components/ui/card"
import { CourseLevelCard } from "./course-level-card"
import { AchievementsMedals } from "./achievements-medals"
import avatar from "../public/Christian.png"

/**
 * Props del componente ProfileCard.
 *
 * Representan la información básica del usuario.
 */
interface ProfileCardProps {
  /**
   * Nombre completo del usuario.
   */
  name?: string

  /**
   * Correo electrónico del usuario.
   */
  email?: string

  /**
   * Número telefónico del usuario.
   */
  phone?: string
}

/**
 * Tarjeta de perfil del usuario.
 *
 * Muestra:
 * - Avatar del usuario
 * - Información personal básica
 * - Nivel actual del curso
 * - Medallas de logros
 *
 * Funciona como un contenedor que agrupa
 * distintos componentes relacionados al perfil.
 */
export function ProfileCard({
  name = "Christian Arrona",
  email = "christian.arrona@gmail.com",
  phone = "4774332136",
}: ProfileCardProps) {
  return (
    <Card className="p-5 flex flex-col items-center gap-4">
      {/* Avatar del usuario */}
      <div className="w-[90px] h-[90px] rounded-full bg-gradient-to-br from-primary/80 to-primary">
        <div className="w-full h-full rounded-full bg-white p-1">
          <img
            src={avatar.src}
            alt="Avatar del usuario"
            className="w-full h-full rounded-full object-cover"
          />
        </div>
      </div>

      {/* Información básica */}
      <h2 className="text-xl font-semibold">
        {name}
      </h2>

      <p className="text-sm text-gray-500">
        {email}
      </p>

      <p className="text-sm text-gray-500">
        {phone}
      </p>

      {/* Nivel del curso */}
      <CourseLevelCard />

      {/* Medallas de logros */}
      <AchievementsMedals />
    </Card>
  )
}
