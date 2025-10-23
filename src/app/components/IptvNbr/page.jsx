"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function Counter({ to }) {
  const counterRef = useRef(null);

  useEffect(() => {
    if (!counterRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        counterRef.current,
        { innerText: 0 },
        {
          innerText: to,
          duration: 2,
          ease: "power1.out",
          snap: { innerText: 1 },
          scrollTrigger: {
            trigger: counterRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
          onUpdate: () => {
            const el = counterRef.current;
            if (el) el.innerText = Math.floor(el.innerText);
          },
        }
      );
    }, counterRef);

    return () => ctx && ctx.revert && ctx.revert();
  }, [to]);

  return <span ref={counterRef}>0</span>;
}

export default function IptvNbr() {
  return (
    <div className="relative w-full mt-[300px] h-auto bg-white overflow-hidden">
      {/* 🔹 Numbers Section */}
      <div className="relative w-full flex flex-col items-center justify-center py-12 md:py-20">
        <div className="relative grid grid-cols-2 gap-10 md:flex md:flex-row md:gap-[100px] text-center md:text-left">
          {/* Section 1 */}
          <div className="space-y-2 md:space-y-5">
            <h1 className="text-[40px] sm:text-[50px] md:text-[85px] font-bold">
              <Counter to={24} />k+
            </h1>
            <p className="text-gray-700 text-[13px] sm:text-[14px]">
              Canales en vivo
            </p>
          </div>

          {/* Section 2 */}
          <div className="space-y-2 md:space-y-5">
            <h1 className="text-[40px] sm:text-[50px] md:text-[85px] font-bold">
              <Counter to={12} />k+
            </h1>
            <p className="text-gray-700 text-[13px] sm:text-[14px]">
              Películas (VOD)
            </p>
          </div>

          {/* Section 3 */}
          <div className="space-y-2 md:space-y-5">
            <h1 className="text-[40px] sm:text-[50px] md:text-[85px] font-bold">
              <Counter to={20} />k+
            </h1>
            <p className="text-gray-700 text-[13px] sm:text-[14px]">
              Serie Vídeos
            </p>
          </div>

          {/* Section 4 */}
          <div className="space-y-2 md:space-y-5">
            <h1 className="text-[40px] sm:text-[50px] md:text-[85px] font-bold">
              <Counter to={70} />k+
            </h1>
            <p className="text-gray-700 text-[13px] sm:text-[14px]">
              Clientes felices
            </p>
          </div>
        </div>
      </div>

      {/* 🔹 Description Section */}
      <div className="relative flex flex-col md:flex-row gap-8 md:gap-[150px] px-6 md:px-[150px] mt-8 md:mt-16 items-center md:items-start text-center md:text-left">
        <div className="space-y-2 md:space-y-4">
          <h1 className="text-[18px] md:text-[20px] font-bold text-black">
            MaxTv®
          </h1>
          <p className="text-[14px] md:text-[15px] text-[#0A0A0A]">
            Nuestro enfoque es claro:
          </p>
        </div>

        <div className="space-y-4">
          <h1 className="text-[18px] sm:text-[20px] md:text-[30px] font-semibold text-black leading-tight">
            Nuestro compromiso es ofrecer una experiencia estable, rápida y sin interrupciones.
          </h1>
          <p className="text-[14px] md:text-[16px] text-gray-700 max-w-[526px] mx-auto md:mx-0">
            MaxTV no vende solo suscripciones, ofrecemos una experiencia. Nos centramos en
            calidad, velocidad y contenido actualizado cada semana.
          </p>
        </div>
      </div>

      {/* 🔹 About Section */}
      <div className="relative flex flex-col md:flex-row gap-8 md:gap-[200px] px-6 md:px-[150px] mt-[60px] items-center md:items-start">
        {/* Button & Label */}
        <div className="flex items-center gap-3 absolute md:static top-0 left-1/2 -translate-x-1/2 md:translate-x-0 mt-[-20px] md:mt-0">
          <button className="bg-black w-[22px] h-[22px] rounded-full text-white text-[14px] flex items-center justify-center">
            +
          </button>
          <p className="text-[14px] md:text-[16px] font-medium">Sobre nosotros</p>
        </div>

        {/* Text Content */}
        <div className="mt-10 md:mt-0 space-y-4 text-center md:text-left">
          <h1 className="text-[18px] md:text-[20px] font-bold text-black">
            MaxTv®
          </h1>
          <h1 className="text-[24px] sm:text-[30px] md:text-[60px] font-bold text-[#0A0A0A] leading-tight">
            Cómo funciona MaxTV® – Tu acceso a IPTV España
          </h1>
          <p className="text-[#0A0A0A] text-[14px] md:text-[16px] max-w-[436px] mx-auto md:mx-0">
            Mira cómo MaxTV® te conecta con lo mejor de IPTV España en segundos. Fácil, rápido
            y sin complicaciones.
          </p>
        </div>
      </div>
    </div>
  );
}
