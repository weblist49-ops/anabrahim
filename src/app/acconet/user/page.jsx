"use client";
import React, { useState } from "react";
import Sidebar from "../../components/Sidebar";
import Subscriptions from "../../componentsUser/Subscriptions";
import Plans from "../../componentsUser/Plans";
import Payments from "../../componentsUser/Payments";
import Security from "../../componentsUser/Security";
import Help from "../../componentsUser/Help";
import Billing from "../../componentsUser/Billing"; // Make sure this exists
import Ticket from "../../componentsUser/Ticket"; // Make sure this exists

export default function UserPage() {
  const [activeTab, setActiveTab] = useState("subscriptions");

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content */}
      <main className="flex-1 p-6 bg-gray-50">
        {activeTab === "subscriptions" && <Subscriptions />}
        {activeTab === "plans" && <Plans />}
        {activeTab === "billing" && <Billing />}
        {activeTab === "payments" && <Payments />}
        {activeTab === "security" && <Security />}
        {activeTab === "help" && <Help />}
        {activeTab === "Ticket" && <Ticket />}
        
      </main>
    </div>
  );
}
