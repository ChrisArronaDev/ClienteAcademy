"use client"

import { useState } from "react"

const tabs = ["cliente", "Configuración", "Citas", "Facturación"]

export function Tabs() {
  const [activeTab, setActiveTab] = useState("cliente")

  return (
    <nav className="flex gap-6 justify-end border-b border-gray-200 mb-3">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => setActiveTab(tab)}
          className={`py-3 px-1 font-medium transition-colors cursor-pointer ${
            activeTab === tab ? "text-primary border-b-2 border-primary" : "text-gray-500 hover:text-gray-700"
          }`}
        >
          {tab}
        </button>
      ))}
    </nav>
  )
}
