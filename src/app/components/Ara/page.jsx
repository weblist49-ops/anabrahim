"use client";
import React from "react";
import en from "../locales/en.json";
import es from "../locales/es.json";
import ar from "../locales/ar.json";

const testimonials = [
  {
    name: "Finnian Graves",
    role: "Digital Marketing Strategist",
    image: "https://c.animaapp.com/mg72tb7zupSpNM/img/avatar-wrapper-3.svg",
    text: "Saasleek has revolutionized the way I handle campaigns. The AI-driven insights are spot on, and the automation has saved me hours every week. I can't imagine going back to the old way of doing things!"
  },
  {
    name: "Orion Vance",
    role: "E-commerce Business Owner",
    image: "https://c.animaapp.com/mg72tb7zupSpNM/img/avatar-wrapper-3.svg",
    text: "Before Saasleek, managing multiple platforms felt chaotic. Now, everything is in one place, and I can see how my business is performing at a glance. It's been a game changer for my company."
  },
  {
    name: "Silas Leighton",
    role: "Financial Consultant",
    image: "https://c.animaapp.com/mg72tb7zupSpNM/img/avatar-wrapper-3.svg",
    text: "The predictive analytics feature is amazing! I've been able to make smarter, data-driven decisions for my clients, and they've noticed the difference. Saasleek has definitely helped me stand out."
  },
  {
    name: "Callum Yates",
    role: "Social Media Manager",
    image: "https://c.animaapp.com/mg72tb7zupSpNM/img/avatar-wrapper-3.svg",
    text: "Saasleek helped me take control of my social media data in ways I never thought possible. The real-time updates and intuitive dashboard allow me to make quick, informed decisions."
  },
  {
    name: "Jasper Lowell",
    role: "Tech Startup Founder",
    image: "https://c.animaapp.com/mg72tb7zupSpNM/img/avatar-wrapper-3.svg",
    text: "We used to struggle with data management, but with Saasleek, it's a breeze. From integrating platforms to AI analysis, it's like having an extra team member who never sleeps!"
  }
];

export default function Testimonials({ lang }) {
  const translations = { en, es, ar };
  const t = translations[lang] || en; // ✅ fallback للإنجليزية

  return (
    <div className="w-full min-h-screen bg-black px-6 md:px-20 py-16 flex flex-col md:flex-row gap-16">
      {/* Left Section */}
      <div className="flex-1 space-y-6 text-center md:text-left">
        <span className="inline-block bg-[#CCFC7E]/20 text-[#CCFC7E] text-xs font-bold px-3 py-1 rounded-full">
          {t?.testimonials || "Testimonials"}
        </span>
        <h1 className="text-white text-4xl md:text-5xl font-bold leading-tight">
          {t?.title || "What our clients say"}
        </h1>
        <p className="text-white/70 text-lg max-w-md mx-auto md:mx-0">
          {t?.description || "Hear from people who love our service."}
        </p>
      </div>

      {/* Right Section */}
      <div className="flex-1 flex flex-col justify-between">
        <div className="space-y-6 max-h-[700px] overflow-y-auto pr-2">
          {testimonials.map((tItem, index) => (
            <div key={index} className="bg-white/10 rounded-2xl space-y-4 p-0">
              <div className="flex items-start gap-4">
                <img
                  src={tItem.image}
                  alt={tItem.name}
                  className="w-12 h-12 sm:w-14 sm:h-14 "
                />
                <div>
                  <h3 className="text-white font-semibold text-lg p-4">
                    {tItem.name}
                  </h3>
                  <p className="text-white/50 text-xs uppercase tracking-wide px-4">
                    {tItem.role}
                  </p>
                </div>
              </div>
              <p className="text-white/90 text-sm sm:text-base leading-relaxed p-4">
                {tItem.text}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 bg-[#CCFC7E] px-4 py-3 rounded-2xl flex items-center justify-between">
          <div className="flex -space-x-3">
            {testimonials.slice(0, 5).map((tItem, i) => (
              <img
                key={i}
                src={tItem.image}
                alt={tItem.name}
                className="w-10 h-10 rounded-full border-2 border-white"
              />
            ))}
          </div>
          <button className="bg-[#CCFC7E] px-6 py-2 rounded-full font-medium text-black text-sm hover:bg-[#b8e86d] transition">
            {t?.readAll || "Read all"}
          </button>
        </div>
      </div>
    </div>
  );
}
