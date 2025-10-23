'use client';
import React, { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const colors = [
    "rgba(255, 255, 255, 0.5)",
    "rgba(255, 255, 255, 0.4)",
    "rgba(255, 255, 255, 0.3)",
    "rgba(255, 255, 255, 0.2)",
  ];

  const circles = useRef([]);
  const delay = 0.05;
  const titleRef = useRef(null);
  const descRef = useRef(null);
  const statsRef = useRef([]);
  const buttonRef = useRef(null);
  const containerRef = useRef(null);
  const backgroundRef = useRef(null);
  const gradientRef = useRef(null);
  const avatarsRef = useRef([]);

  const avatars = ["/ava11.svg", "/ava22.svg", "/ava33.svg", "/ava44.svg"];

  const moveCircles = (x, y) => {
    if (!circles.current.length) return;
    circles.current.forEach((circle, i) => {
      if (circle) {
        gsap.to(circle, {
          x,
          y,
          xPercent: -50,
          yPercent: -50,
          duration: 0.3 + i * delay,
          overwrite: "auto",
          ease: "power2.out"
        });
      }
    });
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Mouse move effect for circles
      const handleMouseMove = (e) => moveCircles(e.clientX, e.clientY);
      window.addEventListener("mousemove", handleMouseMove);

      // Background parallax effect
      if (backgroundRef.current) {
        gsap.to(backgroundRef.current, {
          yPercent: -20,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1
          }
        });
      }

      // Gradient overlay animation
      if (gradientRef.current) {
        gsap.fromTo(gradientRef.current, 
          {
            opacity: 0,
            scale: 1.2
          },
          {
            opacity: 1,
            scale: 1,
            duration: 1.5,
            ease: "power2.out"
          }
        );
      }

      // Split text animations with enhanced effects
      if (titleRef.current) {
        try {
          const splitTitle = new SplitType(titleRef.current, { 
            types: 'lines, words, chars',
            tagName: 'span'
          });
          
          gsap.set(splitTitle.chars, { 
            y: 100, 
            opacity: 0,
            rotationX: 90,
            transformOrigin: "0% 50% -50"
          });
          
          const titleTL = gsap.timeline({
            scrollTrigger: {
              trigger: titleRef.current,
              start: "top 80%",
              end: "bottom 20%",
              toggleActions: "play none none reverse",
              markers: false
            }
          });

          titleTL
            .to(splitTitle.chars, {
              y: 0,
              opacity: 1,
              rotationX: 0,
              duration: 1.2,
              stagger: {
                amount: 0.6,
                from: "random"
              },
              ease: "back.out(1.7)"
            })
            .to(splitTitle.words, {
              'color': '#CB460E',
              duration: 0.1,
              stagger: 0.05,
              repeat: 1,
              yoyo: true,
              ease: "power1.inOut"
            }, "-=0.5");
        } catch (error) {
          console.warn('Title split animation failed:', error);
        }
      }

      if (descRef.current) {
        try {
          const splitDesc = new SplitType(descRef.current, { 
            types: 'lines, words',
            tagName: 'span'
          });
          
          gsap.set(splitDesc.words, { 
            y: 50, 
            opacity: 0,
            rotationY: 15
          });
          
          gsap.to(splitDesc.words, {
            y: 0,
            opacity: 1,
            rotationY: 0,
            duration: 0.8,
            stagger: {
              each: 0.02,
              from: "start"
            },
            delay: 0.3,
            ease: "power2.out",
            scrollTrigger: {
              trigger: descRef.current,
              start: "top 85%",
              end: "bottom 20%",
              toggleActions: "play none none reverse"
            }
          });
        } catch (error) {
          console.warn('Description split animation failed:', error);
        }
      }

      // Enhanced button animation with magnetic effect
      if (buttonRef.current) {
        const buttonTL = gsap.timeline({
          scrollTrigger: {
            trigger: buttonRef.current,
            start: "top 85%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        });

        buttonTL
          .fromTo(buttonRef.current, 
            { 
              y: 50, 
              opacity: 0,
              scale: 0.8,
              rotationY: 15
            },
            {
              y: 0,
              opacity: 1,
              scale: 1,
              rotationY: 0,
              duration: 1,
              ease: "back.out(1.7)"
            }
          )
          .to(buttonRef.current, {
            boxShadow: "0 0 30px rgba(203, 70, 14, 0.4)",
            duration: 0.3,
            repeat: 1,
            yoyo: true,
            ease: "power1.inOut"
          }, "-=0.3");

        // Magnetic button effect
        buttonRef.current.addEventListener("mousemove", (e) => {
          const rect = buttonRef.current.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          
          const centerX = rect.width / 2;
          const centerY = rect.height / 2;
          
          const moveX = (x - centerX) / 4;
          const moveY = (y - centerY) / 4;
          
          gsap.to(buttonRef.current, {
            x: moveX,
            y: moveY,
            duration: 0.3,
            ease: "power2.out"
          });
        });

        buttonRef.current.addEventListener("mouseleave", () => {
          gsap.to(buttonRef.current, {
            x: 0,
            y: 0,
            duration: 0.5,
            ease: "elastic.out(1, 0.5)"
          });
        });
      }

      // Enhanced stats animation with counters
      statsRef.current.forEach((stat, index) => {
        if (stat && stat.querySelector) {
          const numberElement = stat.querySelector('h3');
          if (numberElement && numberElement.textContent) {
            const originalText = numberElement.textContent;
            const targetNumber = parseInt(originalText.replace(/[^0-9]/g, '')) || 0;
            
            gsap.fromTo(stat, 
              { 
                y: 60, 
                opacity: 0,
                scale: 0.8
              },
              {
                y: 0,
                opacity: 1,
                scale: 1,
                duration: 0.8,
                delay: 0.4 + (index * 0.15),
                ease: "back.out(1.7)",
                scrollTrigger: {
                  trigger: stat,
                  start: "top 90%",
                  end: "bottom 20%",
                  toggleActions: "play none none reverse"
                }
              }
            );

            // Counter animation for numbers
            gsap.fromTo(numberElement, 
              {
                innerText: 0
              },
              {
                innerText: targetNumber,
                duration: 2,
                snap: { innerText: 1 },
                ease: "power2.out",
                scrollTrigger: {
                  trigger: stat,
                  start: "top 85%",
                  end: "bottom 20%",
                  toggleActions: "play none none reverse"
                }
              }
            );
          }
        }
      });

      // Avatars animation with stagger and hover effects
      avatarsRef.current.forEach((avatar, index) => {
        if (avatar) {
          gsap.fromTo(avatar, 
            {
              x: -50,
              opacity: 0,
              scale: 0,
              rotation: -180
            },
            {
              x: 0,
              opacity: 1,
              scale: 1,
              rotation: 0,
              duration: 0.6,
              delay: 0.6 + (index * 0.1),
              ease: "back.out(1.7)",
              scrollTrigger: {
                trigger: avatar,
                start: "top 90%",
                end: "bottom 20%",
                toggleActions: "play none none reverse"
              }
            }
          );

          // Hover effect for avatars
          avatar.addEventListener("mouseenter", () => {
            gsap.to(avatar, {
              y: -10,
              scale: 1.2,
              duration: 0.3,
              ease: "power2.out"
            });
          });

          avatar.addEventListener("mouseleave", () => {
            gsap.to(avatar, {
              y: 0,
              scale: 1,
              duration: 0.3,
              ease: "power2.out"
            });
          });
        }
      });

      // Floating stars animation
      const stars = gsap.utils.toArray(".floating-star");
      stars.forEach((star, index) => {
        if (star) {
          gsap.to(star, {
            y: -20,
            rotation: 360,
            duration: 3 + Math.random() * 2,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: index * 0.5
          });
        }
      });

      // Shimmer effect for text
      const shimmerElements = gsap.utils.toArray(".shimmer-overlay");
      if (shimmerElements.length > 0) {
        const shimmerTL = gsap.timeline({ repeat: -1 });
        shimmerTL
          .to(shimmerElements, {
            x: "100%",
            duration: 2,
            ease: "none"
          })
          .to(shimmerElements, {
            x: "-100%",
            duration: 0,
            delay: 1
          });
      }

      // Particle effect on scroll
      if (containerRef.current) {
        ScrollTrigger.create({
          trigger: containerRef.current,
          start: "top top",
          onEnter: () => {
            for (let i = 0; i < 15; i++) {
              const particle = document.createElement('div');
              particle.className = 'particle';
              particle.style.cssText = `
                position: absolute;
                width: 4px;
                height: 4px;
                background: #CB460E;
                border-radius: 50%;
                pointer-events: none;
                top: ${Math.random() * 100}%;
                left: ${Math.random() * 100}%;
                z-index: 20;
              `;
              containerRef.current.appendChild(particle);

              gsap.fromTo(particle,
                {
                  opacity: 1,
                  scale: 1
                },
                {
                  opacity: 0,
                  scale: 0,
                  x: gsap.utils.random(-100, 100),
                  y: gsap.utils.random(-100, 100),
                  duration: gsap.utils.random(1, 2),
                  ease: "power2.out",
                  onComplete: () => {
                    if (particle.parentNode) {
                      particle.parentNode.removeChild(particle);
                    }
                  }
                }
              );
            }
          },
          once: true
        });
      }

      // Glitch effect on title hover
      if (titleRef.current) {
        titleRef.current.addEventListener("mouseenter", () => {
          const glitchTL = gsap.timeline();
          glitchTL
            .to(titleRef.current, {
              duration: 0.05,
              x: 10,
              color: "#ff00ff",
              ease: "power1.inOut"
            })
            .to(titleRef.current, {
              duration: 0.05,
              x: -10,
              color: "#00ffff",
              ease: "power1.inOut"
            })
            .to(titleRef.current, {
              duration: 0.05,
              x: 0,
              color: "#ffffff",
              ease: "power1.inOut"
            });
        });
      }

    }, containerRef);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      ctx.revert();
    };
  }, []);

  return (
    <div ref={containerRef} className="px-3 sm:px-5 lg:px-10">
      {/* Floating circles */}
      <div className="fixed inset-0 pointer-events-none z-50">
        {colors.map((color, i) => (
          <div
            key={i}
            ref={(el) => {
              if (el) circles.current[i] = el;
            }}
            className="absolute w-10 h-10 sm:w-12 sm:h-12 rounded-full backdrop-blur-xl floating-element"
            style={{
              background: color,
              filter: "blur(25px)",
              mixBlendMode: "screen",
              border: "1px solid rgba(255, 255, 255, 0.3)",
            }}
          />
        ))}
      </div>

      {/* Floating stars */}
      <div className="absolute inset-0 pointer-events-none z-30">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="floating-star absolute w-1 h-1 bg-white rounded-full opacity-60"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      {/* Wrapper */}
      <div
        ref={backgroundRef}
        className="relative w-full h-screen rounded-[20px] mt-[200px] sm:rounded-[30px] lg:rounded-[40px] overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: "url('/maxttvbg.jpg')" }}
      >
        {/* Gradient overlays */}
        <div 
          ref={gradientRef}
          className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" 
        />
        <div className="absolute inset-x-0 bottom-0 h-28 sm:h-36 md:h-44 bg-gradient-to-t from-black/40 to-transparent" />

        {/* Shimmer overlay */}
        <div className="absolute inset-0 shimmer-overlay bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 pointer-events-none" />

        {/* Hero Content */}
        <section className="relative z-10 h-full flex items-center">
          <div className="px-4 md:px-8 max-w-6xl mx-auto mt-20 sm:mt-24 lg:mt-28">
            {/* Title */}
            <h1 
              ref={titleRef}
              className="text-white text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight overflow-hidden cursor-pointer glitch-title"
            >
              TU SUSCRIPCIÓN IPTV <br className="hidden md:block" />
              ESPAÑA SIN LÍMITES, <br className="hidden md:block" />
              AL MEJOR PRECIO
            </h1>

            {/* Description */}
            <p 
              ref={descRef}
              className="mt-4 sm:mt-6 text-white/85 text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed max-w-2xl overflow-hidden"
            >
              Disfruta de +34.000 canales en vivo, películas, y series desde cualquier parte de España. IPTV España
              confiable, sin cortes, sin contratos, con soporte 24/7. Compatible con todos tus dispositivos.
              ¡Empieza hoy con una suscripción sencilla y rápida!
            </p>

            {/* Button CTA */}
            <button 
              ref={buttonRef}
              className="mt-6 flex items-center justify-center gap-3 bg-white text-black px-5 sm:px-6 py-3 rounded-full w-full sm:w-auto hover:bg-gray-200 transition font-semibold magnetic-button relative overflow-hidden group"
            >
              {/* Shimmer effect */}
              <div className="absolute inset-0 shimmer-overlay bg-gradient-to-r from-transparent via-white/30 to-transparent transform -skew-x-12" />
              
              Activa tu Suscripción IPTV España
              <span className="flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 bg-black text-white rounded-full transition-transform duration-200 group-hover:scale-110 group-hover:rotate-90">
                →
              </span>
            </button>

            {/* Stats + Avatars */}
            <div className="mt-10 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
              {/* Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 sm:gap-x-12 gap-y-4">
                <div ref={el => {
                  if (el) statsRef.current[0] = el;
                }} className="stat-item">
                  <h3 className="text-white text-xl sm:text-2xl md:text-4xl lg:text-5xl counter">34.000+</h3>
                  <p className="text-white/80 text-xs sm:text-sm mt-1">canales en vivo</p>
                </div>
                <div ref={el => {
                  if (el) statsRef.current[1] = el;
                }} className="stat-item">
                  <h3 className="text-white text-xl sm:text-2xl md:text-4xl lg:text-5xl counter">12.000+</h3>
                  <p className="text-white/80 text-xs sm:text-sm mt-1">películas (VOD)</p>
                </div>
                <div ref={el => {
                  if (el) statsRef.current[2] = el;
                }} className="stat-item">
                  <h3 className="text-white text-xl sm:text-2xl md:text-4xl lg:text-5xl counter">20.000+</h3>
                  <p className="text-white/80 text-xs sm:text-sm mt-1">Serie Videos</p>
                </div>
              </div>

              {/* Avatars + Rating */}
              <div className="flex items-end gap-3" ref={el => {
                if (el) statsRef.current[3] = el;
              }}>
                <div className="flex -space-x-3 sm:-space-x-4">
                  {avatars.map((src, i) => (
                    <img
                      key={i}
                      ref={el => {
                        if (el) avatarsRef.current[i] = el;
                      }}
                      src={src}
                      alt="client"
                      className="w-[50px] h-[50px] sm:w-12 md:w-12 lg:w-14 rounded-full ring-2 ring-white object-cover hover:ring-[#CB460E] transition-all duration-300 cursor-pointer"
                    />
                  ))}
                </div>
                <div className="text-white">
                  <p className="text-xs sm:text-sm md:text-base font-medium">
                    70k+ <span className="text-white/90">Clientes felices</span>
                  </p>
                  <div className="flex items-center ml-[10px] gap-0.4">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        viewBox="0 0 20 20"
                        className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 fill-yellow-400 pulse-element"
                      >
                        <path d="M10 15.27 16.18 19l-1.64-7.03L20 7.24l-7.19-.61L10 0 7.19 6.63 0 7.24l5.46 4.73L3.82 19z" />
                      </svg>
                    ))} 
                    <span className="ml-1">5</span>
                    <span className="ml-1 sm:ml-2 text-white/90 text-xs sm:text-sm md:text-base">/5</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <style jsx>{`
        .floating-element {
          will-change: transform;
        }
        
        .shimmer-overlay {
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        
        .group:hover .shimmer-overlay {
          opacity: 1;
        }
        
        .particle {
          position: absolute;
          pointer-events: none;
          z-index: 20;
        }
        
        .glitch-title:hover {
          animation: glitch 0.3s ease-in-out;
        }
        
        @keyframes glitch {
          0% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          50% { transform: translateX(5px); }
          75% { transform: translateX(-5px); }
          100% { transform: translateX(0); }
        }
        
        .stat-item {
          position: relative;
          overflow: hidden;
        }
        
        .stat-item::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0%;
          height: 2px;
          background: #CB460E;
          transition: width 0.3s ease;
        }
        
        .stat-item:hover::after {
          width: 100%;
        }
        
        .counter {
          font-variant-numeric: tabular-nums;
        }
      `}</style>
    </div>
  );
}