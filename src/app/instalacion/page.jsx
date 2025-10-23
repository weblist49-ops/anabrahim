"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../components/Navber/page";
import "./globals.css";
import Faq from "../components/Faq/page";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Page() {
  const [selectedPlatform, setSelectedPlatform] = useState("Fire TV");
  const heroRef = useRef(null);
  const platformRef = useRef(null);
  const stepsRef = useRef(null);
  const footerRef = useRef(null);
  const brandRef = useRef(null);

  const steps = [
    { number: "01", text: "Abre la tienda de aplicaciones (LG Store / Samsung Store)" },
    { number: "02", text: "Busca “IBO Player” y descárgala." },
    { number: "03", text: "Abre la app y copia tu dirección MAC que aparece en la pantalla." },
    { number: "04", text: "Dirígete a la web oficial para registrar tu dispositivo: https://iboplayer.com" },
  ];

  const platforms = [
    { icon: "https://c.animaapp.com/mgsg96hz2E9KPO/img/icon-wrap.svg", label: "TV" },
    { icon: "https://c.animaapp.com/mgsg96hz2E9KPO/img/icon-wrap-1.svg", label: "Computer" },
    { icon: "https://c.animaapp.com/mgsg96hz2E9KPO/img/icons8-android-os-48-1.png", label: "Android", customBg: true },
    { icon: "https://c.animaapp.com/mgsg96hz2E9KPO/img/icon-wrap-4.svg", label: "IOS" },
    { icon: "https://c.animaapp.com/mgsg96hz2E9KPO/img/icon-wrap-3.svg", label: "Mag Box" },
    { icon: "https://c.animaapp.com/mgsg96hz2E9KPO/img/icon-wrap-2.svg", label: "Fire TV" },
  ];

  // GSAP Scroll Animations
  useEffect(() => {
    // Hero section animation
    gsap.fromTo(heroRef.current, 
      { 
        opacity: 0,
        y: 50 
      },
      { 
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      }
    );

    // Platform selector animation
    gsap.fromTo(".platform-item", 
      { 
        opacity: 0,
        scale: 0.8,
        y: 30 
      },
      { 
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: platformRef.current,
          start: "top 85%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      }
    );

    // Steps animation
    gsap.fromTo(".step-item", 
      { 
        opacity: 0,
        x: -50 
      },
      { 
        opacity: 1,
        x: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: stepsRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      }
    );

    // Footer animation
    gsap.fromTo(footerRef.current, 
      { 
        opacity: 0,
        y: 100 
      },
      { 
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 90%",
          end: "bottom 10%",
          toggleActions: "play none none reverse"
        }
      }
    );

    // Brand logo animation on scroll
    gsap.fromTo(brandRef.current, 
      { 
        scale: 0.5,
        rotation: -10,
        opacity: 0 
      },
      { 
        scale: 1,
        rotation: 0,
        opacity: 1,
        duration: 1.5,
        ease: "elastic.out(1, 0.8)",
        scrollTrigger: {
          trigger: brandRef.current,
          start: "top 85%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      }
    );

    // Floating animation for platform icons
    gsap.to(".platform-icon", {
      y: -10,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      stagger: 0.2
    });

    // Parallax effect for background
    gsap.to(".hero-background", {
      yPercent: -20,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero-section",
        start: "top bottom",
        end: "bottom top",
        scrub: true
      }
    });

    // Cleanup function
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  // Animation variants (existing Framer Motion)
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  const platformContentVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.4,
        ease: "easeOut"
      }
    },
    exit: {
      opacity: 0,
      scale: 0.95,
      transition: {
        duration: 0.3,
        ease: "easeIn"
      }
    }
  };

  const platformIconVariants = {
    initial: { scale: 1 },
    hover: { scale: 1.1, transition: { duration: 0.2 } },
    tap: { scale: 0.95 }
  };

  // Function to render content based on platform
  const renderPlatformContent = () => {
    switch(selectedPlatform) {
      case "Fire TV":
        return (
          <motion.img
            className="w-full max-w-2xl h-auto rounded-lg"
            src="https://c.animaapp.com/mgsg96hz2E9KPO/img/video-container---link---big.svg"
            alt="video tutorial"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          />
        );
      case "TV":
        return (
          <motion.div 
            className="flex flex-col md:flex-row p-6 md:p-10 justify-center items-center md:items-start w-full max-w-5xl mx-auto"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Text Section */}
            <motion.div className="text-center md:text-left mt-6 md:mt-10 w-full md:w-1/2" variants={itemVariants}>
              <h1 className="text-2xl md:text-4xl font-medium mb-4">
                Cómo instalar IBO Player en tu Smart TV
              </h1>
              <p className="text-base md:text-lg text-gray-600 max-w-md mx-auto md:mx-0">
                Si necesitas ayuda con el proceso, envíanos la dirección MAC que aparece
                en la app a nuestro WhatsApp y te guiaremos paso a paso.
              </p>

              {/* WhatsApp Button */}
              <motion.a
                href="https://wa.me/tu_numero"
                className="mt-6 inline-block bg-gray-800 text-white px-6 py-3 rounded-full text-lg font-medium hover:bg-gray-700 transition"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                WhatsApp
              </motion.a>
            </motion.div>

            {/* Steps */}
            <motion.div ref={stepsRef} className="flex flex-col md:flex-row gap-1 md:gap-6 mt-10 md:mt-0 md:ml-6 w-full md:w-1/2" variants={itemVariants}>
              {/* Numbers */}
              <div className="flex flex-row md:flex-col gap-1 md:w-1/6 justify-center">
                {["01", "02", "03", "04"].map((num, index) => (
                  <motion.div
                    key={num}
                    className="step-item bg-[#f8f9fa] rounded-[14px] border border-[#e6e9ee] flex items-center justify-center h-16 w-16 md:h-20 md:w-auto font-medium"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    {num}
                  </motion.div>
                ))}
              </div>

              {/* Texts */}
              <div className="flex flex-col gap-4 w-full md:w-5/6">
                {steps.map((step, index) => (
                  <motion.div
                    key={step.number}
                    className="step-item bg-[#f8f9fa] rounded-[14px] border border-[#e6e9ee] p-4 text-sm md:text-base"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 + 0.3 }}
                  >
                    {step.text.includes("https://iboplayer.com") ? (
                      <>
                        Dirígete a la web oficial para registrar tu dispositivo:{" "}
                        <a
                          href="https://iboplayer.com"
                          className="underline text-blue-600 hover:text-blue-800"
                        >
                          https://iboplayer.com
                        </a>
                      </>
                    ) : (
                      step.text
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        );
      case "Computer":
        return (
          <motion.div 
            className="flex flex-col md:flex-row p-6 md:p-10 justify-center items-center md:items-start w-full max-w-5xl mx-auto"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Text Section */}
            <motion.div className="text-center md:text-left mt-6 md:mt-10 w-full md:w-1/2" variants={itemVariants}>
              <h1 className="text-2xl md:text-4xl font-medium mb-4">
                Cómo instalar IBO Player en tu Computadora
              </h1>
              <p className="text-base md:text-lg text-gray-600 max-w-md mx-auto md:mx-0">
                Si necesitas ayuda con el proceso, envíanos la dirección MAC que aparece
                en la app a nuestro WhatsApp y te guiaremos paso a paso.
              </p>

              <motion.a
                href="https://wa.me/tu_numero"
                className="mt-6 inline-block bg-gray-800 text-white px-6 py-3 rounded-full text-lg font-medium hover:bg-gray-700 transition"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                WhatsApp
              </motion.a>
            </motion.div>

            {/* Steps */}
            <motion.div ref={stepsRef} className="flex flex-col md:flex-row gap-1 md:gap-6 mt-10 md:mt-0 md:ml-6 w-full md:w-1/2" variants={itemVariants}>
              {/* Numbers */}
              <div className="flex flex-row md:flex-col gap-1 md:w-1/6 justify-center">
                {["01", "02", "03"].map((num, index) => (
                  <motion.div
                    key={num}
                    className="step-item bg-[#f8f9fa] rounded-[14px] border border-[#e6e9ee] flex items-center justify-center h-16 w-16 md:h-20 md:w-auto font-medium"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    {num}
                  </motion.div>
                ))}
              </div>

              {/* Texts */}
              <div className="flex flex-col gap-4 w-full md:w-5/6">
                <motion.div
                  className="step-item bg-[#f8f9fa] rounded-[14px] border border-[#e6e9ee] p-4 text-sm md:text-base"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  Ouvrez l'application et copiez l'adresse MAC qui apparaît à l'écran.
                </motion.div>
                <motion.div
                  className="step-item bg-[#f8f9fa] rounded-[14px] border border-[#e6e9ee] p-4 text-sm md:text-base"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  Abre la app y copia tu dirección MAC que aparece en la pantalla.
                </motion.div>
                <motion.div
                  className="step-item bg-[#f8f9fa] rounded-[14px] border border-[#e6e9ee] p-4 text-sm md:text-base"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  Visitez le site officiel de Shamel pour activer votre application:{" "}
                  <a
                    href="https://shamelplayer.com"
                    className="underline text-blue-600 hover:text-blue-800"
                  >
                    https://shamelplayer.com
                  </a>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        );
      case "Android":
        return (
          <motion.div 
            className="flex flex-col md:flex-row p-6 md:p-10 justify-center items-center md:items-start w-full max-w-5xl mx-auto"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Text Section */}
            <motion.div className="text-center md:text-left mt-6 md:mt-10 w-full md:w-1/2" variants={itemVariants}>
              <h1 className="text-2xl md:text-4xl font-medium mb-4">
                Cómo instalar IBO Player en Android
              </h1>
              <p className="text-base md:text-lg text-gray-600 max-w-md mx-auto md:mx-0">
                Si necesitas ayuda con el proceso, envíanos la dirección MAC que aparece
                en la app a nuestro WhatsApp y te guiaremos paso a paso.
              </p>

              <motion.a
                href="https://wa.me/tu_numero"
                className="mt-6 inline-block bg-gray-800 text-white px-6 py-3 rounded-full text-lg font-medium hover:bg-gray-700 transition"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                WhatsApp
              </motion.a>
            </motion.div>

            {/* Steps */}
            <motion.div ref={stepsRef} className="flex flex-col md:flex-row gap-1 md:gap-6 mt-10 md:mt-0 md:ml-6 w-full md:w-1/2" variants={itemVariants}>
              {/* Numbers */}
              <div className="flex flex-row md:flex-col gap-1 md:w-1/6 justify-center">
                {["01", "02", "03", "04"].map((num, index) => (
                  <motion.div
                    key={num}
                    className="step-item bg-[#f8f9fa] rounded-[14px] border border-[#e6e9ee] flex items-center justify-center h-16 w-16 md:h-20 md:w-auto font-medium"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    {num}
                  </motion.div>
                ))}
              </div>

              {/* Texts */}
              <div className="flex flex-col gap-4 w-full md:w-5/6">
                <motion.div
                  className="step-item bg-[#f8f9fa] rounded-[14px] border border-[#e6e9ee] p-4 text-sm md:text-base"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  Téléchargez le fichier APK officiel depuis le site Web de Shamel Player{" "}
                  <a
                    href="https://shamelplayer.com"
                    className="underline text-blue-600 hover:text-blue-800"
                  >
                    https://shamelplayer.com
                  </a>
                </motion.div>
                <motion.div
                  className="step-item bg-[#f8f9fa] rounded-[14px] border border-[#e6e9ee] p-4 text-sm md:text-base"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  Ouvrez l'application et copiez l'adresse MAC qui apparaît à l'écran.
                </motion.div>
                <motion.div
                  className="step-item bg-[#f8f9fa] rounded-[14px] border border-[#e6e9ee] p-4 text-sm md:text-base"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  Abre la app y copia tu dirección MAC que aparece en la pantalla.
                </motion.div>
                <motion.div
                  className="step-item bg-[#f8f9fa] rounded-[14px] border border-[#e6e9ee] p-4 text-sm md:text-base"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 }}
                >
                  Visitez le site officiel de Shamel pour activer votre application:{" "}
                  <a
                    href="https://shamelplayer.com"
                    className="underline text-blue-600 hover:text-blue-800"
                  >
                    https://shamelplayer.com
                  </a>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        );
      case "IOS":
        return (
          <motion.div 
            className="flex flex-col md:flex-row p-6 md:p-10 justify-center items-center md:items-start w-full max-w-5xl mx-auto"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Text Section */}
            <motion.div className="text-center md:text-left mt-6 md:mt-10 w-full md:w-1/2" variants={itemVariants}>
              <h1 className="text-2xl md:text-4xl font-medium mb-4">
                Cómo instalar IBO Player en iOS
              </h1>
              <p className="text-base md:text-lg text-gray-600 max-w-md mx-auto md:mx-0">
                Si necesitas ayuda con el proceso, envíanos la dirección MAC que aparece
                en la app a nuestro WhatsApp y te guiaremos paso a paso.
              </p>

              <motion.a
                href="https://wa.me/tu_numero"
                className="mt-6 inline-block bg-gray-800 text-white px-6 py-3 rounded-full text-lg font-medium hover:bg-gray-700 transition"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                WhatsApp
              </motion.a>
            </motion.div>

            {/* Steps */}
            <motion.div ref={stepsRef} className="flex flex-col md:flex-row gap-1 md:gap-6 mt-10 md:mt-0 md:ml-6 w-full md:w-1/2" variants={itemVariants}>
              {/* Numbers */}
              <div className="flex flex-row md:flex-col gap-1 md:w-1/6 justify-center">
                {["01"].map((num, index) => (
                  <motion.div
                    key={num}
                    className="step-item bg-[#f8f9fa] rounded-[14px] border border-[#e6e9ee] flex items-center justify-center h-16 w-16 md:h-20 md:w-auto font-medium"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    {num}
                  </motion.div>
                ))}
              </div>

              {/* Texts */}
              <div className="flex flex-col gap-4 w-full md:w-5/6">
                <motion.div
                  className="step-item bg-[#f8f9fa] rounded-[14px] border border-[#e6e9ee] p-4 text-sm md:text-base"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  Abre la app y copia tu dirección MAC que aparece en la pantalla.
                  <a
                    href="https://iboplayer.com"
                    className="underline text-blue-600 hover:text-blue-800"
                  >
                    Smarters Pro
                  </a>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        );
      case "Mag Box":
        return (
          <motion.div 
            className="flex flex-col md:flex-row p-6 md:p-10 justify-center items-center md:items-start w-full max-w-5xl mx-auto"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Text Section */}
            <motion.div className="text-center md:text-left mt-6 md:mt-10 w-full md:w-1/2" variants={itemVariants}>
              <h1 className="text-2xl md:text-4xl font-medium mb-4">
                Cómo instalar IBO Player en Mag Box
              </h1>
              <p className="text-base md:text-lg text-gray-600 max-w-md mx-auto md:mx-0">
                Si necesitas ayuda con el proceso, envíanos la dirección MAC que aparece
                en la app a nuestro WhatsApp y te guiaremos paso a paso.
              </p>

              <motion.a
                href="https://wa.me/tu_numero"
                className="mt-6 inline-block bg-gray-800 text-white px-6 py-3 rounded-full text-lg font-medium hover:bg-gray-700 transition"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                WhatsApp
              </motion.a>
            </motion.div>

            {/* Steps */}
            <motion.div ref={stepsRef} className="flex flex-col md:flex-row gap-1 md:gap-6 mt-10 md:mt-0 md:ml-6 w-full md:w-1/2" variants={itemVariants}>
              {/* Numbers */}
              <div className="flex flex-row md:flex-col gap-1 md:w-1/6 justify-center">
                {["01"].map((num, index) => (
                  <motion.div
                    key={num}
                    className="step-item bg-[#f8f9fa] rounded-[14px] border border-[#e6e9ee] flex items-center justify-center h-16 w-16 md:h-20 md:w-auto font-medium"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    {num}
                  </motion.div>
                ))}
              </div>

              {/* Texts */}
              <div className="flex flex-col gap-4 w-full md:w-5/6">
                <motion.div
                  className="step-item bg-[#f8f9fa] rounded-[14px] border border-[#e6e9ee] p-4 text-sm md:text-base"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  Envoyez-nous l'adresse MAC de votre MAG via Whatsapp/Email/
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        );
      default:
        return (
          <motion.h1 
            className="text-xl font-semibold text-gray-700 text-center mt-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            Selecciona una plataforma para ver las instrucciones
          </motion.h1>
        );
    }
  };

  return (
    <motion.div 
      className="app-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta charSet="utf-8" />
      <link rel="stylesheet" href="globals.css" />

      <Navbar />

      {/* Hero Section */}
      <motion.div
        ref={heroRef}
        className="hero-section overflow-hidden w-full relative pb-8 bg-cover bg-center"
        style={{
          backgroundImage: "url('https://c.animaapp.com/mgsg96hz2E9KPO/img/background.svg')",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7 }}
      >
        <div className="hero-background w-full px-4 pt-20">
          <div className="mt-8 px-4">
            <motion.div 
              className="flex justify-center mb-6"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-2xl md:text-3xl font-medium text-[#0c0c0c] text-center leading-tight max-w-md">
                Guia De Instalación — IBO Player 9 Shamel Player
              </h1>
            </motion.div>

            <motion.div 
              className="flex justify-center mb-8"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <p className="text-sm md:text-base font-normal text-[#666666] text-center leading-relaxed max-w-lg">
                ¡Bienvenido! En esta pagina te mostramos cómo instalar y activar
                las apps IBO Player y Shamel Player en tu dispositivo Smart TV u
                otros sistemas compatibles.
              </p>
            </motion.div>

            <motion.div 
              ref={platformRef}
              className="flex justify-center mb-8"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="flex overflow-x-auto gap-6 py-4 px-2 max-w-full">
                {platforms.map((platform, index) => (
                  <motion.div
                    key={index}
                    onClick={() => setSelectedPlatform(platform.label)}
                    className={`platform-item platform-icon flex flex-col items-center gap-2 min-w-[60px] cursor-pointer transition-all duration-200 ${
                      selectedPlatform === platform.label
                        ? "scale-110"
                        : "opacity-60 hover:opacity-100"
                    }`}
                    variants={platformIconVariants}
                    initial="initial"
                    whileHover="hover"
                    whileTap="tap"
                    animate={selectedPlatform === platform.label ? { scale: 1.1 } : { scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <div
                      className={`w-12 h-12 md:w-13 md:h-13 flex items-center justify-center ${
                        platform.customBg ? "bg-[#f6f7f9] rounded-xl" : ""
                      }`}
                    >
                      <img
                        className={
                          platform.customBg
                            ? "w-6 h-6 object-cover"
                            : "w-full h-full"
                        }
                        src={platform.icon}
                        alt={platform.label}
                      />
                    </div>
                    <span className="text-xs md:text-sm font-normal text-[#666666] text-center">
                      {platform.label}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Platform content */}
            <motion.div 
              className="flex justify-center"
              key={selectedPlatform}
              initial="hidden"
              animate="visible"
              exit="exit"
              variants={platformContentVariants}
            >
              <AnimatePresence mode="wait">
                {renderPlatformContent()}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </motion.div>

      <Faq />

      {/* Footer */}
      <footer ref={footerRef} className="bg-neutral-100 pt-20 pb-10 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div>
              <h3 className="text-3xl font-medium mb-8">
                Buscas entretenimiento sin límites, con canales premium y soporte inmediato?
              </h3>
              <p className="text-3xl font-medium mb-12">
                En MaxTV, estamos aquí para ayudarte a disfrutar más y pagar menos.
              </p>
              <div className="flex items-center gap-4">
                <div
                  className="w-10 h-10 rounded-full bg-cover bg-center"
                  style={{
                    backgroundImage:
                      "url(https://c.animaapp.com/mgs83hol3fRmg1/img/image---b9rhzpbklxbm2bljru0agcinwsg-jpg.png)",
                  }}
                ></div>
                <div>
                  <h4 className="text-base font-medium">George Stern</h4>
                  <p className="text-sm opacity-60">Client Success Manager</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-4xl font-normal mb-10">hoja informativa</h3>
              <div className="space-y-8 mb-10">
                <div>
                  <div className="border-b border-black border-opacity-20 pb-2">
                    <input
                      type="text"
                      placeholder="Su nombre *"
                      className="w-full bg-transparent outline-none text-lg"
                    />
                  </div>
                </div>

                <div>
                  <div className="border-b border-black border-opacity-20 pb-2">
                    <input
                      type="email"
                      placeholder="Email *"
                      className="w-full bg-transparent outline-none text-lg"
                    />
                  </div>
                </div>

                <motion.button 
                  className="bg-[#090909] text-white rounded-full px-6 py-2 flex items-center gap-2"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span>Suscribir</span>
                  <div className="flex">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                    <div className="w-2 h-2 bg-white rounded-full -ml-1"></div>
                  </div>
                </motion.button>
              </div>

              <p className="text-base opacity-60 max-w-md">
                Suscríbete para recibir nuestras últimas novedades, actualizaciones y promociones especiales.
              </p>
            </div>
          </motion.div>
        </div>

        <motion.div 
          ref={brandRef}
          className="flex items-center justify-center mt-12"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h1 className="text-[60px] sm:text-[120px] md:text-[200px] lg:text-[280px] xl:text-[350px] font-bold text-black leading-none">
            MAXTV
            <motion.span 
              className="text-[40px] sm:text-[80px] md:text-[150px] lg:text-[200px] xl:text-[240px]"
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            >
              ®
            </motion.span>
          </h1>
        </motion.div>
      </footer>

      <motion.div 
        className="flex flex-col md:flex-row items-center justify-between gap-6 w-full px-6 md:px-12 lg:px-20 h-auto md:h-[112px] bg-black py-6"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        <p className="text-[#FFFFFF]/50 text-[12px] md:text-[14px] text-center md:text-left">
          © 2025 MaxTv® Pro. All rights reserved.
        </p>

        <div className="flex gap-4">
          <p className="text-white text-[13px] md:text-[15px]">Privacy Policy</p>
          <p className="text-white text-[13px] md:text-[15px]">Terms of Use</p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-white/50 text-[12px] md:text-[13px]">
            Created by
          </span>
          <img src="../webtrix.svg" alt="Webtrix Logo" className="h-4" />
          <span className="text-white text-[12px] md:text-[13px] font-medium">
            Webtrix
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}