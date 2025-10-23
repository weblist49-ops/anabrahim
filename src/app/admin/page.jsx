"use client";
import React, { useState } from "react";
import Sidebar from "../componentAdmin/Sidebar";
import Dashboard from "../componentAdmin/Dashboard";
import  Servers from "../componentAdmin/Servers";
import Channels from "../componentAdmin/Channels";
import Customers from "../componentAdmin/Customers";
import Tickets from "../componentAdmin/tickets/Tickets";
 // Make sure this exists

export default function UserPage() {
  const [activeTab, setActiveTab] = useState("Dashboard");

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content */}
      <main className="flex-1 p-6 bg-gray-50">
      {activeTab === "dashboard" && <Dashboard />}
      {activeTab === "servers" && <Servers />}
      {activeTab === "channels" && <Channels />}
      {activeTab === "customers" && <Customers />}
      {activeTab === "tickets" && <Tickets />}
       
      {/* Tickets */}
        
      </main>
    </div>
  );
}
