"use client";
import React, { useState, useEffect } from 'react';

export default function IptvGrid() {
  const cards = [
    { img: "Cine.png", title: "Cine en casa" },
    { img: "Deportes.png", title: "Deportes en vivo" },
    { img: "Enter.png", title: "Entretenimiento familiar" },
    { img: "tom22.png", title: "Canales para todas las" },
    { img: "appmaxtv.png", title: "App MaxTV exclusiva" },
    { img: "Accesso.png", title: "Acceso a plataformas premium" },
  ];

  // const Play = () => {
  //   console.log("Button clicked!");
  // };

  // const handleClick = () => {
  //   console.log("Image clicked!");
  // };





  useEffect( () => {

    (

      async () => {

          const LocomotiveScroll = (await import('locomotive-scroll')).default

          const locomotiveScroll = new LocomotiveScroll();



          setTimeout( () => {

            //setIsLoading(false);

            document.body.style.cursor = 'default'

            window.scrollTo(0,0);

          }, 2000)

      }

    )()

  }, [])
  return (
    <div className="w-full h-full p-6 md:p-16 bg-white">
      {/* Text + Grid Section */}
      <div className="flex flex-col lg:flex-row gap-10 items-start mb-12">
        {/* Text Section */}
        <div className="lg:w-1/2 flex flex-col gap-6">
          <h1 className="text-[28px] sm:text-[36px] md:text-[44px] font-bold text-black leading-snug">
            IPTV España sin límites:
            <br />
            <span className="text-gray-500">
              MaxTV te ofrece la televisión que siempre soñaste
            </span>
          </h1>
          <p className="text-[14px] sm:text-[16px] md:text-[20px] text-black leading-relaxed">
            Con MaxTV, accede a más de 34.000 canales en vivo, 12.000 películas
            y 19.500 series desde cualquier dispositivo. Nuestra app oficial te
            ofrece acceso rápido, contenido exclusivo y compatibilidad con Smart
            TV, Android, iOS y más.
          </p>

<div className="mt-[10px] space-y-[50px] sm:mt-[80px] sm:space-y-[120px] md:mt-[100px] md:space-y-[150px]">
          <h2 className="text-[16px] sm:text-[20px] md:text-[24px] text-black font-semibold">
            Tu entretenimiento, sin límites.
          </h2>
          <button className="w-full sm:w-[200px] md:w-[220px] h-[44px] bg-black rounded-full font-bold text-white text-[14px] hover:bg-gray-800 transition-colors duration-300 flex items-center justify-center">
            <div className="flex items-center gap-3">
              <span>Aplicar ahora</span>
              <span className="w-[8px] h-[8px] rounded-full bg-[#9CCC50]"></span>
            </div>
          </button>
          </div>
         
        </div>

        {/* Dynamic Image Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 flex gap-4 w-full lg:w-1/2">
          {cards.map(({ img, title }, i) => (
            <div key={i} className="relative rounded-[20px] overflow-hidden group">
              <img
                src={img}
                alt={title}
                className="w-full h-[160px] sm:h-[200px] md:h-[240px] lg:h-[357.97px] object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-[#000000]/30"></div>
              <button className="absolute top-3 left-3 bg-black/80 w-[22px] h-[22px] flex items-center justify-center rounded-full text-white text-sm z-10">
                +
              </button>
              <h1 className="absolute bottom-3 left-3 text-white text-[13px] sm:text-[15px] md:text-[17px] font-bold drop-shadow-lg z-10">
                {title}
              </h1>
            </div>
          ))}
        </div>
      </div>

     {/* Image Section + Phone Mockup */}
<div className="flex flex-col md:flex-row justify-center items-center gap-5 mt-5">
  {/* Bloc 1 */}
  <div className="flex w-full h-[400px] sm:h-[400px] md:h-[600px] bg-[#FAFAFA] justify-center items-center rounded-lg p-1 relative overflow-hidden">
    
    {/* Image Container */}
    <div
      className="absolute top-1 sm:top-1 md:top-10 left-2 sm:left-[15%] md:left-[25%] 
                 p-4 sm:p-6 md:p-10 flex flex-col items-center justify-center 
                 w-full sm:w-[60%] md:w-[400px] h-full sm:h-[400px] md:h-[600px] 
                 bg-cover bg-center"
      style={{ backgroundImage: "url('t2.jpg')" }}
    >
      {/* Inner flex container (logo + button) */}
      <div className="bg-[#131E21] flex items-center justify-between w-full h-[80px] sm:h-16 md:h-20 rounded-lg px-3 sm:px-4 md:px-6">
        
        {/* Logo */}
        <img 
          src="mobilemax.svg" 
          alt="Logo" 
          className="max-w-[45%] sm:max-w-[45%] md:max-w-[50%] h-full object-contain"
        />

        {/* Button */}
        <a href="#contact-form" className="flex-shrink-0">
          <img 
            src="buttonmobile.svg" 
            alt="Button" 
            className="max-w-[45%] sm:max-w-[45%] md:max-w-[50%] h-full object-contain cursor-pointer"
          />
        </a>
      </div>



</div>
</div>

  {/* Bloc 2 */}
  <div className="w-full h-[300px] sm:h-[400px] md:h-[600px] bg-[#FAFAFA] rounded-lg relative p-4">
    <img
      src="phone-mockup.png"
      alt="Phone Mockup"
      className="w-full h-full object-cover rounded-lg"
    />
    <div className="absolute inset-0 flex items-center justify-center text-white  rounded-lg">
      <div className="text-center px-2">
        <h1 className="text-sm sm:text-base md:text-lg font-semibold">MaxTv</h1>
        <h2 className="text-xs sm:text-sm md:text-base mt-2">Minecraft Movie (2025)</h2>
        <p className="text-xs sm:text-sm md:text-base mt-2">Fantasy | 1h 41min</p>
        <button className="mt-4 text-xs sm:text-sm md:text-base bg-black text-white py-1 px-4 rounded-full">
          Ver ahora
        </button>
      </div>
    </div>
  </div>
</div>














<div className="w-full">
  {/* Section 1: Header */}
  <div className="flex flex-col md:flex-row mt-[30px] sm:mt-[50px] gap-6 md:gap-10 px-4 sm:px-6">
    <div className="flex gap-2 items-start sm:items-center">
      <button className="w-[18px] h-[18px] sm:w-[22px] sm:h-[22px] bg-black rounded-full text-white text-[15px] flex items-center justify-center">
        +
      </button>
      <div className="space-y-2 sm:space-y-4">
        <h1 className="text-black font-bold text-[14px] sm:text-[16px]">
          Servicios profesionales
        </h1>
        <h1 className="text-[24px] sm:text-[36px] md:text-[48px] font-bold text-black">
          ©2025
        </h1>
      </div>
    </div>
    <div className="space-y-3 sm:space-y-4">
      <h1 className="font-bold text-[28px] sm:text-[52px] md:text-[96px] lg:text-[144px] text-black leading-tight">
        +34K Canales.
      </h1>
      <h2 className="text-[16px] sm:text-[20px] md:text-[28px] lg:text-[32px] text-black leading-snug">
        Más de +23.000 canales al alcance de tu mano, sin interrupciones.
      </h2>
    </div>
  </div>

  {/* Section 2: Hero + Cards */}
  <div className="mt-[60px] sm:mt-[120px] flex flex-col lg:flex-row gap-6 px-4 sm:px-6">
    {/* Hero */}
    <div className="bg-black w-full p-6 md:p-12 rounded-[20px] relative overflow-hidden">
      <img
        src="chn.png"
        className="absolute left-1/2 top-0  max-h-full"
        alt=""
      />
      <div className="w-full flex justify-start relative z-10">
        <img
          className="w-[100px] sm:w-[140px] md:w-[180px]"
          src="maxtvwhite.svg"
          alt="MaxTv Logo"
        />
      </div>

      {/* Video CTA */}
      <div className="flex flex-col md:flex-row justify-center items-center mt-10 md:mt-20 gap-4 relative z-10">
        <button className="w-[56px] h-[56px] sm:w-[72px] sm:h-[72px] md:w-[92px] md:h-[92px] bg-white rounded-full flex justify-center items-center shadow-lg">
          <img
            className="w-[20px] h-[20px] sm:w-[28px] sm:h-[28px] md:w-[40px] md:h-[40px]"
            src="iconavi.svg"
            alt="Navigation"
          />
        </button>
        <div className="text-center md:text-left space-y-1 sm:space-y-2">
          <h1 className="text-white text-[16px] sm:text-[22px] md:text-[30px] font-semibold">
            Mira cómo funciona
          </h1>
          <p className="text-[12px] sm:text-[14px] md:text-[16px] text-white/50">
            (2010-2025©)
          </p>
        </div>
        <button className="w-[56px] h-[56px] sm:w-[72px] sm:h-[72px] md:w-[92px] md:h-[92px] bg-white rounded-full flex justify-center items-center shadow-lg">
          <img
            className="w-[12px] h-[12px] sm:w-[14px] sm:h-[14px] md:w-[16px] md:h-[18px]"
            src="play.svg"
            alt="Play"
          />
        </button>
      </div>

      {/* Text Section */}
      {/* Text Section */}

      <div className="mt-[20px]">
        <img src="max44.svg" alt="" />
      </div>
<div className="mt-[40px] md:mt-16 text-center md:text-left relative z-10 flex flex-col gap-12 md:gap-36">
  <div className="flex flex-col md:flex-row md:items-start gap-6 md:gap-24">
    {/* Left Side */}
    <div>
      <h2 className="text-sm sm:text-base md:text-lg text-white font-medium">
        Suscríbete ahora
      </h2>
    </div>

    {/* Right Side */}
    <div className="space-y-3 sm:space-y-4">
      <p className="text-sm sm:text-lg md:text-xl w-[333px] h-[32px]  text-white leading-snug max-w-xs sm:max-w-sm md:max-w-md">
        Películas, series y contenido VOD actualizados cada semana.
      </p>
      <p className="text-xs sm:text-sm text-white/50">
        Lo hacemos toda la semana
      </p>
    </div>
  </div>
</div>

</div>

    {/* Stats + Cards */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
      {/* Left Card */}
      <div
        className="flex flex-col justify-between bg-white rounded-2xl p-6"
        style={{ backgroundImage: "url('/bgr.svg')" }}
      >
        <div>
          <h3 className="text-gray-500 text-sm">Boost de rendimiento:</h3>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold mt-2">
            Velocidad +100%, <br /> cortar 0,00%
          </h1>
        </div>
        <div className="mt-8 sm:mt-10">
          <div className="flex text-yellow-400 text-lg mb-3">
            {"★★★★★".split("").map((star, i) => (
              <span key={i}>{star}</span>
            ))}
          </div>
          <p className="text-gray-600 text-sm md:text-base mb-4">
            “Desde que usamos MaxTV, ver la televisión es otro nivel. Todo
            fluido, sin cortes y con contenido nuevo cada semana.”
          </p>
          <div className="flex items-center gap-2">
            <img
              src="ava1.jpg"
              alt="Claudia"
              className="w-8 h-8 rounded-full"
            />
            <span className="text-sm font-medium text-gray-900">Claudia</span>
          </div>
        </div>
      </div>

      {/* Right Cards */}
      <div className="grid grid-rows-2 gap-6">
        {/* Speed Score */}
        <div className="bg-white rounded-2xl p-6 flex flex-col justify-center items-center text-center">
          <div className="w-[100px] sm:w-[110px] md:w-[123px] h-[100px] sm:h-[110px] md:h-[123px] flex items-center justify-center rounded-full border-[12px] sm:border-[16px] md:border-[20px] border-[#F1F1F1]">
            <span className="text-xl sm:text-2xl font-bold">100</span>
          </div>
          <h3 className="mt-3 sm:mt-4 font-semibold text-gray-800">
            puntaje de velocidad
          </h3>
          <p className="text-xs sm:text-sm text-gray-500 max-w-xs mt-1">
            Nuestros servidores rápidos garantizan una experiencia fluida y
            estable.
          </p>
        </div>

        {/* Clients Growth */}
        <div className="bg-white rounded-2xl p-6">
          <h1 className="text-2xl sm:text-3xl font-bold">70K</h1>
          <span className="text-xs text-green-600 font-semibold bg-green-100 px-2 py-1 rounded-full ml-2">
            +30%
          </span>
          <p className="text-xs sm:text-sm md:text-base text-gray-500 mt-1">
            Clientes felices <br /> Crecimiento constante desde 2010
          </p>

          <div className="flex items-end gap-1 sm:gap-2 mt-[50px] h-24 sm:h-28">
  {[53.41, 69.41, 58.41, 84.41, 126.41, 216].map((h, i) => (
    <div
      key={i}
      className="flex flex-col items-center justify-end text-[10px] sm:text-xs text-gray-500 flex-1"
    >
      <div
        className={`w-full max-w-[40px] rounded-[6px] sm:rounded-[10px] ${
          i === 5 ? "bg-black" : "bg-[#F5F5F5]"
        }`}
        style={{ height: `${h}px` }}
      ></div>
      <span className={`mt-1 ${i === 5 ? "text-black font-medium" : ""}`}>
        {i === 0
          ? "2010"
          : i === 1
          ? "2013"
          : i === 2
          ? "2015"
          : i === 3
          ? "2018"
          : i === 4
          ? "2023"
          : "2025"}
      </span>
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
