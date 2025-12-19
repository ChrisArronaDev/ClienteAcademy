import { DocumentCard } from "./document-card"

/**
 * Configuración de documentos del usuario.
 *
 * Se define como arreglo para:
 * - Renderizar las tarjetas de forma dinámica
 * - Facilitar la escalabilidad (agregar/quitar documentos)
 * - Separar datos de la vista
 */
const documents = [
  {
    title: "CURP",
    date: "15 Abril, 2025",
    gradient: "blue" as const,
  },
  {
    title: "RFC",
    date: "18 Abril, 2025",
    gradient: "purple" as const,
  },
  {
    title: "INE",
    date: "24 Abril, 2025",
    gradient: "green" as const,
  },
]

/**
 * Sección de documentos del usuario.
 *
 * Muestra un resumen visual de los documentos cargados,
 * utilizando tarjetas individuales con estilos diferenciados.
 *
 * Diseñada para dashboards o perfiles de usuario.
 */
export function DocumentsSection() {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm">
      {/* Encabezado de la sección */}
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-lg font-semibold text-gray-900">
          Documentos
        </h3>

        <button className="
          text-sm
          text-primary
          hover:text-primary/80
          font-medium
          cursor-pointer
          hover:underline
        ">
          Ver todos
        </button>
      </div>

      {/* Grid de documentos */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {documents.map((doc, index) => (
          <DocumentCard
            key={index}
            title={doc.title}
            date={doc.date}
            gradient={doc.gradient}
          />
        ))}
      </div>
    </div>
  )
}
