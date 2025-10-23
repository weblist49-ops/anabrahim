import React from "react";

const socials = ["Twitter", "Instagram", "Dribbble"];

export default function Footer() {
  return (
    <div className="w-full bg-white">
      {/* Section 1 */}
      <div className="w-full px-6 py-12 md:px-12 lg:px-20">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-[200px]">
          {/* Text Block 1 */}
          <div className="space-y-8 lg:space-y-12 max-w-xl">
            <div className="space-y-4">
              <h1 className="text-[18px] md:text-[24px] lg:text-[30px] text-[#0A0A0A]/50">
                Buscas entretenimiento sin límites, con canales premium y soporte
                inmediato?
              </h1>
              <h1 className="text-[18px] md:text-[24px] lg:text-[30px] text-[#0A0A0A]/50">
                En MaxTV, estamos aquí para ayudarte a disfrutar más y pagar menos.
              </h1>
            </div>

            {/* Avatar */}
            <div className="flex gap-4 items-center">
              <img
                className="w-10 h-10 md:w-12 md:h-12 rounded-full"
                src="ava1.jpg"
                alt="Client Avatar"
              />
              <div>
                <h1 className="font-bold text-black text-[14px] md:text-[16px]">
                  George Stern
                </h1>
                <h1 className="text-black/50 text-[12px] md:text-[14px]">
                  Client Success Manager
                </h1>
              </div>
            </div>
          </div>

          {/* Text Block 2 */}
          <div className="w-full max-w-lg space-y-6">
            <h1 className="text-[28px] md:text-[34px] lg:text-[38px] text-black font-bold">
              Hoja informativa
            </h1>

            <div className="space-y-4">
              <input
                placeholder="Su nombre *"
                type="text"
                className="w-full h-[40px] p-2 border-b border-[#999999] text-[#999999] focus:outline-none"
              />
              <input
                placeholder="Email *"
                type="text"
                className="w-full h-[40px] p-2 border-b border-[#999999] text-[#999999] focus:outline-none"
              />

              <button className="flex items-center justify-center gap-2 bg-black px-6 py-2 rounded-full text-white text-[12px] md:text-[14px]">
                Suscribir
                <span className="bg-white w-2 h-2 rounded-full"></span>
              </button>

              <p className="text-[14px] text-[#0A0A0A]/50">
                Suscríbete para recibir nuestras últimas novedades,
                actualizaciones y promociones especiales.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Section 2 */}
      <div className="w-full px-6 py-12 md:px-12 lg:px-20">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-[200px]">
          {/* Contact Info */}
          <div>
            <h1 className="text-[16px] md:text-[18px] text-black">(312) 555-2468</h1>
            <div className="flex items-center gap-2 mt-4">
              <div className="bg-black w-5 h-5 rounded-full flex items-center justify-center text-white text-sm">
                +
              </div>
              <h1 className="text-[22px] md:text-[28px] lg:text-[34px] font-bold text-black">
                contact@maxtv.es
              </h1>
            </div>
          </div>

          {/* Navigation + Socials */}
          <div className="flex flex-col  gap-8 lg:gap-[200px] lg:ml-[250px] md:gap-[200px]">
          <div className="flex gap-[100px]">

            {/* Navigation */}
            <div className="space-y-3">
              <p className="text-[14px] text-[#0A0A0A]/50">Navigation</p>
              {["Home", "Studio", "Project", "Blog"].map((link, i) => (
                <h1
                  key={i}
                  className="text-[18px] md:text-[20px] lg:text-[22px] font-bold text-black"
                >
                  {link}
                </h1>
              ))}
            </div>

            {/* Social */}
            <div className="space-y-4">
              <p className="text-[14px] text-[#0A0A0A]/50">Social</p>
              {socials.map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <span className="text-[18px] md:text-[20px] lg:text-[22px] font-bold text-black">
                    {item}
                  </span>
                  <img src="arr.svg" alt="arrow" className="w-4 h-4" />
                </div>
              ))}
            </div>
          </div>
          </div>
        </div>

        {/* Logo */}
        <div className="flex items-center justify-center mt-12">
          <h1 className="text-[60px] sm:text-[120px] md:text-[200px] lg:text-[280px] xl:text-[350px] font-bold text-black leading-none">
            MAXTV
            <span className="text-[40px] sm:text-[80px] md:text-[150px] lg:text-[200px] xl:text-[240px]">®</span>
          </h1>
        </div>
      </div>

      {/* Section 3 */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 w-full px-6 md:px-12 lg:px-20 h-auto md:h-[112px] bg-black py-6">
        <p className="text-[#FFFFFF]/50 text-[12px] md:text-[14px] text-center md:text-left">
          © 2025 MaxTv® Pro. All rights reserved.
        </p>

        <div className="flex gap-4">
          <p className="text-white text-[13px] md:text-[15px]">Privacy Policy</p>
          <p className="text-white text-[13px] md:text-[15px]">Terms of Use</p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-white/50 text-[12px] md:text-[13px]">Created by</span>
          <img src="webtrix.svg" alt="Webtrix Logo" className="h-4" />
          <span className="text-white text-[12px] md:text-[13px] font-medium">Webtrix</span>
        </div>
      </div>
    </div>
  );
}
