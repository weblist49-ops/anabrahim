"use client";


import React, { useState } from "react";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Left Side - Background Image */}
   

                    {/* Right Side - Login Form */}
                
                    <div className="lg:w-1/2 w-full flex flex-col justify-center items-center p-8 bg-white">
                    <img className="w-[101px] h-[27.14px] mb-[200px] " src="/assets/logologin.svg
                        " alt="" />
                      <div className="max-w-md w-full space-y-6">
                        {/* Header */}
                        <div className="text-center">
                          <h1 className="text-4xl font-medium text-gray-900">Welcome Back</h1>
                          <p className="text-gray-600 mt-2">
                            Enter your email and password to access your account
                          </p>
                        </div>

          {/* Inputs */}
          <div className="space-y-4">
            <div className="flex flex-col">
              <label className="text-gray-900 mb-1">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="bg-[#F5F7FA] placeholder:text-[#6B6B6B] rounded-lg px-6 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex flex-col relative">
              <label className="text-gray-900 mb-1">Password</label>
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="bg-[#F5F7FA] placeholder:text-[#6B6B6B] rounded-lg px-6 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
              >
<img
className="mt-[25px]"
          src={showPassword ? " /assets/look.svg" : "/assets/look.svg"}
          alt={showPassword ? "Hide" : "Show"}
          width={20}
          height={20}
        />              </button>
            </div>
          </div>

          {/* Remember & Forgot */}
          <div className="flex justify-between items-center text-sm text-gray-600">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={() => setRememberMe(!rememberMe)}
                className="w-4 h-4"
              />
              <span>Remember me</span>
            </label>
            <button className="text-blue-500">Forgot Password</button>
          </div>

          {/* Buttons */}
          <div className="space-y-3">
            <button className="w-full bg-black text-white py-3 rounded-full font-semibold hover:bg-gray-900 transition">
              Sign In
            </button>

            <div className="flex gap-4">
              <button className="flex-1 flex items-center justify-center gap-2 border border-gray-300 py-2 rounded-full hover:bg-gray-100 transition">
                <img src="/assets/google.svg" alt="" />
                <span>Google</span>
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 border border-gray-300 py-2 rounded-full hover:bg-gray-100 transition">
              <img src="/assets/facebook.svg" alt="" />

                <span>Facebook</span>
              </button>
            </div>
          </div>

          {/* Sign Up */}
          <p className="text-center text-gray-600">
            Don’t have an account?{" "}
            <span className="font-medium text-gray-900 cursor-pointer">Sign Up</span>
          </p>
        </div>
      </div>

      <div
        className="lg:w-1/2 p-[20px]  w-full h-[500px] lg:h-auto relative bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://framerusercontent.com/images/a0NmHFSlV5uiVXaqS9HogyJKwQI.png')",
        }}
      >
<div
  className="relative flex flex-col h-[282px] w-full rounded-[40px] space-y-1 bg-black 
             p-[30px] px-[10px] mt-[100px] sm:mt-[500px] md:mt-[300px] lg:mt-[850px] overflow-hidden"
>

        
        {/* Logo */}
        <div className="w-full max-w-[500px] h-[149px] relative z-10 flex  mb-2">
          <svg 
            width="308" 
            height="59" 
            viewBox="0 0 308 59" 
            className="w-full h-full"
            preserveAspectRatio="xMidYMid meet"
          >
            <text 
              x="50%" 
              y="50%" 
              dominantBaseline="middle" 
              textAnchor="middle" 
              fill="white" 
              fontFamily="Arial, sans-serif" 
              fontSize="60" 
              fontWeight="bold"
            >
              MAXTV®
            </text>
          </svg>
        </div>

        {/* Description */}
        <div className="flex gap-[100px]">
        <div>
        <div className=" relative px-[70px] ">
          <p className="text-white text-[18.22px]  tracking-[-0.73px] leading-[21.87px]">
            Películas, series y contenido VOD actualizados cada semana.
          </p>
          <p className="text-white text-[11.6px] font-medium tracking-[-0.46px] leading-[15.08px] mt-1">
            Lo hacemos toda la semana
          </p> 
          {/* <p className="text-white text-[11.6px] font-medium tracking-[-0.46px] leading-[15.08px] mt-1">
            Lo hacemos toda la semana
          </p> */}
        </div>

     
       
        </div>

        {/* ©2025 */}
        <div className=" relative  mt-2">
          <p className="text-white text-[36px] font-semibold tracking-[-2.16px] leading-[36px]">
            ©2025
          </p>
          <p className="text-white text-[11.05px] font-medium tracking-[-0.44px] leading-[15.47px]">
            Servicios profesionales
          </p>
        </div>
        </div>


      </div>
    </div>

      </div>
  );
};

export default LoginPage;
