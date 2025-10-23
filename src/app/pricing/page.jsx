"use client";

import React  from "react";

import "./responsive.css"
import Faq  from "../components/Faq/page";


import Navbar from "../components/Navber/page";

import en from "../components/locales/en.json";
import es from "../components/locales/es.json";
import ar from "../components/locales/ar.json";



const testimonials = [
    {
      name: "Finnian Graves",
      role: "Digital Marketing Strategist",
      image: "https://c.animaapp.com/mg72tb7zupSpNM/img/avatar-wrapper-3.svg",
      text: "Saasleek has revolutionized the way I handle campaigns. The AI-driven insights are spot on, and the automation has saved me hours every week. I can't imagine going back to the old way of doing things!"
    },
    {
      name: "Orion Vance",
      role: "E-commerce Business Owner",
      image: "https://c.animaapp.com/mg72tb7zupSpNM/img/avatar-wrapper-3.svg",
      text: "Before Saasleek, managing multiple platforms felt chaotic. Now, everything is in one place, and I can see how my business is performing at a glance. It's been a game changer for my company."
    },
    {
      name: "Silas Leighton",
      role: "Financial Consultant",
      image: "https://c.animaapp.com/mg72tb7zupSpNM/img/avatar-wrapper-3.svg",
      text: "The predictive analytics feature is amazing! I've been able to make smarter, data-driven decisions for my clients, and they've noticed the difference. Saasleek has definitely helped me stand out."
    },
    {
      name: "Callum Yates",
      role: "Social Media Manager",
      image: "https://c.animaapp.com/mg72tb7zupSpNM/img/avatar-wrapper-3.svg",
      text: "Saasleek helped me take control of my social media data in ways I never thought possible. The real-time updates and intuitive dashboard allow me to make quick, informed decisions."
    },
    {
      name: "Jasper Lowell",
      role: "Tech Startup Founder",
      image: "https://c.animaapp.com/mg72tb7zupSpNM/img/avatar-wrapper-3.svg",
      text: "We used to struggle with data management, but with Saasleek, it's a breeze. From integrating platforms to AI analysis, it's like having an extra team member who never sleeps!"
    }
  ];
