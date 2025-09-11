import React from "react";

export default function IptvNbr() {
  return (
    <div className="w-full h-full p-4 md:px-[150px]">
      <div className="w-full bg-white h-auto md:h-[560.56px]">
        <div className="flex flex-col md:flex-row gap-12 md:gap-[150px]">
          {/* Section 1 */}
          <div className="space-y-[20px]">
            <h1 className="text-[55px] md:text-[85px] font-bold">24k+</h1>
            <h1 className="text-[#0A0A0A] text-[14px]">canales en vivo</h1>
          </div>

          {/* Section 2 */}
          <div className="space-y-[20px]">
            <h1 className="text-[55px] md:text-[85px] font-bold">12K+</h1>
            <h1 className="text-[#0A0A0A] text-[14px]">películas (VOD)</h1>
          </div>

          {/* Section 3 */}
          <div className="space-y-[20px]">
            <h1 className="text-[55px] md:text-[85px] font-bold">20k+</h1>
            <h1 className="text-[#0A0A0A] text-[14px]">Serie Vídeos</h1>
          </div>

          {/* Section 4 */}
          <div className="space-y-[20px]">
            <h1 className="text-[55px] md:text-[85px] font-bold">70k+</h1>
            <h1 className="text-[#0A0A0A] text-[14px]">Clientes felices</h1>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-12 md:gap-[250px] mt-12">
        <div className="space-y-4">
          <h1 className="text-[20px] text-black font-bold">MaxTv®</h1>
          <h1 className="text-[#0A0A0A] text-[15px]">Nuestro enfoque es claro:</h1>
        </div>

        <div className="space-y-4">
          <h1 className="text-[#0A0A0A] text-[30px]">Nuestro compromiso es ofrecer una experiencia estable, rápida y sin interrupciones para todos nuestros clientes.</h1>
          <h1 className="text-[16px] text-[#090909] w-full md:w-[526px]">MaxTV no vende solo suscripciones, ofrecemos una experiencia. Nos centramos en calidad, velocidad y contenido actualizado cada semana para que no te pierdas nada.</h1>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-12 md:gap-[300px] mt-[50px]">
        <div className="flex items-center gap-2">
          <button className="bg-black w-[18px] h-[18px] rounded-full text-white">+</button>
          <h1 className="text-[16px]">Sobre nosotros</h1>
        </div>

        <div className="space-y-4">
          <h1 className="text-[20px] font-bold text-black">MaxTv®</h1>
          <h1 className="text-[60px] font-bold text-[#0A0A0A]">Cómo funciona MaxTV® – Tu acceso a IPTV España</h1>
          <h1 className="text-[#0A0A0A] text-[16px] w-full md:w-[436px]">Mira cómo MaxTV® te conecta con lo mejor de IPTV España en segundos. Fácil, rápido y sin complicaciones.</h1>
        </div>
      </div>
    </div>
  );
}
