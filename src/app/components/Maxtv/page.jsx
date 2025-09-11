import React from "react";

export default function MaxTV() {
  return (
    <div className="p-4 md:p-[20px]">
      <div
        className="relative w-full h-full rounded-[20px] overflow-hidden"
        style={{ backgroundImage: "url('/bgmaxtv2.jpg')" }}
      >
        <div className="flex items-center justify-center">
          <div className="space-y-4 md:space-y-6 w-full">
            {/* logo */}
            <div>
              <img className="w-full md:w-[1343.8px] h-auto md:h-[400px]" src="maxtvbug.svg" alt="" />
            </div>

            {/* part 1 */}
            <div className="flex flex-col sm:flex-row items-center justify-center space-x-0 sm:space-x-10 mb-8">
              <div className="bg-[#F8FAF5]/93 w-full sm:w-[370px] h-auto sm:h-[641px] p-4 rounded-[30px]">
                <h1 className="text-[20px] sm:text-[25px] ml-[10px] text-black font-bold mb-4">Con otros servicios IPTV</h1>
                <div className="space-y-4">
                  {[
                    "Cortes frecuentes y servidores inestables",
                    "Lento acceso a canales y contenido VOD",
                    "Contenido repetido y poco actualizado",
                    "Dificultad para usar el servicio en múltiples dispositivos",
                    "Sin soporte técnico cuando más lo necesitas",
                    "Activación lenta después del pago",
                    "Precios altos por mala calidad",
                    "Muchas apps complicadas para ver el contenido",
                    "Servicios no autorizados o sin licencia",
                    "Una experiencia frustrante y poco fiable",
                  ].map((text, index) => (
                    <div key={index} className="flex items-center justify-center w-full h-[45px] bg-white p-2.5 rounded-full">
                      <div className="flex gap-2">
                        <img className="w-[25px] h-[25px]" src="nosmaile.svg" alt="Icon" />
                        <h1 className="w-[282px] text-[14px] text-black">{text}</h1>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* part 2 */}
              <div className="bg-[#3B3A3A]/90 w-full sm:w-[370px] h-auto sm:h-[641px] p-4 rounded-[30px]">
                <h1 className="text-[20px] sm:text-[25px] text-white ml-[10px] font-bold mb-4">MaxTv te ofrece</h1>
                <div className="space-y-4">
                  {[
                    "Más de 23.000 canales internacionales en alta calidad",
                    "Películas y series actualizadas cada semana",
                    "Paquetes deportivos premium sin cortes",
                    "App propia fácil de usar y rápida",
                    "Servidores rápidos y seguros, sin congelaciones",
                    "Compatible con todos los dispositivos (TV, móvil, tablet...)",
                    "Inteligencia artificial para optimizar y monitorear el servicio",
                    "Soporte técnico disponible 24/7",
                    "Actualizaciones automáticas constantes",
                    "Informes inteligentes para una experiencia sin fallos",
                  ].map((text, index) => (
                    <div key={index} className="flex items-center justify-center w-full h-[45px] bg-[#3B3A3A] p-2.5 rounded-full">
                      <div className="flex gap-2">
                        <img className="w-[25px] h-[25px]" src="smailte.svg" alt="Icon" />
                        <h1 className="w-[282px] text-[14px] text-white">{text}</h1>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
