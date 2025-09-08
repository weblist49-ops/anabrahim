import React from "react";
import Image from "next/image";
export default function Iptv() {
  return (
    <div className="w-full h-full p-[20px] md:p-[100px]">
      <div className="bg-white flex flex-col md:flex-row gap-4 md:gap-1 w-full h-full">
        {/* Text Section */}
        <div className="flex gap-[10px] flex-col md:flex-row md:w-1/2">
          <div className="space-y-[30px] md:space-y-[50px]">
            <img className="w-[79.09px] h-[22px]" src="iptv.svg" alt="" />
            <h1 className="text-[32px] md:text-[48px] font-bold text-black">
              IPTV España sin límites:
              <br />
              <span className="text-[#0A0A0A]/50">MaxTV te ofrece la televisión que siempre soñaste</span>
            </h1>
            <div>
              <h1 className="text-[16px] md:text-[20px] text-black">
                Con MaxTV, accede a más de 34.000 canales en vivo, 12.000 películas y 19.500 series desde cualquier dispositivo.
                Nuestra app oficial te ofrece acceso rápido, contenido exclusivo y compatibilidad con Smart TV, Android, iOS y más.
              </h1>
              <br />
              <h1 className="text-[20px] md:text-[24px] text-black">Tu entretenimiento, sin límites.</h1>
            </div>
            <button className="w-[100px] md:w-[122.27px] h-[30px] bg-black rounded-full font-bold text-white text-[12px] md:text-[14px]">
              Aplicar ahora
            </button>
          </div>
        </div>
        {/* Image Section */}
        <div className="space-y-1 flex flex-col gap-2 md:gap-4">
          {/* p1 */}
          <div className="flex flex-wrap gap-2 justify-center md:justify-start">
            {/* image 1 */}
            <div className="w-[208px] h-[317.97px]">
            <button className="absolute mt-[10px] ml-[10px] bg-black w-[18px] h-[18px] rounded-full text-white text-[10px] " >+</button>
            <h1 className="absolute text-white text-[22px] font-bold ml-[10px] mt-[250px] w-[144px] h-[53px]">Cine en casa</h1>

            <img src="p1.jpg" className="w-[200px] h-[285px] rounded-[25px]" />

             </div>



             {/* iamge 2 */}
             <div>
             <button className="absolute mt-[10px] ml-[10px] bg-black w-[18px] h-[18px] rounded-full text-white text-[10px] " >+</button>

            <img src="p1.jpg" className="w-[200px] h-[285px] rounded-[25px]" />
             </div> 
             {/* image 3 */}

             <div>
             <button className="absolute mt-[10px] ml-[10px] bg-black w-[18px] h-[18px] rounded-full text-white text-[10px] " >+</button>

            <img src="p1.jpg" className="w-[200px] h-[285px] rounded-[25px]" />
             </div>

          </div>
          {/* p2 */}
          <div className="flex flex-wrap gap-2 justify-center md:justify-start">
            <img src="p4.jpg" className="w-[200px] h-[285px] rounded-[25px]" />
            <img src="p5.jpg" className="w-[200px] h-[285px] rounded-[25px]" />
            <img src="p6.jpg" className="w-[200px] h-[285px] rounded-[25px]" />
          </div>
        </div>
      </div>

      <div className="flex mt-[10px] gap-[10px] flex-col md:flex-row">
        {/* t1 (Image section with the overlap) */}
        <div className="w-full h-[400px] md:h-[600px] bg-[#FAFAFA] rounded-lg p-1 relative">
          <div className="absolute top-[20px] left-0 right-0 flex gap-0">
            <img className="mr-[60px] mt-[140px] md:mt-[200px] absolute object-cover rounded-lg" src="t1.jpg" alt="Image 1" />
            <img className="mt-[30px] ml-[120px] md:ml-[340px] absolute object-cover rounded-lg" src="t2.jpg" alt="Image 2" />
          </div>
        </div>

        {/* t2 (Phone mockup with content) */}
        <div className="w-full h-[400px] md:h-[600px] bg-[#FAFAFA] rounded-lg relative p-4">
          <div className="absolute top-0 left-0 right-0">
            {/* Phone Mockup */}
            <img src="phone-mockup.png" alt="Phone Mockup" className="w-full h-[100%] object-cover rounded-lg" />

            {/* Content inside the phone mockup */}
            <div className="absolute top-0 left-0 right-0 bottom-0 flex items-center justify-center text-white">
              <div className="text-center">
                <h1 className="text-[16px] font-semibold">MaxTv</h1>
                <h2 className="text-[12px] mt-2">Minecraft Movie (2025)</h2>
                <p className="text-[12px] mt-2">Fantasy | 1h 41min</p>
                <button className="mt-4 text-[14px] bg-black text-white py-1 px-4 rounded-full">Ver ahora</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex mt-[50px] gap-[50px] md:gap-[100px] flex-col md:flex-row">
        <div className="flex gap-1">
          <button className="w-[18px] h-[18px] bg-black rounded-full text-white text-[15px]">+</button>
          <div className="space-y-4">
            <h1 className="text-black font-bold text-[16px]">Servicios profesionales</h1>
            <h1 className="text-[36px] md:text-[48px] font-bold text-black">©2025</h1>
          </div>
        </div>
<div className="space-y-4">
<h1 className="font-bold text-[72px] md:text-[144px] text-black">+34K Canales.</h1>
<h1 className="w-[978px] h-[23px] text-[32px] text-black">Más de +23.000 canales al alcance de tu mano, sin interrupciones.</h1>
</div>
      </div>
      {/* part fin////////////// */}
<div className="mt-[200px]">
<div className="flex gap-0.5" >
    {/* page 1 */}
      <div className="bg-black w-full h-[600px] p-[50px] rounded-[20px]">
        {/* logo max tv */}
        <div className="w-full ">
          <img className="absolute mt-[30px]" src="maxtvwhite.svg" alt="IP TV" />
        </div>
        {/* pp2/////// */}
        <div>

        </div>

   


        <div className="flex justify-center items-center ">
        <img className="absolute mt-[380px] ml-[260px]" src="chn.png" alt="" />
        <div className="absolute mt-[300px] ml-[450px] flex flex-col  items-center">
          <div className="flex gap-[80px] mr-[500px] ">
          <button className="mt-2 w-[92px] h-[92px] bg-[#FFFFFF] rounded-full flex  justify-center items-center ">
          <img className="w-[43px] h-[43px]" src="iconavi.svg" alt="Play" />

          </button>
          {/* text title */}
          <div className="  space-y-2" >
        <h1 className=" w-[276px] h-[36px]   text-white text-[30px]"> Mira cómo funciona</h1>
        <h1 className=" w-[113px] h-[20px] text-[16px]   text-white/50" >(2010-2025©)</h1>
        </div>
          <button className="mt-2 w-[92px] h-[92px] bg-[#FFFFFF] rounded-full flex  justify-center items-center">
         <img className="w-[16.25px] h-[18.46px]" src="play.svg" alt="Play" />
        </button>
        
          </div>


          <div className="mr-[1100px] mt-[10px]">
            <img className="absolute" src="maxtvbold.svg" alt="" />
          </div>

          <div className=" absolute  mr-[480px] mt-[300px] w-[709px] p-[10px] h-[85px] ">
            <div className="flex gap-[300px]">
              <div className="mt-[40px]">
                <h1 className="w-[96px] h-[15px] text-[12px] text-white"> Suscríbete ahora</h1>
              </div>
              <div className="space-y-4">
                <h1 className="w-[333px] h-[52px] text-[22px] text-white  ">Películas, series y contenido VOD actualizados cada semana.</h1>
                <h1 className="w-[176px] h-[17px] text-[14px] text-white/50   "> Lo hacemos toda la semana</h1>

              </div>

            </div>
          </div>
  

</div>




        </div>

      </div>





      <div className="bg-[#F5F5F5] w-full h-[600px] rounded-[20px]"></div>
       </div>


</div>
      
    </div>
  );
}
