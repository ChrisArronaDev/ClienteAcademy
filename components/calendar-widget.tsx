"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { ChevronLeft, ChevronRight, CalendarIcon } from "lucide-react"

/**
 * Modos de visualización del calendario.
 * - week: muestra únicamente la semana actual
 * - month: muestra todos los días del mes
 */
type ViewMode = "week" | "month"

/**
 * Widget de calendario interactivo.
 *
 * Permite alternar entre vista semanal y mensual,
 * navegar entre semanas/meses y seleccionar un día activo.
 *
 * Componente pensado para dashboards o perfiles de usuario.
 */
export function CalendarWidget() {
  /**
   * Fecha actual del sistema.
   * Se mantiene constante para poder comparar "hoy".
   */
  const today = new Date()

  /**
   * Estado que define si se muestra la vista semanal o mensual.
   */
  const [view, setView] = useState<ViewMode>("week")

  /**
   * Fecha base del calendario.
   * Siempre apunta al primer día del mes actual visible.
   */
  const [currentDate, setCurrentDate] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1)
  )

  /**
   * Día actualmente seleccionado por el usuario.
   */
  const [activeDay, setActiveDay] = useState(today.getDate())

  /**
   * Año y mes derivados de la fecha base.
   * Se usan para cálculos y render.
   */
  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()

  /**
   * Nombre del mes formateado en español.
   */
  const monthName = currentDate.toLocaleDateString("es-ES", {
    month: "long",
    year: "numeric",
  })

  /**
   * Abreviaturas de los días de la semana (lunes a domingo).
   */
  const weekDays = ["L", "M", "M", "J", "V", "S", "D"]

  /* ===== UTILIDADES ===== */

  /**
   * Total de días del mes actual.
   */
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  /**
   * Día de la semana en el que inicia el mes.
   * Se ajusta para que lunes sea 0.
   */
  const startDay = (new Date(year, month, 1).getDay() + 6) % 7

  /**
   * Obtiene las fechas de la semana actual (lunes a domingo).
   *
   * Se usa exclusivamente para la vista semanal.
   */
  const getCurrentWeek = () => {
    const now = new Date(today)
    const day = (now.getDay() + 6) % 7
    now.setDate(now.getDate() - day)

    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(now)
      d.setDate(now.getDate() + i)
      return d
    })
  }

  /**
   * Fechas de la semana actual.
   */
  const weekDates = getCurrentWeek()

  /**
   * Verifica si una fecha corresponde al día de hoy.
   */
  const isToday = (date: Date) =>
    date.toDateString() === today.toDateString()

  /**
   * Verifica si una fecha es el día activo seleccionado.
   */
  const isActive = (date: Date) =>
    date.getDate() === activeDay &&
    date.getMonth() === month &&
    date.getFullYear() === year

  /* ===== NAVEGACIÓN ===== */

  /**
   * Cambia la vista a la siguiente o anterior semana/mes
   * dependiendo del modo actual.
   */
  const change = (dir: "prev" | "next") => {
    if (view === "week") {
      /**
       * En vista semanal se navega de 7 en 7 días,
       * y se sincroniza el mes base.
       */
      const base = weekDates[0]
      base.setDate(base.getDate() + (dir === "next" ? 7 : -7))
      setCurrentDate(new Date(base.getFullYear(), base.getMonth(), 1))
      setActiveDay(base.getDate())
    } else {
      /**
       * En vista mensual se navega mes por mes.
       */
      setCurrentDate(
        new Date(year, month + (dir === "next" ? 1 : -1), 1)
      )
      setActiveDay(0)
    }
  }

  return (
    <Card className="p-6 rounded-2xl border bg-background shadow-sm">
      {/* Encabezado */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
            <CalendarIcon className="w-5 h-5 text-primary-foreground" />
          </div>

          <h3 className="text-xl font-semibold capitalize">
            {monthName}
          </h3>
        </div>

        {/* Controles */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setView(view === "week" ? "month" : "week")}
            className="px-3 py-1 text-sm rounded-lg border hover:bg-accent transition"
          >
            {view === "week" ? "Mes" : "Semana"}
          </button>

          <button
            onClick={() => change("prev")}
            className="p-2 rounded-lg hover:bg-accent transition"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            onClick={() => change("next")}
            className="p-2 rounded-lg hover:bg-accent transition"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Grid del calendario */}
      <div className="grid grid-cols-7 gap-3">
        {/* Días de la semana */}
        {weekDays.map((d, i) => (
          <div
            key={i}
            className="text-center text-sm font-medium text-muted-foreground"
          >
            {d}
          </div>
        ))}

        {/* ===== VISTA SEMANAL ===== */}
        {view === "week" &&
          weekDates.map((date) => (
            <button
              key={date.toISOString()}
              onClick={() => {
                setActiveDay(date.getDate())
                setCurrentDate(
                  new Date(date.getFullYear(), date.getMonth(), 1)
                )
              }}
              className={`
                h-11 rounded-xl text-sm font-medium transition
                ${
                  isActive(date)
                    ? "bg-primary text-primary-foreground shadow-md"
                    : isToday(date)
                    ? "border border-primary text-primary"
                    : "bg-background hover:bg-accent"
                }
              `}
            >
              {date.getDate()}
            </button>
          ))}

        {/* ===== VISTA MENSUAL ===== */}
        {view === "month" && (
          <>
            {/* Espacios vacíos antes del primer día del mes */}
            {Array.from({ length: startDay }).map((_, i) => (
              <div key={`empty-${i}`} />
            ))}

            {/* Días del mes */}
            {Array.from({ length: daysInMonth }, (_, i) => {
              const date = new Date(year, month, i + 1)

              return (
                <button
                  key={i}
                  onClick={() => setActiveDay(i + 1)}
                  className={`
                    h-11 rounded-xl text-sm font-medium transition
                    ${
                      isActive(date)
                        ? "bg-primary text-primary-foreground shadow-md"
                        : isToday(date)
                        ? "border border-primary text-primary"
                        : "bg-background hover:bg-accent"
                    }
                  `}
                >
                  {i + 1}
                </button>
              )
            })}
          </>
        )}
      </div>
    </Card>
  )
}
