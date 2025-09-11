import React from "react";
export default function From() {
  return (
      <div className="w-screen h-screen bg-black p-[160px] px-[160px]">
          <div className="flex gap-[200px]" >
              {/* from */}
              <div className="bg-white w-[523.03px] h-[608.17px] p-[20px] p-[20px] rounded-[20px]">
               <div className="space-y-[30px]">
                   {/* text */}
                   <div className="space-y-[12px]">
                   <h1 className="w-[79.09px] h-[22px] text-[20px] text-black font-bold">MaxTv® </h1>
                   <h1 className="w-[443px] h-[42px] text-[38px] text-black font-bold">Tienes algo en mente? </h1>
                  </div>

                  {/* input */}
                  <div className="w-full h-full   ">
                   <div className="space-y-4">

                   <div className="space-y-4">
                           <h1 className="text-[12px] w-[72px] h-[15px] text-black"> Su nombre*</h1>
                             <input 
                             className="bg-[#F5F5F5] rounded-lg w-full h-[58px] " 
                             type="text" />
                       </div>

                       <div className="space-y-4">
                           <h1 className="text-[12px] w-[72px] h-[15px] text-black"> E-mail*</h1>
                             <input 
                             className="bg-[#F5F5F5] rounded-lg w-full h-[58px] " 
                             type="text" />
                       </div>

                       <div className="space-y-4">
                           <h1 className="text-[12px] w-[72px] h-[15px] text-black">  Mensaje</h1>
                             <input 
                             className="bg-[#F5F5F5] rounded-lg w-full h-[58px] " 
                             type="text" />
                       </div>

                       <div className="space-y-8 mt-[30px]">
                       <button className="w-full h-[58px] bg-black text-white rounded-full text-[18px]"> Enviar un mensaje</button>
                      
                      <h1 className="w-[443.03px] h-[15.59px] text-[#0A0A0A]/50 text-[12px]">
                          By submitting, you agree to our 
                          <span className="text-black">Terms</span>
                          and
                          <span className="text-black">Privacy Policy</span>

                          </h1>
                          </div>

                   </div>
                  </div>


               </div>

              </div>
              {/* text */}
              <div className=" h-full p-1 px-1">
                  <div className="space-y-[133px]">

                  <div>
                      <h1 className="text-white w-[658px] h-[175px] text-[144px] font-bold">Hablemos</h1>
                      <h1 className=" w-[523px] h-[72px]  text-white text-[30px]">Cuéntanos lo que necesitas — ya sea soporte, suscripción o cualquier duda.</h1>
                  </div>

                  <div className="flex gap-[100px]">
                      {/* t1 */}
                      <div className="flex gap-2">
                          <img className="w-[25px] h-[25pz]" src="m1.svg" alt="" />
                        <h1 className="text-white text-[18px] w-[166px] h-[21px]"> Respuesta rápida</h1>
                         </div>
                         {/* h2 */}

                         <div className="flex gap-2">
                          <img className="w-[25px] h-[25pz]" src="m2.svg" alt="" />
                        <h1 className="text-white text-[18px] w-[166px] h-[21px]"> Respuesta rápida</h1>
                         </div>


                  </div>
                       {/* whtsp maxtv */}

                       <div className="w-[410px] h-[160.48]">
                      <div className="flex gap-0">
                      <div className="w-[125px] h-[160.48px]  bg-white px-2  rounded-[20px]">
                          <img className="w-full h-full" src="wht.svg " alt="" />
                      </div>
                      <div className="w-full h-[160.48px] bg-white p-[20px] px-[20px] mb-[20px] rounded-[40px]">
                          <div className="w-full h-full ">
                              <div className="space-y-2">
                              <h1 className="w-[131px] h-[14px] text-black text-[14px] font-bold"> Mensaje whatsapp</h1>
                                <h1 className="text-[#090909] text-[12px] w-full h-[15px]">en MaxTv® </h1>
                                <h1 className="w-full h-[25.3px] text-[22px] text-black font-bold ml-2 "> Suscríbete ahora</h1>
                                <button className="flex items-center justify-center gap-2 bg-black ml-2 w-[171px] h-[30px] text-white text-[12px] rounded-full hover:bg-gray-900 transition-colors">
  <span>Preguntar directamente</span>
  <span className="bg-[#5CF979] w-[8px] h-[8px] rounded-full"></span>
</button>

                              </div>
              
                          </div>
                      </div>

                      </div>
                  </div>

                  </div>

              
                  </div>
            
            
          </div>
          <h1 className="text-[14px] text-[#FFFFFF]/60 w-[146.01px] h-[17px] font-bold ">© 2025 MaxTv® Pro</h1>
      </div>
  
  );
   }