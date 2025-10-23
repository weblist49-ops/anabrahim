"use client";
import React from "react";
import { FaSearch, FaFilter, FaCalendarAlt, FaLock, FaSms, FaPhone, FaEye, FaEyeSlash } from "react-icons/fa";
import { Search, Filter, Bell, Mail, CheckCircle } from "lucide-react";

export default function AccountDashboard() {
  return (
    <div className="p-6 space-y-6 bg-gray-50  h-screen">
      {/* Header */}
      <div className="flex items-center  justify-between bg-white w-full  px-8 py-8 ">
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

      <div className="bg-white rounded-[30px] w-full max-w-[1072px] p-6 space-y-4">
      {/* Title */}
      <h1 className="text-2xl font-medium">Account Information</h1>
      <p className="text-gray-500 text-sm">Update your account information</p>

      {/* Form */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
        {/* First Name */}
        <div>
          <label className="block text-sm text-black/50 font-medium mb-1">
            First Name
          </label>
          <input
            type="text"
            className="w-full bg-[#F4F6F8] rounded-lg px-3 py-2 focus:outline-none"
          />
        </div>

        {/* Last Name */}
        <div>
          <label className="block text-sm text-black/50 font-medium mb-1">
            Last Name
          </label>
          <input
          
            type="text"
            className="w-full bg-[#F4F6F8] rounded-lg px-3 py-2 focus:outline-none"

          />
        </div>

        {/* Date of Birth */}
        <div>
          <label className="block text-sm text-black/50 font-medium mb-1">
            Date of Birth
          </label>
          <div className="relative">
            <input
              type="date"
              className="w-full bg-[#F4F6F8] rounded-lg px-3 py-2 focus:outline-none"
            />
            <FaCalendarAlt className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
          </div>
        </div>

        {/* Mobile */}
        <div>
          <label className="block text-sm text-black/50 font-medium mb-1">
            Mobile Phone
          </label>
          <input
            type="tel"
            className="w-full bg-[#F4F6F8] rounded-lg px-3 py-2 focus:outline-none"
          />
        </div>
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm  text-black/50 font-medium mb-1">
            Email
          </label>
          <input
            type="email"
            className="w-full bg-[#F4F6F8]  rounded-lg px-3 py-2 focus:outline-none"
          />
        </div>
        




        {/* Password Fields */}
        <div className="flex gap-4 w-full">
          <div className="w-full">
            <label className="block text-sm text-black/50 font-medium mb-1">
              New Password
            </label>
            <input
              type="password"
              className="w-full bg-[#F4F6F8] rounded-lg px-3 py-2 focus:outline-none"
            />
            <FaEye className="absolute right-3 top-[38px] text-gray-400 cursor-pointer" />
          </div>

          <div className="w-full">
            <label className="block text-sm text-black/50 font-medium mb-1">
              Confirm Password
            </label>
            <input
              type="password"
              className="w-full bg-[#F4F6F8] rounded-lg px-3 py-2 focus:outline-none"
            />
            <FaEyeSlash className="absolute right-3 top-[38px] text-gray-400 cursor-pointer" />
          </div>
        </div>

            {/* Update Button */}
      <div className="flex  ">
        <button className="bg-black shadow shadow-black/60 shadow-lg  text-white px-6 py-2 rounded-full mt-[20px] hover:bg-balck/20 transition">
          Update
        </button>
      </div>
      </div>

  
      </div>

  
  );
}
