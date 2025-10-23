import React from "react";
import {
  FaSearch,
  FaFilter,
  FaCalendarAlt,
  FaLock,
  FaSms,
  FaPhone,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";
import { Search, Filter, Bell, Mail, CheckCircle } from "lucide-react";

export default function Dashboard() {
  return (
    <div className="w-full h-screen flex flex-col bg-gray-50">
      {/* ===== Top Header ===== */}
      <header className="flex flex-col md:flex-row justify-between items-center gap-4 bg-white px-6 py-1  ">
        {/* Search Bar */}
        <div className="flex items-center gap-2 rounded-full px-3 py-2 w-full md:w-[400px] bg-gray-50 border border-gray-200">
          <Search className="w-4 h-4 text-gray-500" />
          <input
            type="text"
            placeholder="Search products"
            className="flex-1 bg-transparent text-sm outline-none placeholder:text-gray-400"
          />
          <Filter className="w-4 h-4 text-gray-500" />
        </div>

        {/* Notification & Messages */}
        <div className="flex items-center gap-6">
          <Bell className="w-5 h-5 text-gray-700 cursor-pointer hover:text-black transition" />
          <Mail className="w-5 h-5 text-gray-700 cursor-pointer hover:text-black transition" />
        </div>
      </header>

      {/* ===== Main Section ===== */}
      <div className="flex flex-1 flex-col md:flex-row overflow-hidden">
        {/* ===== Sidebar ===== */}
        <aside className="w-full md:w-1/3 lg:w-1/4 bg-white border-r border-gray-200 p-6 space-y-6 overflow-auto">
          {/* Used Tickets */}
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-[#313b46] font-poppins">
                Used Tickets
              </h3>
              <button className="text-lg font-bold text-[#48c741] font-poppins">
                Clear
              </button>
            </div>
            <div>

            {/* Pick a Subject */}
            <input
  type="text"
  placeholder="Pick a Subject"
  className="w-full h-[48px] rounded-[10px] border border-[#D1DAE2] 
             text-gray-800 placeholder:text-[#9CA3AF] placeholder:font-semibold 
             placeholder:text-[15px] placeholder:tracking-wide px-3"
/>

            </div>

            {/* Recently Used: */}

            <div className="mt-6">
              <h4 className="text-sm font-bold text-[#313b46] font-poppins mb-3">
                Recently Used:
              </h4>

              <div className="space-y-[10px]">

              <div className="flex gap-[10px]">
                  <img src="/assets/icons/f.svg" alt="" />
                  <h1 className="text-[15px] text-[#D1DAE2]" >Initiate a Refund</h1>
                  
                  </div>

                  <div className="flex gap-[10px]">
                  <img src="assets/icons/f.svg" alt="" />
                  <h1 className="text-[15px] text-[#D1DAE2]" >I need help with adding a new contact...</h1>
                  
                  </div>

                  <div className="flex gap-[10px]">
                  <img src="assets/icons/f.svg" alt="" />
                  <h1 className="text-[15px] text-[#D1DAE2]" >Mobile Campaign</h1>
                  
                  </div>
                  <div className="flex gap-[10px]">
                  <img src="assets/icons/f.svg" alt="" />
                  <h1 className="text-[15px] text-[#D1DAE2]" >Gift vouchers for anniversaries</h1>
                  
                  </div>


            <div className="border border-[#D6DEE5]  w-full"></div>
            </div>
            </div>



            <div className="mt-6">
              <h4 className="text-sm font-bold text-[#313b46] font-poppins mb-3">
                Contact Details
              </h4>
            </div>
               

               <div className="flex gap-[20px]">
               <div className="bg-[#E3EEFE] w-[61px] h-[61px] rounded-[10px]">

               </div>
               
               <div className="space-y-[6px]">
                   <h1 className="font-bold text-black">Email ID</h1>
                   <h1 className="text-[15px] text-[#D1DAE2]">support@username.com</h1>

               </div>

               </div>
           

            <button className="mt-[380px] w-full bg-[#0a0a0a] rounded-[34px] h-[43px] text-white text-xs font-medium shadow-lg hover:bg-black transition">
              New Ticket
            </button>
          </div>
        </aside>

        {/* ===== Main Content ===== */}
        <main className="flex-1 p-4 md:p-[37px] bg-[#F4F6F8] overflow-auto">
          {/* Email Form */}
          <section className="bg-white rounded-[30px] p-6 md:p-8 w-full mx-auto shadow-sm">
            <h2 className="text-2xl font-medium text-black font-poppins mb-4">
              Send an Email
            </h2>
            <p className="text-sm font-light text-gray-500 font-poppins mb-8">
              When you hit send, the Contact will receive an email and a Ticket
              will be associated with them.
            </p>

            <div className="space-y-6">
              {/* From */}
              <div>
                <label className="text-xs font-medium text-black font-poppins mb-2 block">
                  From
                </label>
                <input
                  className="bg-gray-100 rounded-lg h-[52px] w-full px-3 outline-none focus:ring-2 focus:ring-black/10"
                  placeholder="your@email.com"
                />
              </div>

              {/* To */}
              <div>
                <label className="text-sm font-medium text-black font-poppins mb-2 block">
                  To*
                </label>
                <input
                  className="bg-gray-100 rounded-lg h-[52px] w-full px-3 outline-none focus:ring-2 focus:ring-black/10"
                  placeholder="recipient@email.com"
                />
              </div>

              {/* Subject */}
              <div>
                <label className="text-sm font-medium text-black font-poppins mb-2 block">
                  Subject*
                </label>
                <input
                  className="bg-gray-100 rounded-lg h-[52px] w-full px-3 outline-none focus:ring-2 focus:ring-black/10"
                  placeholder="Enter subject"
                />
              </div>

              {/* Description */}
              <div>
                <label className="text-sm font-medium text-black font-poppins mb-2 block">
                  Description*
                </label>
                <textarea
                  className="bg-gray-100 rounded-lg w-full h-[200px] p-3 resize-none outline-none focus:ring-2 focus:ring-black/10"
                  placeholder="Write your message..."
                />
              </div>
            </div>  

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mt-8 ">
              <button className="border border-[#0a0a0a] rounded-[34px] h-[43px] px-6 text-sm font-medium hover:bg-gray-100 transition">
                Cancel
              </button>
              <button className="bg-[#0a0a0a] shadow shadow-black/50 shadow-lg rounded-[34px] h-[43px] px-6 text-white text-sm font-medium shadow-lg hover:bg-black transition">
                Send
              </button>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

/* OPTIONAL ICON COMPONENTS BELOW (if needed later) */
function SettingsIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l0 0a2 2 0 0 1-2.83 2.83l0 0a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V22a2 2 0 0 1-4 0v0a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l0 0a2 2 0 0 1-2.83-2.83l0 0a1.65 1.65 0 0 0-.33-1.82 1.65 1.65 0 0 0-1.51-1H2a2 2 0 0 1 0-4h0a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l0 0A2 2 0 0 1 5.83 4.3l0 0a1.65 1.65 0 0 0 1.82.33 1.65 1.65 0 0 0 1-1.51V2a2 2 0 0 1 4 0v0a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l0 0a2 2 0 0 1 2.83 2.83l0 0a1.65 1.65 0 0 0 .33 1.82 1.65 1.65 0 0 0 1.51 1H22a2 2 0 0 1 0 4h0a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  );
}
