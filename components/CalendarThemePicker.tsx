"use client"

import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

/**
 * Colores disponibles para personalizar el calendario.
 *
 * El valor se guarda en formato HSL para facilitar:
 * - Integración con variables CSS
 * - Temas dinámicos
 * - Ajustes de luminosidad/saturación
 */
const COLORS = [
  { name: "Azul", value: "221 83% 53%" },
  { name: "Morado", value: "262 83% 58%" },
  { name: "Verde", value: "142 71% 45%" },
  { name: "Naranja", value: "25 95% 53%" },
]

/**
 * Props del selector de tema del calendario.
 */
interface CalendarThemePickerProps {
  /**
   * Callback que se ejecuta al seleccionar un color.
   *
   * @param color - Valor HSL del color seleccionado
   */
  onChange: (color: string) => void
}

/**
 * Selector de tema para el calendario.
 *
 * Muestra un popover con opciones de color que permiten
 * personalizar visualmente el calendario o el dashboard.
 *
 * Es un componente controlado:
 * - No guarda estado interno
 * - Notifica el cambio al componente padre
 */
export function CalendarThemePicker({
  onChange,
}: CalendarThemePickerProps) {
  return (
    <Popover>
      {/* Botón que activa el selector */}
      <PopoverTrigger asChild>
        <Button variant="outline">Color</Button>
      </PopoverTrigger>

      {/* Contenido del popover */}
      <PopoverContent className="w-52 space-y-1">
        {COLORS.map((c) => (
          <button
            key={c.value}
            onClick={() => onChange(c.value)}
            className="
              flex items-center gap-3
              w-full p-2
              rounded-md
              hover:bg-accent
              transition
            "
          >
            {/* Vista previa del color */}
            <span
              className="w-4 h-4 rounded-full"
              style={{ backgroundColor: `hsl(${c.value})` }}
            />

            {/* Nombre del color */}
            <span className="text-sm">{c.name}</span>
          </button>
        ))}
      </PopoverContent>
    </Popover>
  )
}
