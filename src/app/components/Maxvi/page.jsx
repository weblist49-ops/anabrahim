import React from "react";
import Image from "next/image";

export default function Maxvi() {
  return (
    <div className="p-4 md:p-[50px] px-4 md:px-[100px] w-full h-full">
      <div
        className="relative w-full h-auto md:h-[943.25px] rounded-[20px] overflow-hidden"
        style={{ backgroundImage: "url('/ver.jpg')" }}
      >
        <div className="flex items-center justify-center h-full">
          <div className="flex flex-col md:flex-row gap-4">
            <button className="mt-2 w-[92px] h-[92px] bg-[#FFFFFF] rounded-full flex justify-center items-center">
              <img className="w-[16.25px] h-[18.46px]" src="play.svg" alt="Play" />
            </button>

            <div className="space-y-4 text-center md:text-left">
              <h1 className="text-[30px] text-white font-bold">Ver ahora</h1>
              <h1 className="text-[16px] text-white">(2025-26©)</h1>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
