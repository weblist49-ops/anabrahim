import React from "react"
import { Search, Filter, Bell, Mail, CheckCircle } from "lucide-react";


export default function Plans() {
    return (
        <div className=" w-full h-screen "> 
        

        <div className="flex items-center  justify-between bg-white   px-8 py-8 ">
        {/* Search Bar */}
        <div className="flex items-center gap-2 rounded-full  px-3 py-2 w-[400px] h-[40px] bg-gray-50">
          <Search className="w-4 h-4 text-gray-500" />
          <input
            type="text"
            placeholder="Search products"
            className="flex-1 bg-transparent text-sm outline-none placeholder:text-gray-400"
          />
          <Filter className="w-4 h-4 text-gray-500" />
        </div>

        {/* Notification & Messages */}
        <div className="flex items-center gap-4">
          <Bell className="w-5 h-5 text-gray-700" />
          <Mail className="w-5 h-5 text-gray-700" />
        </div>
        </div>
      

 
       {/* Plan Cards Section */}
                    <div className=" flex flex-col sm:flex-row justify-center mt-[20px] gap-[20px] sm:gap-[40px]">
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
             </div>
             </div>
             </div>

             {/* catvisa */}
             <div className="space-y-[20px] mt-[30px]">
  {/* Title */}
  <div>
    <h1 className="text-black text-[20px] font-bold">Payment Method</h1>
  </div>

  {/* Card Container */}
  <div className="bg-white shadow w-full h-[72px] p-[10px] rounded-[20px]">
    {/* Edit Icon */}
    <div className="flex items-center justify-end ">
      {/* <img src="/assets/edit11.svg" alt="Edit" /> */}
    </div>

    {/* Payment Info */}
    <div className="flex items-center gap-[10px]">
      <img src="/assets/cartvisa.svg" alt="Card" />
      <div className="space-y-1">
        <h1 className="text-black text-[16px] font-medium">.... 4323</h1>
        <h1 className="text-[#4F7396] text-[14px]">MasterCard</h1>
      </div>
    </div>

    {/* Buttons */}
    <div className="flex justify-end mt-[20px]">
      <div className="flex gap-[10px]">
        <button className="bg-[#E2E4DD] text-black w-[159px] h-[36px] rounded-full">
          Cancel plan
        </button>
        <button className="bg-black text-white w-[159px] h-[36px] rounded-full">
          Upgrade plan
        </button>
      </div>
    </div>
  </div>
</div>

</div>
    
    )
    }