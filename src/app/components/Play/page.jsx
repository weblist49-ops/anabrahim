import React from "react";

export default function Play() {
  return (
    <div className="p-4 md:p-[100px] w-full h-full">

<div className="flex flex-col items-center justify-center text-center space-y-6">
          {/* Planes de Precios */}
          <div className="w-[165px] h-[21px] bg-[#F8FAF5] rounded-full flex items-center justify-center">
            <h1 className="text-black text-[11px] font-bold">PLANES DE PRECIOS</h1>
          </div>

          {/* Elige el plan perfecto */}
          <div>
            <h1 className="text-black text-[32px] sm:text-[36px] md:text-[48px] font-bold max-w-full">
              Elige el plan perfecto para ti
            </h1>
            <h1 className="text-[14px] sm:text-[16px] md:text-[18px] text-[#0F0F0F]">Acceso inmediato tras el pago – activación 100% automática.</h1>
            <div className="flex items-center justify-center">
              <img src="cart.svg" alt="Cart" className="w-[150px] sm:w-[250px] md:w-[338px] h-[60px]" />
            </div>

            <h1 className="text-[14px] sm:text-[15px] md:text-[16px] text-[#0F0F0F]">Ahorra hasta el 70% pagando anualmente</h1>
          </div>
        </div>


      <div className="flex items-center justify-center w-full h-full bg-cover bg-center" style={{ backgroundImage: "url('/ver.jpg')" }}>
       
      </div>

      {/* Plan Cards Section */}
      <div className="mt-[50px] flex flex-col sm:flex-row justify-center gap-[20px] sm:gap-[40px]">
        {/* Plan Básico */}
        <div className="w-full sm:w-[393.33px] h-auto sm:h-[690.39px] rounded-[30px] p-2 border border-black bg-white">
          <div className="space-y-6">
            <div className="w-full bg-[#F8FAF5] border border-black rounded-[30px] p-4">
              <button className="bg-white px-3 py-1 text-xs text-black font-semibold rounded-full">BÁSICO</button>
              <div className="flex gap-1">
                <h1 className="text-[42px] sm:text-[52px] text-black font-bold">€15</h1>
                <h1 className="text-[#0F0F0F] text-[14px] sm:text-[15px]">/ 1 mes</h1>
              </div>
              <h1 className="text-[#0F0F0F] text-[14px] sm:text-[16px]">Ideal para probar MaxTv durante un mes</h1>
            </div>

            {/* Features List */}
            <div className="space-y-3 text-sm text-[#0F0F0F]">
              <div className="flex items-center">
                <img src="good.svg" alt="tm" />
                <span>Todos los canales de España y más</span>
              </div>
              <div className="flex items-center">
                <img src="good.svg" alt="tm" />
                <span>+24.000 Canales en vivo</span>
              </div>
              <div className="flex items-center">
                <img src="good.svg" alt="tm" />
                <span>+12.000 Películas (VOD)</span>
              </div>
              <div className="flex items-center">
                <img src="good.svg" alt="tm" />
                <span>+19.500 Series</span>
              </div>
              <div className="flex items-center">
                <img src="good.svg" alt="tm" />
                <span>Activation in less than 10 minutes</span>
              </div>
              <div className="flex items-center">
                <img src="good.svg" alt="tm" />
                <span>4K, FHD, HD & SD</span>
              </div>
              <div className="flex items-center">
                <img src="good.svg" alt="tm" />
                <span>Anti-freeze Tecnología</span>
              </div>
              <div className="flex items-center">
                <img src="good.svg" alt="tm" />
                <span>99.99% de estabilidad</span>
              </div>
              <div className="flex items-center">
                <img src="good.svg" alt="tm" />
                <span>Función Catch-Up</span>
              </div>
              <div className="flex items-center">
                 <img src="no.svg" alt="" />
                <span className="text-black/50" >VPN incluido dentro de la App MaxTV</span>
              </div>
            </div>

            {/* Activate Button */}
            <div className="mt-[130px]">
              <button className="w-full py-2 bg-black text-white rounded-[30px] shadow-lg shadow-black text-lg">Activar ahora</button>
            </div>
          </div>
        </div>

        {/* Plan PRO */}
        <div className="w-full  sm:w-[393.33px] h-auto sm:h-[690.39px] rounded-[30px] p-2 border border-white bg-black text-white">
          <div className="space-y-6">
            <div className="bg-white/20 rounded-[30px] px-4 py-2">
              <div className="flex justify-between">
                <button className="bg-white/20 px-3 py-1 text-xs text-[#CCFC7E] font-semibold rounded-full">PRO</button>
                <button className="bg-[#CCFC7E] px-3 py-1 border border-white text-[11px] text-black font-semibold rounded-full">MEJOR VALOR</button>
              </div>
              <div className="flex gap-1">
                <h1 className="text-[42px] sm:text-[52px] font-bold">€50</h1>
                <h1 className="text-[#D1D5DB] text-[14px] sm:text-[15px]">/ 1 año</h1>
              </div>
              <h1 className="text-[#D1D5DB] text-[16px]">Ahorra 70% comparado al plan mensual</h1>
            </div>

            {/* Features List */}
            <div className="space-y-6 text-sm">
              <div className="flex items-center">
                <img src="good.svg" alt="tm" />
                <span>Todos los canales de España y más</span>
              </div>
              <div className="flex items-center">
                <img src="good.svg" alt="tm" />
                <span>+24.000 Canales en vivo</span>
              </div>
              <div className="flex items-center">
                <img src="good.svg" alt="tm" />
                <span>+12.000 Películas (VOD)</span>
              </div>
              <div className="flex items-center">
                <img src="good.svg" alt="tm" />
                <span>+19.500 Series</span>
              </div>
              <div className="flex items-center">
                <img src="good.svg" alt="tm" />
                <span>VPN incluido dentro de la App MaxTV</span>
              </div>
              <div className="flex items-center">
                <img src="good.svg" alt="tm" />
                <span>Tu cuenta se activa sola y al instante</span>
              </div>
              <div className="flex items-center">
                <img src="good.svg" alt="tm" />
                <span>Anti-freeze Tecnología</span>
              </div>
              <div className="flex items-center">
                <img src="good.svg" alt="tm" />
                <span>99.99% de estabilidad</span>
              </div>
              <div className="flex items-center">
                <img src="good.svg" alt="tm" />
                <span>Función Catch-Up</span>
              </div>
              <div className="flex items-center">
                <img src="good.svg" alt="tm" />
                <span>Garantía para todo el año</span>
              </div>
            </div>

            {/* Activate Button */}
            <div className="">
              <button className="w-full py-2 bg-[#CCFC7E] text-black  shadow-lg shadow-[#CCFC7E] rounded-[30px] text-lg">Activar ahora</button>
            </div>
          </div>
        </div>

        {/* Plan Prima */}
        <div className="w-full sm:w-[393.33px] h-auto sm:h-[690.39px] rounded-[30px] p-2 border border-black bg-white">
          <div className="space-y-6">
            <div className="bg-[#F8FAF5] border border-black rounded-[30px] p-4">
              <button className="bg-white px-3 py-1 text-xs text-black font-semibold rounded-full">PRIMA</button>
              <div className="flex gap-1">
                <h1 className="text-[42px] sm:text-[52px] text-black font-bold">€90</h1>
                <h1 className="text-[#0F0F0F] text-[14px] sm:text-[15px]">/ 2 años</h1>
              </div>
              <h1 className="text-[#0F0F0F] text-[16px]">Precio más bajo por mes: solo 3,75€</h1>
              <h1 className="text-[#0F0F0F] text-[12px] w-full">Para quienes ya confían en MaxTv y quieren tranquilidad.</h1>
            </div>

            {/* Features List */}
            <div className="space-y-[12px] text-sm text-[#0F0F0F]">
              <div className="flex items-center">
                <img src="good.svg" alt="tm" />
                <span>Bonus exclusivo: Soporte VIP + 2 meses gratis</span>
              </div>
              <div className="flex items-center">
                <img src="good.svg" alt="tm" />
                <span>Todos los canales de España y más</span>
              </div>
              <div className="flex items-center">
                <img src="good.svg" alt="tm" />
                <span>+24.000 Canales en vivo</span>
              </div>
              <div className="flex items-center">
                <img src="good.svg" alt="tm" />
                <span>+12.000 Películas (VOD)</span>
              </div>
              <div className="flex items-center">
                <img src="good.svg" alt="tm" />
                <span>+19.500 Series</span>
              </div>
              <div className="flex items-center">
                <img src="good.svg" alt="tm" />
                <span>VPN incluido dentro de la App MaxTV</span>
              </div>
              <div className="flex items-center">
                <img src="good.svg" alt="tm" />
                <span>Tu cuenta se activa sola y al instante</span>
              </div>
              <div className="flex items-center">
                <img src="good.svg" alt="tm" />
                <span>Anti-freeze Tecnología</span>
              </div>
              <div className="flex items-center">
                <img src="good.svg" alt="tm" />
                <span>99.99% de estabilidad</span>
              </div>
              <div className="flex items-center">
                <img src="good.svg" alt="tm" />
                <span>Función Catch-Up</span>
              </div>
              <div className="flex items-center">
                <img src="good.svg" alt="tm" />
                <span>Garantía para los 2 años completos</span>
              </div>
            </div>

            {/* Activate Button */}
            <div className="mt-[67px]">
              <button className="w-full py-2 bg-black text-white shadow-lg shadow-black rounded-[30px] text-lg">Activar ahora</button>
            </div>
          </div>
        </div>
      </div>


      <div className="flex items-center justify-center py-12 bg-white">
  <div className="w-full text-center">
    <div className="flex justify-center sm:justify-start items-center gap-2 mb-6">
      <span className="text-white bg-black rounded-full w-[18px] h-[18px] ">+</span>
      <span className="text-black text-[14px] sm:text-[16px]">testimonios</span>
    </div>
    {/* text 1 */}
    <div className="space-y-2">
    <h1 className="text-[36px] sm:text-[48px] md:text-[72px] lg:text-[96px] xl:text-[144px] font-bold text-black mt-6">
  Experiencias.
</h1>

    </div>
    {/* text 2 */}
    <div className="mt-4 sm:mt-8">
      <h1 className="text-[24px] sm:text-[32px] md:text-[36px] text-black font-bold">
        ©2025
      </h1>
    </div>
  </div>
</div>




        
</div>
  );
}
