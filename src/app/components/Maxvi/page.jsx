"use client";
import React, { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { motion } from "framer-motion";

export default function Maxvi() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showMini, setShowMini] = useState(false);
  const videoRef = useRef(null);
  const containerRef = useRef(null);
  const playButtonRef = useRef(null);
  const textRef = useRef(null);
  const miniPlayerRef = useRef(null);

  // 🌀 Initial GSAP animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        containerRef.current,
        { opacity: 0, y: 50, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 1.2, ease: "power3.out" }
      );

      gsap.to(playButtonRef.current, {
        y: -10,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.fromTo(
        textRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          delay: 0.5,
          ease: "back.out(1.7)",
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // 🎬 Animate video entrance
  useEffect(() => {
    if (isPlaying && videoRef.current) {
      gsap.fromTo(
        videoRef.current,
        { scale: 0.8, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.8, ease: "power2.out" }
      );
    }
  }, [isPlaying]);

  // 📺 Mini Player Animations
  useEffect(() => {
    if (showMini && miniPlayerRef.current) {
      gsap.fromTo(
        miniPlayerRef.current,
        { scale: 0, opacity: 0, x: 100, rotation: -15 },
        {
          scale: 1,
          opacity: 1,
          x: 0,
          rotation: 0,
          duration: 0.6,
          ease: "back.out(1.7)",
        }
      );
    } else if (!showMini && miniPlayerRef.current) {
      gsap.to(miniPlayerRef.current, {
        scale: 0,
        opacity: 0,
        x: 100,
        rotation: 15,
        duration: 0.4,
        ease: "power2.in",
      });
    }
  }, [showMini]);

  // ▶️ Handle Play
  const handlePlay = () => {
    gsap.to(playButtonRef.current, {
      scale: 0.9,
      duration: 0.1,
      yoyo: true,
      repeat: 1,
      onComplete: () => {
        setIsPlaying(true);
        setShowMini(true);
      },
    });
  };

  // ❌ Close Mini Player
  const handleMiniClose = () => {
    gsap.to(miniPlayerRef.current, {
      scale: 0,
      opacity: 0,
      x: 100,
      rotation: 15,
      duration: 0.4,
      ease: "power2.in",
      onComplete: () => setShowMini(false),
    });
  };

  // 🔁 Handle Video End
  const handleVideoEnd = () => {
    gsap.to(videoRef.current, {
      opacity: 0,
      scale: 0.9,
      duration: 0.5,
      onComplete: () => {
        setIsPlaying(false);
        setShowMini(false);
      },
    });
  };

  return (
    <div ref={containerRef} className="p-4 md:p-[50px] w-full h-full">
      {/* 🎥 Main Video Container */}
      <div className="relative w-full h-[300px] sm:h-[400px] md:h-[600px] lg:h-[943px] rounded-[20px] overflow-hidden">
        {isPlaying ? (
          <video
            ref={videoRef}
            className="absolute inset-0 w-full h-full object-cover rounded-[20px]"
            src="/ver.mp4"
            autoPlay
            controls
            onPlay={() => setShowMini(true)}
            onEnded={handleVideoEnd}
          />
        ) : (
          <div className="relative w-full h-full">
            {/* Thumbnail Image */}
            <div className="absolute inset-0 w-full h-full overflow-hidden rounded-[20px]">
              <img
                src="/thumbnail.jpg"
                alt="Video thumbnail"
                className="absolute inset-0 w-full h-full object-cover rounded-[20px] parallax-bg"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent rounded-[20px]" />
            </div>

            {/* Play Button + Text */}
            <div className="absolute inset-0 flex items-center justify-center z-10">
              <div className="flex flex-col items-center md:flex-row gap-4 mt-[100px] sm:mt-[330px] md:mt-[400px] md:gap-6 p-4">
                <button
                  ref={playButtonRef}
                  onClick={handlePlay}
                  className="w-[70px] h-[70px] sm:w-[80px] sm:h-[80px] md:w-[92px] md:h-[92px] bg-white hover:bg-gray-50 transition-all duration-300 rounded-full flex justify-center items-center hover:scale-105 z-20 relative overflow-hidden group"
                >
                  <div className="absolute inset-0 shimmer-overlay bg-gradient-to-r from-transparent via-white/30 to-transparent transform -skew-x-12" />
                  <img
                    className="w-[14px] h-[16px] sm:w-[15px] sm:h-[17px] md:w-[16px] md:h-[18px] transition-transform duration-200 group-hover:scale-110"
                    src="play.svg"
                    alt="Play"
                  />
                  <div className="absolute inset-0 rounded-full border-2 border-white/20 group-hover:border-white/40 transition-all duration-300 scale-100 group-hover:scale-125" />
                </button>

                <div
                  ref={textRef}
                  className="space-y-2 md:space-y-4 text-center md:text-left text-white z-20"
                >
                  <motion.h1
                    className="text-[24px] sm:text-[28px] md:text-[30px] font-bold tracking-tight"
                    whileHover={{ scale: 1.05 }}
                    transition={{
                      type: "spring",
                      stiffness: 400,
                      damping: 10,
                    }}
                  >
                    Ver ahora
                  </motion.h1>
                  <p className="text-[14px] sm:text-[15px] md:text-[16px] text-white/90 font-light">
                    (2025-26©)
                  </p>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute top-4 right-4 z-10">
              <div className="w-3 h-3 bg-[#CB460E] rounded-full floating-element" />
            </div>
            <div className="absolute bottom-4 left-4 z-10">
              <div
                className="w-2 h-2 bg-white rounded-full floating-element"
                style={{ animationDelay: "1s" }}
              />
            </div>
          </div>
        )}
      </div>

      {/* 📺 Floating Mini Player */}
      {showMini && (
        <div
          ref={miniPlayerRef}
          className="fixed bottom-4 right-4 w-[220px] h-[124px] sm:w-[300px] sm:h-[170px] bg-black rounded-lg overflow-hidden z-50 border border-white/10 backdrop-blur-sm"
        >
          <video
            className="w-full h-full object-cover"
            src="/ver.mp4"
            autoPlay
            muted
            loop
            controls
          />
          <button
            onClick={handleMiniClose}
            className="absolute top-2 right-2 bg-black/70 hover:bg-black text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold transition-all duration-200 hover:scale-110 hover:bg-[#CB460E]"
          >
            ×
          </button>
          <div className="absolute inset-0 rounded-lg border border-white/5" />
        </div>
      )}

      {/* 🎨 Internal Styles */}
      <style jsx>{`
        .parallax-bg {
          transform: translateZ(0);
        }

        .shimmer-overlay {
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .group:hover .shimmer-overlay {
          opacity: 1;
          animation: shimmer 2s infinite;
        }

        @keyframes shimmer {
          0% {
            transform: translateX(-100%) skewX(-12deg);
          }
          100% {
            transform: translateX(200%) skewX(-12deg);
          }
        }

        .floating-element {
          animation: float 3s ease-in-out infinite;
        }

        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }
      `}</style>
    </div>
  );
}
