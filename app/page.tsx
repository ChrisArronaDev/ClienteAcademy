"use client"

import { useEffect, useState } from "react"
import { Tabs } from "@/components/tabs"
import { ProfileCard } from "@/components/profile-card"
import { ActivityFeed } from "@/components/activity-feed"
import { DocumentsSection } from "@/components/documents-section"
import { CalendarWidget } from "@/components/calendar-widget"
import { CalendarThemePicker } from "@/components/CalendarThemePicker"

export default function CRMDashboard() {
  const [color, setColor] = useState("221 83% 53%")

  // cargar preferencia
  useEffect(() => {
    const saved = localStorage.getItem("calendar-color")
    if (saved) setColor(saved)
  }, [])

  // guardar preferencia
  useEffect(() => {
    localStorage.setItem("calendar-color", color)
  }, [color])

  return (
    <main 
      className="min-h-screen bg-[#f6f7fb] p-6 pt-2"
      style={{
        // @ts-ignore
        "--primary": `hsl(${color})`,
        "--primary-foreground": "hsl(0 0% 100%)",
      }}
    >
      <Tabs />

      <div className="mt-3 grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-6">
        {/* Columna Izquierda - Perfil */}
        <div className="space-y-6">
        <ProfileCard />
        <div className="flex justify-end mb-4">
            <CalendarThemePicker onChange={setColor} />
          </div>  </div>

        {/* Columna Derecha - Contenido */}
        <div className="space-y-6">
          
          <CalendarWidget />
          <DocumentsSection />
          <ActivityFeed />
        </div>
      </div>
    </main>
  )
}
