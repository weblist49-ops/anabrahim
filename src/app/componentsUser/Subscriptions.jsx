"use client";

import React from "react";
import { Search, Filter, Bell, Mail, CheckCircle } from "lucide-react";

const Dashboard = () => {
  return (
    <div className="min-h-screen w-full bg-gray-50">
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

      {/* Pro Plan Card */}
      <div className="p-[60px]">
      <div className="mt-6 bg-white rounded-[40px] shadow p-6 space-y-6">
        <h2 className="text-xl font-bold text-gray-900">Pro plan</h2>

        {/* Pricing & Features */}
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center border border-[#D1DBE8] rounded-lg p-4">
            <p className="text-2xl font-bold text-gray-900">£90</p>
            <p className="text-sm text-gray-500">Annual</p>
          </div>
          <div className="text-center border border-[#D1DBE8] rounded-lg p-4">
            <p className="text-2xl font-bold text-gray-900">Unlimited</p>
            <p className="text-sm text-gray-500">Files</p>
          </div>
        </div>
               

                {/* Retention */}
                <div className="mt-6 rounded-xl p-6 space-y-2">
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-gray-900">7-day retention</p>
                    <p className="text-sm text-gray-900">80%</p>
                  </div>
                  <div className="h-2 w-full bg-gray-200 rounded-lg overflow-hidden">
                    <div className="h-full bg-black w-[80%]" />
                  </div>
                  <p className="text-sm text-gray-500">
                    Retained 80% of users from 7 days ago.
                  </p>
                </div>
       
              


        {/* File usage */}
        <div className="flex items-center justify-between">
          <p className="font-medium text-gray-900">File usage</p>
          <p className="text-sm text-gray-500">70% consumed</p>
        </div>
       

        {/* Renewal Info */}
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-500">Renews</span>
            <span className="text-gray-900">June 12, 2023</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Current period</span>
            <span className="text-gray-900">
              June 12, 2022 - June 12, 2023
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Next charge</span>
            <span className="text-gray-900">June 12, 2023</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Status</span>
            <span className="text-gray-900 font-medium">Active</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between">
          <button className="text-sm font-medium text-gray-700 hover:underline">
            Cancel plan
          </button>
          <button className="text-sm font-medium bg-black  shadow shadow-black/50 shadow-lg text-white px-4 py-2 rounded-full ">
            Upgrade plan
          </button>
        </div>
      </div>

      {/* Membership Status */}
      <div className="mt-6 bg-white rounded-xl shadow p-6 space-y-4">
        <h2 className="text-xl font-bold text-gray-900">Membership status</h2>
        <div className="flex items-start gap-3">
          <CheckCircle className="w-6 h-6 text-green-500" />
          <div>
            <p className="font-medium text-gray-900">Active membership</p>
            <p className="text-sm text-gray-500">
              Your account is active and in good standing.
            </p>
          </div>
        </div>
        <button className="text-sm font-bold text-green-500 hover:underline">
          View Details
        </button>
      </div>

    </div>
    </div>
  );
};

export default Dashboard;
