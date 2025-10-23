"use client";
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function MaxTV() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 🔹 Background Parallax
      gsap.to(".maxtv-bg", {
        yPercent: 20,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      // 🔹 Title Animation
      gsap.fromTo(
        ".maxtv-title",
        { opacity: 0, y: 80, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".maxtv-title",
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // 🔹 Left Card Animation
      gsap.fromTo(
        ".maxtv-card-left",
        { opacity: 0, x: -120 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".maxtv-card-left",
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // 🔹 Right Card Animation
      gsap.fromTo(
        ".maxtv-card-right",
        { opacity: 0, x: 120 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".maxtv-card-right",
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // 🔹 Bullets (Items) Animation
      gsap.fromTo(
        ".maxtv-item",
        { opacity: 0, x: -40 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".maxtv-item",
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="p-4 sm:p-6 md:p-10 lg:p-14">
      <div
        className="relative w-full rounded-[20px] overflow-hidden bg-cover bg-center flex items-center justify-center maxtv-bg"
        style={{ backgroundImage: "url('/bgmaxtv2.jpg')" }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40" />

        {/* Content */}
        <div className="relative z-10 w-full max-w-[1400px] flex flex-col items-center text-center space-y-10 py-10 sm:py-14 md:py-20">
          {/* Title */}
          <h1 className="maxtv-title text-white font-extrabold tracking-tight leading-tight text-[40px] sm:text-[70px] md:text-[100px] lg:text-[150px]">
            MAXTV
            <span className="align-super text-[24px] sm:text-[40px] md:text-[50px]">®</span>
          </h1>

          {/* Cards Container */}
          <div className="flex flex-col lg:flex-row items-center justify-center gap-8 w-full px-2 sm:px-6">
            {/* Left Card */}
            <div className="maxtv-card-left bg-[#F8FAF5]/95 w-full sm:max-w-[500px] lg:max-w-[450px] p-5 sm:p-6 md:p-8 rounded-[30px] shadow-xl">
              <h2 className="text-[18px] sm:text-[22px] md:text-[24px] text-black font-bold mb-5 text-center sm:text-left">
                Con otros servicios IPTV
              </h2>
              <div className="space-y-3">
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
                  <div
                    key={index}
                    className="maxtv-item flex items-center bg-white px-3 sm:px-4 py-2 rounded-full"
                  >
                    <img
                      className="w-[18px] sm:w-[22px] h-[18px] sm:h-[22px]"
                      src="nosmaile.svg"
                      alt="Sad Icon"
                    />
                    <p className="ml-2 sm:ml-3 text-[13px] sm:text-[15px] text-black text-left">
                      {text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Card */}
            <div className="maxtv-card-right bg-[#3B3A3A]/98 w-full sm:max-w-[500px] lg:max-w-[450px] p-5 sm:p-6 md:p-8 rounded-[30px] shadow-xl">
              <h2 className="text-[18px] sm:text-[22px] md:text-[24px] text-white font-bold mb-5 text-center sm:text-left">
                MaxTv te ofrece
              </h2>
              <div className="space-y-3">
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
                  <div
                    key={index}
                    className="maxtv-item flex items-center bg-[#3B3A3A] px-3 sm:px-4 py-2 rounded-full"
                  >
                    <img
                      className="w-[18px] sm:w-[22px] h-[18px] sm:h-[22px]"
                      src="smailte.svg"
                      alt="Happy Icon"
                    />
                    <p className="ml-2 sm:ml-3 text-[13px] sm:text-[15px] text-white text-left">
                      {text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
