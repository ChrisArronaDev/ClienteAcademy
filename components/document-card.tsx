"use client"

import { Upload, FileText } from "lucide-react"

/**
 * Props del componente DocumentCard.
 *
 * Representa una tarjeta de documento con opción de carga.
 */
interface DocumentCardProps {
  /**
   * Título del documento.
   * Ejemplo: "INE", "CURP", "Comprobante de domicilio"
   */
  title: string

  /**
   * Fecha en la que se subió o actualizó el documento.
   */
  date: string

  /**
   * Variante visual del fondo de la tarjeta.
   * Define el esquema de color y degradados.
   */
  gradient: "purple" | "blue" | "green"

  /**
   * Callback opcional para manejar la carga del archivo.
   * Si no se proporciona, se usa un input file por defecto.
   */
  onUpload?: () => void
}

/**
 * Tarjeta visual para documentos del usuario.
 *
 * Incluye:
 * - Fondo con degradados tipo "acuarela"
 * - Ícono representativo del documento
 * - Información básica (título y fecha)
 * - Acción para subir o reemplazar el archivo
 *
 * Es un componente principalmente visual (UI-first).
 */
export function DocumentCard({
  title,
  date,
  gradient,
  onUpload,
}: DocumentCardProps) {
  /**
   * Maneja la acción de subir archivo.
   *
   * - Si existe un callback externo, se ejecuta
   * - Si no, se crea dinámicamente un input file
   */
  const handleUpload = () => {
    if (onUpload) {
      onUpload()
      return
    }

    const input = document.createElement("input")
    input.type = "file"
    input.accept = ".pdf,.jpg,.jpeg,.png"

    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0]
      if (file) {
        // Placeholder para integración futura con backend
        console.log("Archivo seleccionado:", file.name)
      }
    }

    input.click()
  }

  /**
   * Estilos de fondo por variante.
   *
   * Se usan múltiples capas de gradientes radiales
   * para lograr un efecto orgánico y suave.
   */
  const gradientStyles = {
    purple: {
      background: `
        radial-gradient(circle at 85% 15%, rgba(242, 169, 255, 0.9) 0%, rgba(232, 211, 255, 0.7) 25%, rgba(255, 255, 255, 0.4) 45%, rgba(255, 255, 255, 0) 70%),
        radial-gradient(circle at 60% 35%, rgba(196, 181, 253, 0.6) 0%, rgba(196, 181, 253, 0.3) 30%, rgba(255, 255, 255, 0) 65%),
        radial-gradient(circle at 30% 90%, rgba(255, 255, 255, 0.6) 0%, rgba(255, 255, 255, 0.2) 40%, rgba(255, 255, 255, 0) 70%),
        linear-gradient(145deg, #c4b5fd 0%, #ffffff 70%)
      `,
    },
    blue: {
      background: `
        radial-gradient(circle at 80% 20%, rgba(147, 197, 253, 0.9) 0%, rgba(191, 219, 254, 0.7) 25%, rgba(255, 255, 255, 0.4) 45%, rgba(255, 255, 255, 0) 70%),
        radial-gradient(circle at 55% 40%, rgba(96, 165, 250, 0.6) 0%, rgba(96, 165, 250, 0.3) 30%, rgba(255, 255, 255, 0) 65%),
        radial-gradient(circle at 25% 85%, rgba(255, 255, 255, 0.6) 0%, rgba(255, 255, 255, 0.2) 40%, rgba(255, 255, 255, 0) 70%),
        linear-gradient(145deg, #93c5fd 0%, #ffffff 70%)
      `,
    },
    green: {
      background: `
        radial-gradient(ellipse at 25% 75%, rgba(179, 245, 199, 0.9) 10%, rgba(115, 207, 168, 0.6) 30%, rgba(115, 207, 168, 0.3) 50%, rgba(115, 207, 168, 0) 70%),
        radial-gradient(ellipse at 70% 30%, rgba(231, 255, 244, 0.8) 0%, rgba(179, 245, 199, 0.5) 15%, rgba(255, 255, 255, 0) 65%),
        linear-gradient(180deg, rgba(115, 207, 168, 0.6) 0%, rgba(255, 255, 255, 0.9) 60%),
        linear-gradient(135deg, #73cfa8 0%, #ffffff 80%)
      `,
    },
  }

  return (
    <div
      className="
        relative
        rounded-2xl
        p-5
        min-h-[140px]
        flex flex-col justify-between
        shadow-sm
        hover:shadow-md
        transition-all duration-300
        cursor-pointer
        group
        overflow-hidden
      "
      style={{
        background: gradientStyles[gradient].background,
        backgroundSize: "100% 100%",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Capa de textura sutil para efecto orgánico */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Ícono del documento */}
      <div className="relative z-10 mb-3">
        <div className="
          w-8 h-8
          rounded-lg
          bg-white/40
          flex items-center justify-center
          group-hover:bg-white/60
          transition-colors
        ">
          <FileText className="w-4 h-4 text-gray-700" />
        </div>
      </div>

      {/* Información del documento */}
      <div className="relative z-10 space-y-1">
        <h4 className="font-semibold text-base text-gray-900 leading-tight">
          {title}
        </h4>
        <p className="text-xs text-gray-600">
          Subido el {date}
        </p>
      </div>

      {/* Botón de carga */}
      <div className="absolute bottom-2.5 right-2.5 z-10">
        <button
          onClick={handleUpload}
          className="
            p-1.5
            hover:scale-110
            transition-transform
            rounded-lg
            hover:bg-white/30
            cursor-pointer
          "
          title="Subir archivo"
        >
          <Upload className="w-5 h-5 text-gray-700" />
        </button>
      </div>
    </div>
  )
}
