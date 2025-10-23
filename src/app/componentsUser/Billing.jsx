"use client";
import React from "react";
import { FaSearch, FaFilter, FaCalendarAlt, FaLock, FaSms, FaPhone, FaEye, FaEyeSlash } from "react-icons/fa";

export default function AccountDashboard() {
  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between">
        {/* Search Bar */}
        <div className="flex items-center bg-white rounded-lg px-3 py-2 shadow w-full max-w-md gap-2">
          <FaSearch className="text-gray-500" />
          <input
            type="text"
            placeholder="Search products"
            className="flex-1 text-sm text-gray-500 focus:outline-none"
          />
          <FaFilter className="text-gray-500" />
        </div>

        {/* Notifications */}
        <div className="ml-4">
          {/* Replace with your SVG */}
          <div className="w-10 h-10 bg-white rounded-full shadow flex items-center justify-center">
            🔔
          </div>
        </div>
      </div>

      {/* Account Info */}
      <div className="bg-white rounded-xl shadow p-6 space-y-4">
        <h1 className="text-2xl font-medium">Account Information</h1>
        <p className="text-gray-500 text-sm">Update your account information</p>

        {/* Personal Info Form */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
          <div>
            <label className="block text-sm font-medium mb-1">First Name</label>
            <input type="text" className="w-full border rounded-lg px-3 py-2 focus:outline-none" />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Last Name</label>
            <input type="text" className="w-full border rounded-lg px-3 py-2 focus:outline-none" />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Date of Birth</label>
            <div className="relative">
              <input type="date" className="w-full border rounded-lg px-3 py-2 focus:outline-none" />
              <FaCalendarAlt className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input type="email" className="w-full border rounded-lg px-3 py-2 focus:outline-none" />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Mobile Phone</label>
            <input type="tel" className="w-full border rounded-lg px-3 py-2 focus:outline-none" />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">New Password</label>
            <div className="relative">
              <input type="password" className="w-full border rounded-lg px-3 py-2 focus:outline-none" />
              <FaEye className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Confirm Password</label>
            <div className="relative">
              <input type="password" className="w-full border rounded-lg px-3 py-2 focus:outline-none" />
              <FaEyeSlash className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer" />
            </div>
          </div>
        </div>

        {/* Update Button */}
        <div className="flex justify-center mt-6">
          <button className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition">
            Update
          </button>
        </div>
      </div>
    </div>
  );
}