export default function Page(){
    const translations = { en, es, ar };
   // const t = translations[lang] || en; // ✅ fallback للإنجليزية
  




return (

    <div>
< Navbar />
{/* bg */}

      <div>
        {/* Hello world */}
       
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta charSet="utf-8" />
        <link rel="stylesheet" href="globals.css" />
        <link rel="stylesheet" href="styleguide.css" />
        <link rel="stylesheet" href="responsive.css" />
        <div className="pricing-container">
          {/* Hero Background */}
          <img className="hero-background" src="https://c.animaapp.com/mh1cxsqlAsavW9/img/hero.svg" alt="Hero background" />
          {/* Main Content Wrapper */}
          <div className="content-wrapper">
            {/* Header Section */}
            <header className="header-section">
              <div className="badge">
                <span className="badge-text">PLANES DE PRECIOS</span>
              </div>
              <h1 className="main-title">
                Elige el plan perfecto para ti
              </h1>
              <p className="main-subtitle">
                Acceso inmediato tras el pago – activación 100% automática.
              </p>
            </header>
            {/* Savings Banner */}
            <div className="savings-banner">
              <p className="savings-text">
                Ahorre hasta el 70% pagando anualmente
              </p>
            </div>
            {/* Pricing Cards Grid */}
            <div className="pricing-grid">
              {/* Basic Plan Card */}
              <article className="pricing-card pricing-card-basic">
                <div className="card-header">
                  <div className="plan-badge plan-badge-basic">
                    <span className="plan-badge-text">BÁSICO</span>
                  </div>
                  <div className="price-section">
                    <span className="price">€15</span>
                    <span className="price-period">/ 1 mes</span>
                  </div>
                  <p className="plan-description">
                    Ideal para probar MaxTv durante un mes
                  </p>
                </div>
                <ul className="features-list">
                  <li className="feature-item">
                    <img className="feature-icon" src="https://c.animaapp.com/mh1cxsqlAsavW9/img/icon---svg.svg" alt="Check" />
                    <span>Todos los canales de España y más</span>
                  </li>
                  <li className="feature-item">
                    <img className="feature-icon" src="https://c.animaapp.com/mh1cxsqlAsavW9/img/icon---svg.svg" alt="Check" />
                    <span>+24.000 Canales en vivo</span>
                  </li>
                  <li className="feature-item">
                    <img className="feature-icon" src="https://c.animaapp.com/mh1cxsqlAsavW9/img/icon---svg.svg" alt="Check" />
                    <span>+12.000 Películas (VOD)</span>
                  </li>
                  <li className="feature-item">
                    <img className="feature-icon" src="https://c.animaapp.com/mh1cxsqlAsavW9/img/icon---svg.svg" alt="Check" />
                    <span>+19.500 Series</span>
                  </li>
                  <li className="feature-item">
                    <img className="feature-icon" src="https://c.animaapp.com/mh1cxsqlAsavW9/img/icon---svg.svg" alt="Check" />
                    <span>Activation in less than 10 minutes</span>
                  </li>
                  <li className="feature-item">
                    <img className="feature-icon" src="https://c.animaapp.com/mh1cxsqlAsavW9/img/icon---svg.svg" alt="Check" />
                    <span>4K, FHD, HD &amp; SD</span>
                  </li>
                  <li className="feature-item">
                    <img className="feature-icon" src="https://c.animaapp.com/mh1cxsqlAsavW9/img/icon---svg.svg" alt="Check" />
                    <span>Anti-freeze Tecnología</span>
                  </li>
                  <li className="feature-item">
                    <img className="feature-icon" src="https://c.animaapp.com/mh1cxsqlAsavW9/img/icon---svg.svg" alt="Check" />
                    <span>99.99% de estabilidad</span>
                  </li>
                  <li className="feature-item feature-item-disabled">
                    <img className="feature-icon" src="https://c.animaapp.com/mh1cxsqlAsavW9/img/icon---svg-8.svg" alt="Cross" />
                    <span>VPN incluido dentro de la App MaxTV</span>
                  </li>
                  <li className="feature-item">
                    <img className="feature-icon" src="https://c.animaapp.com/mh1cxsqlAsavW9/img/icon---svg.svg" alt="Check" />
                    <span>Función Catch-Up</span>
                  </li>
                </ul>
                <button className="cta-button cta-button-basic">
                  Activar ahora
                </button>
              </article>
              {/* Pro Plan Card (Featured) */}
              <article className="pricing-card pricing-card-pro">
                <div className="card-header card-header-pro">
                  <div className="badge-group">
                    <div className="plan-badge plan-badge-pro">
                      <span className="plan-badge-text">PRO</span>
                    </div>
                    <div className="best-value-badge">
                      <span className="best-value-text">MEJOR VALOR</span>
                    </div>
                  </div>
                  <div className="price-section">
                    <span className="price price-pro">€50</span>
                    <span className="price-period price-period-pro">/ 1 año</span>
                  </div>
                  <p className="plan-description plan-description-pro">
                    <span className="description-normal">Ahorra </span>
                    <span className="description-highlight">70%</span>
                    <span className="description-normal"> comparado al plan mensual,<br />Solo </span>
                    <span className="description-highlight">4,16€</span>
                    <span className="description-normal">/mes con el plan anual</span>
                  </p>
                </div>
                <ul className="features-list features-list-pro">
                  <li className="feature-item feature-item-pro">
                    <img className="feature-icon" src="https://c.animaapp.com/mh1cxsqlAsavW9/img/icon---svg.svg" alt="Check" />
                    <span>Todos los canales de España y más</span>
                  </li>
                  <li className="feature-item feature-item-pro">
                    <img className="feature-icon" src="https://c.animaapp.com/mh1cxsqlAsavW9/img/icon---svg.svg" alt="Check" />
                    <span>+24.000 Canales en vivo</span>
                  </li>
                  <li className="feature-item feature-item-pro">
                    <img className="feature-icon" src="https://c.animaapp.com/mh1cxsqlAsavW9/img/icon---svg.svg" alt="Check" />
                    <span>+12.000 Películas (VOD)</span>
                  </li>
                  <li className="feature-item feature-item-pro">
                    <img className="feature-icon" src="https://c.animaapp.com/mh1cxsqlAsavW9/img/icon---svg.svg" alt="Check" />
                    <span>+19.500 Series</span>
                  </li>
                  <li className="feature-item feature-item-pro">
                    <img className="feature-icon" src="https://c.animaapp.com/mh1cxsqlAsavW9/img/icon---svg.svg" alt="Check" />
                    <span>VPN incluido dentro de la App MaxTV</span>
                  </li>
                  <li className="feature-item feature-item-pro">
                    <img className="feature-icon" src="https://c.animaapp.com/mh1cxsqlAsavW9/img/icon---svg.svg" alt="Check" />
                    <span>Tu cuenta se activa sola y al instante</span>
                  </li>
                  <li className="feature-item feature-item-pro">
                    <img className="feature-icon" src="https://c.animaapp.com/mh1cxsqlAsavW9/img/icon---svg.svg" alt="Check" />
                    <span>4K, FHD, HD &amp; SD</span>
                  </li>
                  <li className="feature-item feature-item-pro">
                    <img className="feature-icon" src="https://c.animaapp.com/mh1cxsqlAsavW9/img/icon---svg.svg" alt="Check" />
                    <span>Anti-freeze Tecnología</span>
                  </li>
                  <li className="feature-item feature-item-pro">
                    <img className="feature-icon" src="https://c.animaapp.com/mh1cxsqlAsavW9/img/icon---svg.svg" alt="Check" />
                    <span>99.99% de estabilidad</span>
                  </li>
                  <li className="feature-item feature-item-pro">
                    <img className="feature-icon" src="https://c.animaapp.com/mh1cxsqlAsavW9/img/icon---svg.svg" alt="Check" />
                    <span>Función Catch-Up</span>
                  </li>
                  <li className="feature-item feature-item-pro">
                    <img className="feature-icon" src="https://c.animaapp.com/mh1cxsqlAsavW9/img/icon---svg.svg" alt="Check" />
                    <span>Garantía para todo el año</span>
                  </li>
                  <li className="feature-item feature-item-pro">
                    <img className="feature-icon" src="https://c.animaapp.com/mh1cxsqlAsavW9/img/icon---svg.svg" alt="Check" />
                    <span>Soporte técnico 24/7</span>
                  </li>
                </ul>
                <button className="cta-button cta-button-pro">
                  Activar ahora
                </button>
              </article>
              {/* Premium Plan Card */}
              <article className="pricing-card pricing-card-premium">
                <div className="card-header">
                  <div className="plan-badge plan-badge-premium">
                    <span className="plan-badge-text">PRIMA</span>
                  </div>
                  <div className="price-section">
                    <span className="price">€90</span>
                    <span className="price-period">/2 años</span>
                  </div>
                  <p className="plan-description plan-description-premium">
                    Precio más bajo por mes: solo 3,75€<br />
                    <span className="description-small">Para quienes ya confían en MaxTv y quieren tranquilidad.</span>
                  </p>
                </div>
                <ul className="features-list">
                  <li className="feature-item">
                    <img className="feature-icon" src="https://c.animaapp.com/mh1cxsqlAsavW9/img/icon---svg.svg" alt="Check" />
                    <span>Bonus exclusivo: Soporte VIP + 2 meses gratis</span>
                  </li>
                  <li className="feature-item">
                    <img className="feature-icon" src="https://c.animaapp.com/mh1cxsqlAsavW9/img/icon---svg.svg" alt="Check" />
                    <span>Todos los canales de España y más</span>
                  </li>
                  <li className="feature-item">
                    <img className="feature-icon" src="https://c.animaapp.com/mh1cxsqlAsavW9/img/icon---svg.svg" alt="Check" />
                    <span>+24.000 Canales en vivo</span>
                  </li>
                  <li className="feature-item">
                    <img className="feature-icon" src="https://c.animaapp.com/mh1cxsqlAsavW9/img/icon---svg.svg" alt="Check" />
                    <span>+12.000 Películas (VOD)</span>
                  </li>
                  <li className="feature-item">
                    <img className="feature-icon" src="https://c.animaapp.com/mh1cxsqlAsavW9/img/icon---svg.svg" alt="Check" />
                    <span>+19.500 Series</span>
                  </li>
                  <li className="feature-item">
                    <img className="feature-icon" src="https://c.animaapp.com/mh1cxsqlAsavW9/img/icon---svg.svg" alt="Check" />
                    <span>VPN incluido dentro de la App MaxTV</span>
                  </li>
                  <li className="feature-item">
                    <img className="feature-icon" src="https://c.animaapp.com/mh1cxsqlAsavW9/img/icon---svg.svg" alt="Check" />
                    <span>Tu cuenta se activa sola y al instante</span>
                  </li>
                  <li className="feature-item">
                    <img className="feature-icon" src="https://c.animaapp.com/mh1cxsqlAsavW9/img/icon---svg.svg" alt="Check" />
                    <span>Anti-freeze Tecnología</span>
                  </li>
                  <li className="feature-item">
                    <img className="feature-icon" src="https://c.animaapp.com/mh1cxsqlAsavW9/img/icon---svg.svg" alt="Check" />
                    <span>99.99% de estabilidad</span>
                  </li>
                  <li className="feature-item">
                    <img className="feature-icon" src="https://c.animaapp.com/mh1cxsqlAsavW9/img/icon---svg.svg" alt="Check" />
                    <span>Garantía para los 2 años completos</span>
                  </li>
                  <li className="feature-item">
                    <img className="feature-icon" src="https://c.animaapp.com/mh1cxsqlAsavW9/img/icon---svg.svg" alt="Check" />
                    <span>Función Catch-Up</span>
                  </li>
                  <li className="feature-item">
                    <img className="feature-icon" src="https://c.animaapp.com/mh1cxsqlAsavW9/img/icon---svg.svg" alt="Check" />
                    <span>Soporte técnico 24/7</span>
                  </li>
                </ul>
                <button className="cta-button cta-button-premium">
                  Activar ahora
                </button>
              </article>
            </div>
            {/* Testimonials Section */}
            <section className="testimonials-section">
              <div className="testimonials-header">
                <div className="testimonials-badge">
                  <span className="testimonials-badge-text">testimonios</span>
                </div>
                <div className="testimonials-divider" />
              </div>
              <h2 className="testimonials-title">Experiencias.</h2>
              <p className="testimonials-year">©2025</p>
            </section>
            


            
          </div>

          {/* ara */}
          <div className="w-full min-h-screen bg-black px-6 md:px-20 py-16 flex flex-col md:flex-row gap-16">
      {/* Left Section */}
      <div className="flex-1 space-y-6 text-center md:text-left">
        <span className="inline-block bg-[#CCFC7E]/20 text-[#CCFC7E] text-xs font-bold px-3 py-1 rounded-full">
          { "Testimonials"}
        </span>
        <h1 className="text-white text-4xl md:text-5xl font-bold leading-tight">
          { "What our clients say"}
        </h1>
        <p className="text-white/70 text-lg max-w-md mx-auto md:mx-0">
          {"Hear from people who love our service."}
        </p>
      </div>

      {/* Right Section */}
      <div className="flex-1 flex flex-col justify-between">
        <div className="space-y-6 max-h-[700px] overflow-y-auto pr-2">
          {testimonials.map((tItem, index) => (
            <div key={index} className="bg-white/10 rounded-2xl space-y-4 p-4">
              <div className="flex items-start gap-4">
                <img
                  src={tItem.image}
                  alt={tItem.name}
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-full"
                />
                <div>
                  <h3 className="text-white font-semibold text-lg">
                    {tItem.name}
                  </h3>
                  <p className="text-white/50 text-xs uppercase tracking-wide">
                    {tItem.role}
                  </p>
                </div>
              </div>
              <p className="text-white/90 text-sm sm:text-base leading-relaxed">
                {tItem.text}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 bg-[#CCFC7E] px-4 py-3 rounded-2xl flex items-center justify-between">
          <div className="flex -space-x-3">
            {testimonials.slice(0, 5).map((tItem, i) => (
              <img
                key={i}
                src={tItem.image}
                alt={tItem.name}
                className="w-10 h-10 rounded-full border-2 border-white"
              />
            ))}
          </div>
          <button className="bg-[#CCFC7E] px-6 py-2 rounded-full font-medium text-black text-sm hover:bg-[#b8e86d] transition">
            { "Read all"}
          </button>
        </div>
      </div>
    </div>

    <Faq  />
{/* /form */}
<div className="w-full min-h-screen bg-black px-6 py-12 md:px-20 lg:px-40">
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-32">
        {/* form */}
        <div className="bg-white w-full max-w-md rounded-2xl p-6">
          <div className="space-y-6">
            {/* text */}
            <div className="space-y-3">
              <h1 className="text-[20px] text-black font-bold">MaxTv® </h1>
              <h1 className="text-[26px] md:text-[38px] text-black font-bold">
                Tienes algo en mente?
              </h1>
            </div>

            {/* inputs */}
            <div className="space-y-4">
              <div>
                <h1 className="text-[12px] text-black">Su nombre*</h1>
                <input
                  className="bg-[#F5F5F5] rounded-lg w-full h-[48px] md:h-[58px] px-3"
                  type="text"
                />
              </div>

              <div>
                <h1 className="text-[12px] text-black">E-mail*</h1>
                <input
                  className="bg-[#F5F5F5] rounded-lg w-full h-[48px] md:h-[58px] px-3"
                  type="text"
                />
              </div>

              <div>
                <h1 className="text-[12px] text-black">Mensaje</h1>
                <textarea
                  className="bg-[#F5F5F5] rounded-lg w-full h-[48px] p-3 resize-none"
                />
              </div>

              <div className="space-y-4 mt-6">
                <button className="w-full h-[48px] md:h-[58px] bg-black text-white rounded-full text-[16px] md:text-[18px]">
                  Enviar un mensaje
                </button>

                <p className="text-[#0A0A0A]/50 text-[12px] text-center">
                  By submitting, you agree to our{" "}
                  <span className="text-black">Terms</span> and{" "}
                  <span className="text-black">Privacy Policy</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* right text */}
        <div className="flex-1 space-y-16">
          <div>
            <h1 className="text-white text-[48px] sm:text-[72px] md:text-[100px] lg:text-[144px] font-bold leading-none">
              Hablemos
            </h1>
            <p className="text-white text-[16px] md:text-[24px] lg:text-[30px] mt-4">
              Cuéntanos lo que necesitas — ya sea soporte, suscripción o
              cualquier duda.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-6">
            <div className="flex items-center gap-2">
              <img className="w-6 h-6" src="../m1.svg" alt="" />
              <h1 className="text-white text-[16px] md:text-[18px]">
                Respuesta rápida
              </h1>
            </div>

            <div className="flex items-center gap-2">
              <img className="w-6 h-6" src="../m2.svg" alt="" />
              <h1 className="text-white text-[16px] md:text-[18px]">
                Respuesta rápida
              </h1>
            </div>
          </div>

          {/* whatsapp card */}
          <div className="flex flex-col sm:flex-row gap-0 items-center sm:items-stretch">
            <div className="w-[100px] sm:w-[125px] h-[100px] sm:h-[160px] bg-white rounded-2xl flex items-center justify-center">
              <img className="w-2/3 h-2/3" src="../wht.svg" alt="" />
            </div>
            <a href="https://wa.me/212633674921">


            <div className="flex-1 bg-white  p-4 rounded-2xl">
              <div className="space-y-2">
                <h1 className="text-black text-[14px] font-bold">
                  Mensaje whatsapp
                </h1>
                <p className="text-[#090909] text-[12px]">en MaxTv®</p>
                <h1 className="text-[18px] md:text-[22px] text-black font-bold">
                  Suscríbete ahora
                </h1>
                <div>

              <button href="https://wa.me/212633674921" className="flex items-center justify-center gap-2 bg-black w-full sm:w-[171px] h-[36px] text-white text-[12px] rounded-full hover:bg-gray-900 transition-colors">
                <span>Preguntar directamente</span>
                <span className="bg-[#5CF979] w-[8px] h-[8px] rounded-full"></span>
              </button>

                </div>
                

              </div>
            
            </div>
            </a>
          </div>
        </div>
      </div>
   

      <h1 className="text-[12px] md:text-[14px] text-[#FFFFFF]/60 mt-10">
        © 2025 MaxTv® Pro
      </h1>
    </div>


                {/* Footer */}
      <footer className="bg-neutral-100 pt-20 pb-10 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
            <div>
              <h3 className="text-3xl font-medium mb-8">
                Buscas entretenimiento sin límites, con canales premium y soporte inmediato?
              </h3>
              <p className="text-3xl font-medium mb-12">
                En MaxTV, estamos aquí para ayudarte a disfrutar más y pagar menos.
              </p>
              
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-cover bg-center" style={{backgroundImage: 'url(https://c.animaapp.com/mgs83hol3fRmg1/img/image---b9rhzpbklxbm2bljru0agcinwsg-jpg.png)'}}></div>
                <div>
                  <h4 className="text-base font-medium">George Stern</h4>
                  <p className="text-sm opacity-60">Client Success Manager</p>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-4xl font-normal mb-10">hoja informativa</h3>
              
              <div className="space-y-8 mb-10">
                <div>
                  <div className="border-b border-black border-opacity-20 pb-2">
                    <input 
                      type="text" 
                      placeholder="Su nombre *" 
                      className="w-full bg-transparent outline-none text-lg"
                    />
                  </div>
                </div>
                
                <div>
                  <div className="border-b border-black border-opacity-20 pb-2">
                    <input 
                      type="email" 
                      placeholder="Email *" 
                      className="w-full bg-transparent outline-none text-lg"
                    />
                  </div>
                </div>
                
                <button className="bg-[#090909] text-white rounded-full px-6 py-2 flex items-center gap-2">
                  <span>Suscribir</span>
                  <div className="flex">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                    <div className="w-2 h-2 bg-white rounded-full -ml-1"></div>
                  </div>
                </button>
              </div>
              
              <p className="text-base opacity-60 max-w-md">
                Suscríbete para recibir nuestras últimas novedades, actualizaciones y promociones especiales.
              </p>
            </div>
          </div>
          
        </div>

        <div className="flex items-center justify-center mt-12">
          <h1 className="text-[60px] sm:text-[120px] md:text-[200px] lg:text-[280px] xl:text-[350px] font-bold text-black leading-none">
            MAXTV
            <span className="text-[40px] sm:text-[80px] md:text-[150px] lg:text-[200px] xl:text-[240px]">®</span>
          </h1>
        </div>
      </footer>
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 w-full px-6 md:px-12 lg:px-20 h-auto md:h-[112px] bg-black py-6">
        <p className="text-[#FFFFFF]/50 text-[12px] md:text-[14px] text-center md:text-left">
          © 2025 MaxTv® Pro. All rights reserved.
        </p>

        <div className="flex gap-4">
          <p className="text-white text-[13px] md:text-[15px]">Privacy Policy</p>
          <p className="text-white text-[13px] md:text-[15px]">Terms of Use</p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-white text-[12px] md:text-[13px]">Created by</span>
          <img src="../webtrix.svg" alt="Webtrix Logo" className="h-4" />
          <span className="text-white text-[12px] md:text-[13px] font-medium">Webtrix</span>
        </div>
      </div>

        </div>
      </div>
  
    </div>







)
}