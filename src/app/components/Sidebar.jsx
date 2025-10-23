"use client";

import React from "react";
import Image from "next/image";
import { LogOut, Settings } from "lucide-react";

const tabs = [
  { id: "subscriptions", label: "Subscriptions", image: "/icons/Suscriptions.svg" },
  { id: "plans", label: "Plans", image: "/icons/plans.svg" },
  { id: "billing", label: "Billing", image: "/icons/billing.svg" },
  { id: "payments", label: "Payments", image: "/icons/payments.svg" },
  { id: "security", label: "Security", image: "/icons/security.svg" },
  { id: "help", label: "Help", image: "/icons/help.svg" },
  { id: "ticket", label: "New Ticket", image: "/icons/Ticket1.svg" },
];

export default function Sidebar({ activeTab, setActiveTab }) {
  return (
    <div className="flex flex-col justify-between h-screen w-64 bg-black text-gray-300 relative">
      {/* Logo */}
      <div className="flex items-center gap-2 px-6 py-6">
        <Image src="/icons/uslogo.svg" alt="Logo" width={107} height={29} />
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 px-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-3 px-4 py-3 w-full text-sm font-medium rounded-md transition-colors
              ${
                activeTab === tab.id
                  ? "bg-[#CCFC7E] text-black"
                  : "hover:bg-gray-800 text-gray-400"
              }`}
          >
            <Image
              src={tab.image}
              alt={tab.label}
              width={20}
              height={20}
              className="object-contain"
            />
            {tab.label}
          </button>
        ))}
      </nav>

      {/* PRO Card */}
      <div className="px-4 mt-4">
        <div className="bg-white rounded-2xl p-6 text-center relative">
          <p className="text-xl font-semibold text-black mb-2">Upgrade to PRO🔥</p>
          <p className="text-sm text-black mb-4">
            Get access to all additional <br /> features and courses
          </p>
          <button className="bg-[#ccfc7e] rounded-full px-6 py-2 font-medium text-black hover:bg-green-400 transition-colors">
            Upgrade
          </button>
        </div>
      </div>

      {/* Profile Section */}
      <div className="p-4 border-t border-gray-800">
        <div className="flex items-center gap-3">
          <Image
            src="/user.jpg"
            alt="User"
            width={40}
            height={40}
            className="rounded-full"
          />
          <div>
            <p className="text-white font-semibold">Ahmed . H</p>
            <p className="text-sm text-gray-500">Utilisateur</p>
          </div>
        </div>

        <div className="flex justify-between mt-4">
          <button className="flex items-center gap-2 text-gray-400 hover:text-white text-sm">
            <Settings size={16} /> Settings
          </button>
          <button className="flex items-center gap-2 text-gray-400 hover:text-white text-sm">
            <LogOut size={16} /> Log out
          </button>
        </div>
      </div>
    </div>
  );
}
