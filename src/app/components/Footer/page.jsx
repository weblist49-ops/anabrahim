import React from "react";
const socials = ["Twitter", "Instagram", "Dribbble"];

export default function Footer() {
  return (
      
    <div className="w-screen h-screen bg-white p-[60px] ">
      <div className="w-full h-full p-[200px] px-[200px]">
        <div className="flex gap-[200px]">
          {/* text1 */}
          <div className="space-y-[60px]">
          <div>
          <h1 className="w-[555px] ml-[40px] text-[30px] text-[#0A0A0A]/50">
              Buscas entretenimiento sin límites, con canales premium y soporte
              inmediato?
            </h1>
            <h1 className="w-[555px] text-[30px] ml-[20px] text-[#0A0A0A]/50">
            En MaxTV, estamos aquí para ayudarte a disfrutar más y pagar menos.
            </h1>
          </div>
{/* avatar */}
          <div className="flex gap-[20px]">

              <div>
                  <img className="w-[42px] h-[42px] rounded-full" src="ava1.jpg" alt="" />
              </div>

             <div className="space-y-[1px]">
             <h1 className="w-full h-[20px] font-bold text-black text-[16px]">George Stern</h1>
             <h1 className="w-full h-[17px] font-bold text-black/50 text-[14px]">Client Success Manager</h1>
              </div>

          </div>


          </div>

          {/* text2 */}
          <div className="w-full h-full px-1"> 
          <div className="space-y-[20px]">
              {/* t1 */}
              <div>
              <h1 className="w-full text-[38px] text-black font-bold">
              hoja informativa
            </h1>
              </div>


              {/* t2 */}
              <div className="space-y-4">
                <input 
                placeholder=" Su nombre *"
                className="w-full h-[40px] p-[10px] text-[#999999]"
                type="text" />
                <div className="w-full border border-[#999999]"></div>
                  <input 
                  placeholder="Email *"
                className="w-full p-[10px] h-[40px] text-[#999999]"
                type="text" />
             <div className="w-full border border-[#999999]"></div>

             <button className="flex items-center justify-center mt-[30px] gap-[10px] bg-black w-[120px] h-[30px] rounded-full text-white text-[12px]">
  Suscribir
  <span className="bg-white w-[8px] h-[8px] rounded-full"></span>
</button>



<h1 className="w-[381px] mt-[2opx] h-[42px] text-[16px] text-[#0A0A0A]/50 ">Suscríbete para recibir nuestras últimas novedades, actualizaciones y promociones especiales.</h1>


              </div>
       
          </div>

           
          </div>


        </div>

      </div>
      {/* footer 2 */}

<div className="w-full h-full px-[200px] ">
    <div className="flex gap-[300px]">
        {/* g1 */}
    <div>
        <div>
            <h1 className="w-[124.3px] h-[21px] text-black text-[18px]">(312) 555-2468</h1>
            <div className="flex gap-1">
                <div className="bg-black w-[18px] h-[18px] rounded-full text-white mt-[20px] ">+</div>
                <h1 className="w-[312px] h-[41px] text-[34px] font-bold text-black">contact@maxtv.es</h1>
            </div>
        </div>
    </div>
    {/* g2 */}
    <div className="space-y-[20px]">
        <h1 className="w-[66.7px] h-[17px] text-[14px] text-[#0A0A0A]/50  "> Navigation</h1>
        <h1 className="w-[62.09px] h-[26.39px] text-[22px] text-black font-bold  "> Home</h1>
        <h1 className="w-[62.09px] h-[26.39px] text-[22px] text-black font-bold  "> Studio</h1>
        <h1 className="w-[62.09px] h-[26.39px] text-[22px] text-black font-bold  "> Project</h1>
        <h1 className="w-[62.09px] h-[26.39px] text-[22px] text-black font-bold  "> Blog</h1>


    </div>
    {/* g3 */}
    <div className="space-y-5">
      <p className="text-[14px] text-[#0A0A0A]/50">Social</p>

      {socials.map((item, index) => (
        <div key={index} className="flex items-center gap-4">
          <span className="text-[22px] text-black font-bold">{item}</span>
          <img src="arr.svg" alt="arrow" className="w-4 h-4" />
        </div>
      ))}
    </div>

    </div>
    {/* logo footer a  */}

    <div className="flex flex items-center justify-center    ">
        <h1 className="text-[351.92px] font-bold text-black">MAXTV<span className="text-[246.2px]">®</span></h1>
    </div>
     
  
</div>




<div className="flex items-center justify-center w-full h-[112px] bg-black">
    <div className="flex gap-[300px]">
        {/* t1 */}
        <div>
            <h1 className="w-[268.03px] h-[17px] text-[#FFFFFF]/50 text-[14px]">© 2025 MaxTv® Pro. All rights reserved.</h1>
        </div>

              {/* t2 */}
              <div className="flex gap-[20px]">
              <h1 className="w-full h-[19px] text-white text-[15px]">Privacy Policy</h1>
              <h1 className="w-full h-[19px] text-white text-[15px]">Privacy Policy</h1>

              </div>


                    {/* t3 */}
                    <div className="flex items-center gap-1">
  <span className="text-white/50 text-[13px]">Created by</span>
  <img src="webtrix.svg" alt="Webtrix Logo" className="h-4" />
  <span className="text-white text-[13px] font-medium">Webtrix</span>
</div>


    </div>

</div>


    </div>

    
  );
}