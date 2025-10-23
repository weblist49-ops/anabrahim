"use client";

import React, { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import Headrm from "../headerm/index";

export default function Navbar() {
  // Languages list (dynamic)
  const [selectedLang, setSelectedLang] = useState("en");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const navbarRef = useRef(null);
  const logoRef = useRef(null);
  const linksRef = useRef([]);
  const buttonsRef = useRef([]);
  const languageRef = useRef(null);

  const languages = [
    { code: "en", name: "English", flag: "/America.svg" },
    { code: "de", name: "German", flag: "/German.svg" },
  ];

  // Navbar links (dynamic)
  const navLinks = [
    { name: "Inicio", href: "/" },
    { name: "Precios", href: "/pricing" },
    { name: "Blog", href: "/blog" },
    { name: "Instalacion", href: "/instalacion" },
    { name: "Contact", href: "/contact" },
  ];

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // GSAP Animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Navbar entrance animation
      gsap.fromTo(navbarRef.current,
        {
          y: -100,
          opacity: 0
        },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out"
        }
      );

      // Logo animation
      gsap.fromTo(logoRef.current,
        {
          scale: 0.5,
          opacity: 0,
          rotation: -180
        },
        {
          scale: 1,
          opacity: 1,
          rotation: 0,
          duration: 0.8,
          delay: 0.2,
          ease: "back.out(1.7)"
        }
      );

      // Links animation
      linksRef.current.forEach((link, index) => {
        if (link) {
          gsap.fromTo(link,
            {
              y: -30,
              opacity: 0
            },
            {
              y: 0,
              opacity: 1,
              duration: 0.6,
              delay: 0.4 + (index * 0.1),
              ease: "power2.out"
            }
          );

          // Hover effects
          link.addEventListener("mouseenter", () => {
            gsap.to(link, {
              y: -2,
              color: "#CB460E",
              duration: 0.3,
              ease: "power2.out"
            });
          });

          link.addEventListener("mouseleave", () => {
            gsap.to(link, {
              y: 0,
              color: "#000000",
              duration: 0.3,
              ease: "power2.out"
            });
          });
        }
      });

      // Language selector animation
      if (languageRef.current) {
        gsap.fromTo(languageRef.current,
          {
            x: 30,
            opacity: 0
          },
          {
            x: 0,
            opacity: 1,
            duration: 0.6,
            delay: 0.8,
            ease: "power2.out"
          }
        );
      }

      // Buttons animation
      buttonsRef.current.forEach((button, index) => {
        if (button) {
          gsap.fromTo(button,
            {
              scale: 0,
              opacity: 0,
              rotation: 90
            },
            {
              scale: 1,
              opacity: 1,
              rotation: 0,
              duration: 0.5,
              delay: 1 + (index * 0.1),
              ease: "back.out(1.7)"
            }
          );

          // Button hover effects
          button.addEventListener("mouseenter", () => {
            gsap.to(button, {
              scale: 1.05,
              y: -2,
              boxShadow: "0 10px 25px rgba(0, 0, 0, 0.2)",
              duration: 0.3,
              ease: "power2.out"
            });
          });

          button.addEventListener("mouseleave", () => {
            gsap.to(button, {
              scale: 1,
              y: 0,
              boxShadow: "0 2px 10px rgba(0, 0, 0, 0.1)",
              duration: 0.3,
              ease: "power2.out"
            });
          });
        }
      });

      // Scroll animation
      gsap.to(navbarRef.current, {
        backdropFilter: isScrolled ? "blur(20px)" : "blur(10px)",
        backgroundColor: isScrolled ? "rgba(255, 255, 255, 0.95)" : "rgba(255, 255, 255, 0.85)",
        duration: 0.3,
        ease: "power2.out"
      });

    }, navbarRef);

    return () => ctx.revert();
  }, [isScrolled]);

  // Mobile menu animation
  useEffect(() => {
    if (isMobileMenuOpen) {
      gsap.to(".mobile-menu", {
        x: 0,
        duration: 0.5,
        ease: "power3.out"
      });
    } else {
      gsap.to(".mobile-menu", {
        x: "100%",
        duration: 0.5,
        ease: "power3.in"
      });
    }
  }, [isMobileMenuOpen]);

  const handleLanguageChange = (langCode) => {
    // Animation for language change
    const currentLang = languageRef.current?.querySelector(`[data-lang="${selectedLang}"]`);
    const newLang = languageRef.current?.querySelector(`[data-lang="${langCode}"]`);

    if (currentLang && newLang) {
      gsap.to(currentLang, {
        scale: 0.8,
        opacity: 0.5,
        duration: 0.2,
        ease: "power2.out"
      });

      gsap.to(newLang, {
        scale: 1.1,
        backgroundColor: "rgba(203, 70, 14, 0.1)",
        duration: 0.3,
        ease: "back.out(1.7)",
        onComplete: () => {
          setSelectedLang(langCode);
          gsap.to(newLang, {
            scale: 1,
            backgroundColor: "rgba(0, 0, 0, 0.05)",
            duration: 0.2
          });
        }
      });
    } else {
      setSelectedLang(langCode);
    }
  };

  return (
    <div className="bg-white">
      <nav 
        ref={navbarRef}
        className={`w-screen backdrop-blur bg-white/85 fixed top-0 left-0 z-50 transition-all duration-300 ${
          isScrolled ? "shadow-lg" : "shadow-sm"
        }`}
      >
        {/* Mobile Menu */}
        <div className="block lg:hidden">
          <Headrm 
            className="absolute top-1 z-50"
            isOpen={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-0 relative">
          <div className="flex justify-between items-center h-20">

            {/* ---------- Logo ---------- */}
            <div className="flex-shrink-0">
              <a href="/" className="block">
                <img
                  ref={logoRef}
                  src="/maxtv.svg"
                  alt="Max TV Logo"
                  className="w-[101px] h-[27px] hover:scale-105 transition-transform duration-300 cursor-pointer"
                />
              </a>
            </div>

            {/* ---------- Center Links ---------- */}
            <div className="hidden md:flex space-x-8 text-black absolute left-1/2 transform -translate-x-1/2">
              {navLinks.map((link, index) => (
                <a
                  key={link.name}
                  ref={el => linksRef.current[index] = el}
                  href={link.href}
                  className="hover:text-black transition-colors duration-300 font-medium relative group"
                >
                  {link.name}
                  {/* Underline animation */}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#CB460E] transition-all duration-300 group-hover:w-full"></span>
                </a>
              ))}
            </div>

            {/* ---------- Right Side (Language + Button) ---------- */}
            <div className="flex items-center space-x-4">
              {/* Languages */}
              <div ref={languageRef} className="hidden md:flex gap-2 mr-2">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    data-lang={lang.code}
                    onClick={() => handleLanguageChange(lang.code)}
                    className={`flex items-center justify-center gap-2 rounded-lg p-2 transition-all duration-300 ${
                      selectedLang === lang.code
                        ? "bg-gray-100 border border-gray-300 scale-105"
                        : "hover:bg-gray-100 hover:scale-105"
                    }`}
                  >
                    <img
                      src={lang.flag}
                      alt={lang.name}
                      className="w-6 h-6 rounded-full"
                    />
                    {/* Tooltip */}
                    <div className="absolute top-full mt-2 hidden group-hover:block bg-black text-white text-xs rounded py-1 px-2">
                      {lang.name}
                    </div>
                  </button>
                ))}
              </div>

              {/* CTA Button */}
              <div className="hidden lg:block">
                <a href="/dashboard/user/login/">
                  <button 
                    ref={el => buttonsRef.current[0] = el}
                    className="flex items-center gap-3 bg-black text-white px-6 py-3 rounded-full hover:bg-gray-900 transition-all duration-300 relative overflow-hidden group"
                  >
                    {/* Shimmer effect */}
                    <div className="absolute inset-0 shimmer-overlay bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12" />
                    
                    <span className="w-2 h-2 bg-green-500 rounded-full pulse-dot"></span>
                    <span className="font-medium">Empezar ahora</span>
                    <span className="w-6 h-6 flex items-center justify-center rounded-full bg-white text-black transition-transform duration-300 group-hover:scale-110 group-hover:rotate-90">
                      <img src="/assets/but.svg" alt="icon" className="w-3 h-3" />
                    </span>
                  </button>
                </a>
              </div>

              {/* Mobile CTA Button */}
              {/* <div className="lg:hidden">
                <a href="/dashboard/user/login/">
                  <button 
                    ref={el => buttonsRef.current[1] = el}
                    className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-full hover:bg-gray-900 transition-all duration-300"
                  >
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                    <span className="text-sm">Empezar</span>
                  </button>
                </a>
              </div> */}
            </div>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div 
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}

        {/* Mobile Menu Content */}
        <div className="mobile-menu fixed top-0 right-0 w-80 h-full bg-white shadow-2xl z-50 transform translate-x-full lg:hidden">
          <div className="p-6 pt-20">
            {/* Close Button */}
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute top-6 right-6 w-8 h-8 flex items-center justify-center bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
            >
              <span className="text-2xl">×</span>
            </button>

            {/* Mobile Navigation Links */}
            <div className="space-y-6">
              {navLinks.map((link, index) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block text-lg font-medium text-gray-900 hover:text-[#CB460E] transition-colors duration-300 py-2 border-b border-gray-100"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Mobile Language Selector */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <h3 className="text-sm font-medium text-gray-500 mb-4">Language</h3>
              <div className="flex gap-3">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      handleLanguageChange(lang.code);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`flex items-center gap-2 rounded-lg p-3 transition-all duration-300 ${
                      selectedLang === lang.code
                        ? "bg-[#CB460E] text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    <img
                      src={lang.flag}
                      alt={lang.name}
                      className="w-6 h-6 rounded-full"
                    />
                    <span className="text-sm font-medium">{lang.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Mobile CTA Button */}
            <div className="mt-8">
              <a href="/dashboard/user/login/">
                <button 
                  className="w-full flex items-center justify-center gap-3 bg-black text-white px-6 py-4 rounded-xl hover:bg-gray-900 transition-all duration-300"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <span className="font-medium">Empezar ahora</span>
                  <span className="w-6 h-6 flex items-center justify-center rounded-full bg-white text-black">
                    <img src="/assets/but.svg" alt="icon" className="w-3 h-3" />
                  </span>
                </button>
              </a>
            </div>
          </div>
        </div>
      </nav>

      <style jsx>{`
        .shimmer-overlay {
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        
        .group:hover .shimmer-overlay {
          opacity: 1;
          animation: shimmer 2s infinite;
        }
        
        @keyframes shimmer {
          0% { transform: translateX(-100%) skewX(-12deg); }
          100% { transform: translateX(200%) skewX(-12deg); }
        }
        
        .pulse-dot {
          animation: pulse 2s infinite;
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        
        .mobile-menu {
          transform: translateX(100%);
        }
      `}</style>
    </div>
  );
}