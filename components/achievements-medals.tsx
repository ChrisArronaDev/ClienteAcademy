"use client";

import { Flame, Star, Trophy } from "lucide-react";

/**
 * Componente que muestra las medallas de logros del usuario.
 *
 * Cada medalla representa un logro alcanzado (racha, nivel, ranking, etc.)
 * y se renderiza dinámicamente a partir de una configuración base.
 *
 * Este componente es 100% presentacional (UI only).
 */
export function AchievementsMedals() {
  
  const medals = [
    {
      icon: Flame,
      text: "7 días",
      // Gradiente principal de la medalla
      color: "from-primary/90 to-primary",
      // Sombra externa para efecto
      glow: "shadow-primary/30",
    },
    {
      icon: Trophy,
      text: "Cliente Oro",
      color: "from-primary/70 to-primary/90",
      glow: "shadow-primary/30",
    },
    {
      icon: Star,
      text: "Top Star",
      color: "from-primary/50 to-primary/70",
      glow: "shadow-primary/30",
    },
  ];

  return (
    <div className="w-full">
      {/* Título de la sección */}
      <h4 className="text-sm font-semibold mb-3">Logros</h4>

      {/* Contenedor de medallas */}
      <div className="flex gap-4">
        {medals.map((medal, index) => {
          /**
           * Se asigna el ícono dinámicamente
           * para poder renderizar distintos iconos
           * sin condicionales
           */
          const IconComponent = medal.icon;

          return (
            <div
              key={index}
              className={`
                flex-1
                p-5
                rounded-2xl
                bg-gradient-to-br ${medal.color}
                text-center
                font-semibold
                text-sm
                cursor-pointer
                hover:scale-105
                transition-all
                duration-300
                shadow-lg ${medal.glow}
                relative
                overflow-hidden
                group
              `}
            >
              {/* 
                Capa de brillo:
                Se muestra únicamente en hover para dar
                un efecto visual más premium
              */}
              <div className="
                absolute inset-0
                bg-gradient-to-br
                from-white/0
                via-white/20
                to-white/0
                opacity-0
                group-hover:opacity-100
                transition-opacity
                duration-500
              " />

              {/* Contenido principal de la medalla */}
              <div className="relative z-10 flex flex-col items-center gap-2">
                {/* Contenedor del ícono */}
                <div className="
                  w-10 h-10
                  rounded-full
                  bg-white/30
                  flex items-center justify-center
                  backdrop-blur-sm
                ">
                  <IconComponent className="w-5 h-5 text-white drop-shadow-md" />
                </div>

                {/* Texto del logro */}
                <span className="text-white font-bold drop-shadow-sm">
                  {medal.text}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
