'use client';
import React, { useState, useEffect, useRef } from 'react';
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";

// Components
import Haeder from "../app/components/Haeder/page";
import Badey from "../app/components/Badey/page";
import Iptv from "./components/Iptv/page";
import MaxTV from "./components/Maxtv/page";
import IptvNbr from "./components/IptvNbr/page";
import Maxvi from "./components/Maxvi/page";
import Play from "./components/Play/page";
import Ara from "./components/Ara/page";
import Faq from "./components/Faq/page";
import From from "./components/From/page";
import Footer from "./components/Footer/page";
import Navber from "../app/components/Navber/page";

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Home() {
  const formRef = useRef(null);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedLang, setSelectedLang] = useState("en");
  const mainContainerRef = useRef(null);
  const downloadSectionRef = useRef(null);

  // Refs for sections
  const headerRef = useRef(null);
  const badeyRef = useRef(null);
  const iptvRef = useRef(null);
  const maxTVRef = useRef(null);
  const iptvNbrRef = useRef(null);
  const maxviRef = useRef(null);
  const playRef = useRef(null);
  const araRef = useRef(null);
  const faqRef = useRef(null);
  const fromRef = useRef(null);
  const footerRef = useRef(null);










  

  useEffect(() => {
    const initializeScroll = async () => {
      try {
        const LocomotiveScroll = (await import('locomotive-scroll')).default;
        const locomotiveScroll = new LocomotiveScroll();

        setTimeout(() => {
          setIsLoading(false);
          document.body.style.cursor = 'default';
          window.scrollTo(0, 0);
          initializeGSAPAnimations();
        }, 2000);
      } catch (error) {
        console.error('Error initializing Locomotive Scroll:', error);
        setIsLoading(false);
        initializeGSAPAnimations();
      }
    };

    initializeScroll();
  }, []);

  const initializeGSAPAnimations = () => {
    const ctx = gsap.context(() => {
      // Master timeline for coordinated animations
      const masterTL = gsap.timeline();

      // Header section animation
      gsap.fromTo(headerRef.current, 
        {
          opacity: 0,
          y: 100,
          scale: 0.9
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.5,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headerRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );

      //Download section animation with bounce
      const downloadTL = gsap.timeline({
        scrollTrigger: {
          trigger: downloadSectionRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      });

      downloadTL
        .fromTo(downloadSectionRef.current,
          {
            opacity: 0,
            scale: 0.8,
            y: 100
          },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 1.2,
            ease: "bounce.out"
          }
        )
        .fromTo(".stat-number",
          {
            innerText: 0,
            opacity: 0
          },
          {
            innerText: function(index) {
              return index === 0 ? 400 : 600;
            },
            opacity: 1,
            duration: 2.5,
            stagger: 0.5,
            ease: "power2.out",
            snap: { innerText: 1 }
          },
          "-=0.5"
        );

      // Badey section animation
      gsap.fromTo(badeyRef.current, 
        {
          opacity: 0,
          x: -100,
          rotationY: 15
        },
        {
          opacity: 1,
          x: 0,
          rotationY: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: badeyRef.current,
            start: "top 75%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // IPTV section animation
      gsap.fromTo(iptvRef.current, 
        {
          opacity: 0,
          y: 150,
          scale: 0.8
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.3,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: iptvRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // MaxTV section animation
      gsap.fromTo(maxTVRef.current, 
        {
          opacity: 0,
          x: 100,
          rotationY: -15
        },
        {
          opacity: 1,
          x: 0,
          rotationY: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: maxTVRef.current,
            start: "top 75%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // IPTV Numbers section animation
      gsap.fromTo(iptvNbrRef.current, 
        {
          opacity: 0,
          y: 120,
          scale: 0.85
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.4,
          ease: "elastic.out(1, 0.8)",
          scrollTrigger: {
            trigger: iptvNbrRef.current,
            start: "top 85%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Maxvi video section animation
      gsap.fromTo(maxviRef.current, 
        {
          opacity: 0,
          scale: 0.7,
          rotationX: 10
        },
        {
          opacity: 1,
          scale: 1,
          rotationX: 0,
          duration: 1.5,
          ease: "power3.out",
          scrollTrigger: {
            trigger: maxviRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Play section animation
      gsap.fromTo(playRef.current, 
        {
          opacity: 0,
          y: 100,
          rotationZ: -5
        },
        {
          opacity: 1,
          y: 0,
          rotationZ: 0,
          duration: 1.2,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: playRef.current,
            start: "top 85%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Ara section animation
      gsap.fromTo(araRef.current, 
        {
          opacity: 0,
          x: -80,
          scale: 0.9
        },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 1.3,
          ease: "power3.out",
          scrollTrigger: {
            trigger: araRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // FAQ section animation
      gsap.fromTo(faqRef.current, 
        {
          opacity: 0,
          y: 120,
          scale: 0.88
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.4,
          ease: "power3.out",
          scrollTrigger: {
            trigger: faqRef.current,
            start: "top 85%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Form section animation
      gsap.fromTo(fromRef.current, 
        {
          opacity: 0,
          x: 80,
          rotationY: 8
        },
        {
          opacity: 1,
          x: 0,
          rotationY: 0,
          duration: 1.3,
          ease: "power3.out",
          scrollTrigger: {
            trigger: fromRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Footer section animation
      gsap.fromTo(footerRef.current, 
        {
          opacity: 0,
          y: 100,
          scale: 0.95
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.5,
          ease: "power3.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 95%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Floating elements animation
      const floatingElements = gsap.utils.toArray(".floating-element");
      floatingElements.forEach((element, index) => {
        gsap.to(element, {
          y: -15,
          duration: 2 + Math.random() * 1,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: index * 0.3
        });
      });

      // Pulse animations
      const pulseElements = gsap.utils.toArray(".pulse-element");
      pulseElements.forEach((element, index) => {
        gsap.to(element, {
          scale: 1.1,
          duration: 1.5 + Math.random() * 0.5,
          repeat: -1,
          yoyo: true,
          ease: "power1.inOut",
          delay: index * 0.2
        });
      });

      // Text reveal animations
      const textReveals = gsap.utils.toArray(".text-reveal");
      textReveals.forEach((text) => {
        gsap.fromTo(text, 
          {
            opacity: 0,
            y: 30
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "back.out(1.7)",
            scrollTrigger: {
              trigger: text,
              start: "top 90%",
              end: "bottom 20%",
              toggleActions: "play none none reverse"
            }
          }
        );
      });

      // Shimmer effects
      const shimmers = gsap.utils.toArray(".shimmer-overlay");
      shimmers.forEach((shimmer) => {
        gsap.to(shimmer, {
          x: "100%",
          duration: 2 + Math.random() * 1,
          repeat: -1,
          ease: "none",
          delay: Math.random() * 2
        });
      });

      // Magnetic buttons
      const magneticButtons = gsap.utils.toArray(".magnetic-button");
      magneticButtons.forEach(button => {
        button.addEventListener("mousemove", (e) => {
          const rect = button.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          
          const centerX = rect.width / 2;
          const centerY = rect.height / 2;
          
          const moveX = (x - centerX) / 3;
          const moveY = (y - centerY) / 3;
          
          gsap.to(button, {
            x: moveX,
            y: moveY,
            duration: 0.3,
            ease: "power2.out"
          });
        });

        button.addEventListener("mouseleave", () => {
          gsap.to(button, {
            x: 0,
            y: 0,
            duration: 0.5,
            ease: "elastic.out(1, 0.5)"
          });
        });
      });

      // Counter animations
      const counters = gsap.utils.toArray(".counter");
      counters.forEach(counter => {
        const targetValue = parseInt(counter.getAttribute('data-target') || '100');
        gsap.fromTo(counter, 
          {
            innerText: 0
          },
          {
            innerText: targetValue,
            duration: 2.5,
            snap: { innerText: 1 },
            ease: "power2.out",
            scrollTrigger: {
              trigger: counter,
              start: "top 80%",
              end: "bottom 20%",
              toggleActions: "play none none reverse"
            }
          }
        );
      });

      // Parallax effects
      const parallaxElements = gsap.utils.toArray(".parallax-bg");
      parallaxElements.forEach(element => {
        gsap.to(element, {
          yPercent: -20,
          ease: "none",
          scrollTrigger: {
            trigger: element,
            start: "top bottom",
            end: "bottom top",
            scrub: 1
          }
        });
      });

      // Glitch effects for important titles
      const glitchTitles = gsap.utils.toArray(".glitch-title");
      glitchTitles.forEach(title => {
        ScrollTrigger.create({
          trigger: title,
          start: "top 70%",
          onEnter: () => {
            const glitchTL = gsap.timeline();
            glitchTL
              .to(title, {
                duration: 0.05,
                x: 8,
                color: "#ff00ff",
                ease: "power1.inOut"
              })
              .to(title, {
                duration: 0.05,
                x: -8,
                color: "#00ffff",
                ease: "power1.inOut"
              })
              .to(title, {
                duration: 0.05,
                x: 0,
                color: "",
                ease: "power1.inOut"
              });
          },
          once: true
        });
      });

      // Page load animation sequence
      const pageLoadTL = gsap.timeline();
      pageLoadTL
        .fromTo(".page-loader", 
          {
            opacity: 1,
            scale: 1
          },
          {
            opacity: 0,
            scale: 1.2,
            duration: 0.8,
            ease: "power2.inOut",
            delay: 0.5
          }
        )
        .to(".page-loader", {
          display: "none",
          duration: 0
        });

      // Scroll progress indicator
      const progressBar = document.createElement('div');
      progressBar.className = 'scroll-progress';
      progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(90deg, #CB460E, #ff6b35);
        z-index: 10000;
        pointer-events: none;
      `;
      document.body.appendChild(progressBar);

      // gsap.to(progressBar, {
      //   width: "100%",
      //   ease: "none",
      //   scrollTrigger: {
      //     trigger: document.body,
      //     start: "top top",
      //     end: "bottom bottom",
      //     scrub: 1.5
      //   }
      // });

    }, mainContainerRef);

    return () => ctx.revert();
  };



  return (
    <main ref={mainContainerRef} className="w-full min-h-screen bg-white overflow-x-hidden">
      {/* Loading Screen */}
     

      <div className="w-full min-h-screen bg-white">
        {/* Navigation */}
        <div ref={headerRef} className="w-full">
          <Navber selectedLang={selectedLang} setSelectedLang={setSelectedLang} />
        </div>

        {/* Sections with Refs */}
        <div ref={headerRef} className="w-full">
          <Haeder />
        </div>

        <div ref={badeyRef} className="w-full">
          <Badey />
        </div>

        <div ref={iptvRef} className="w-full">
          <Iptv />
        </div>

        <div ref={maxTVRef} className="w-full">
          <MaxTV />
        </div>

        <div ref={iptvNbrRef} className="w-full">
          <IptvNbr />
        </div>

        <div ref={maxviRef} className="w-full">
          <Maxvi />
        </div>

        <form id="contact-form" className="w-full">
          <div ref={playRef} className="w-full">
            <Play />
          </div>
        </form>

        <div ref={araRef} className="w-full">
          <Ara lang={selectedLang} />
        </div>

        <div ref={faqRef} className="w-full">
          <Faq />
        </div>

        {/* Download App Section */}
        <div ref={downloadSectionRef} className="w-full  px-4 lg:px-8 xl:px-16 2xl:px-24 py-8">
          <div className="max-w-7xl mx-auto">
            <div className="bg-[#ccfc7e] rounded-3xl p-8 lg:p-12 xl:p-16 hover:shadow-2xl transition-all duration-500 hover:scale-[1.02]">
              <div className="flex flex-col xl:flex-row items-center justify-between gap-12 xl:gap-16">
                {/* Text Content */}
                <div className="xl:w-1/2 text-center xl:text-left">
                  <h2 className="text-reveal font-bold text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl leading-tight lg:leading-tight xl:leading-tight mb-6 text-[#0c0c0c]">
                    Download APP MaxTv Now for Enhanced Project!
                  </h2>
                  <p className="text-reveal font-normal text-gray-600 text-lg lg:text-xl xl:text-2xl leading-relaxed lg:leading-relaxed">
                    Elevate your project management experience with SAP. Download the app now for seamless collaboration and productivity on the go.
                  </p>
                </div>

                {/* Stats and Download Button */}
                <div className="xl:w-1/2 flex flex-col items-center xl:items-end gap-8">
                  {/* Stats */}
                  <div className="flex items-center justify-center gap-12 lg:gap-16 xl:gap-20">
                    <div className="text-center">
                      <div className="flex items-center gap-3 lg:gap-4">
                        <img 
                          className="w-14 h-10 lg:w-16 lg:h-12 xl:w-20 xl:h-14" 
                          src="https://c.animaapp.com/mgskwdqsasbQOl/img/images-container.svg" 
                          alt="users icon"
                        />
                        <div className="font-bold text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl text-[#333333] stat-number">
                          400
                        </div>
                      </div>
                      <div className="font-medium text-base lg:text-lg xl:text-xl 2xl:text-2xl text-[#4c4c4c] mt-2">
                        Active Users
                      </div>
                    </div>

                    <div className="w-px h-12 lg:h-16 bg-[#666666]"></div>

                    <div className="text-center">
                      <div className="font-bold text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl text-[#333333] stat-number">
                        600
                      </div>
                      <div className="font-medium text-base lg:text-lg xl:text-xl 2xl:text-2xl text-[#4c4c4c] mt-2">
                        Downloads
                      </div>
                    </div>
                  </div>

                  {/* Download Button */}
                  <button className="magnetic-button w-full xl:w-auto rounded-xl lg:rounded-2xl px-8 lg:px-12 xl:px-16 py-4 lg:py-5 xl:py-6 shadow-2xl [background:radial-gradient(50%_50%_at_50%_-38%,rgba(86,86,86,1)_0%,rgba(38,38,38,1)_100%)] border-2 border-[#606060] text-white font-semibold text-lg lg:text-xl xl:text-2xl flex items-center justify-center gap-3 lg:gap-4 hover:opacity-90 transition-all duration-300 transform hover:scale-105 relative overflow-hidden group">
                    <span className="relative z-10">Download App</span>
                    <img 
                      className="w-6 h-6 lg:w-7 lg:h-7 xl:w-8 xl:h-8 relative z-10 group-hover:scale-110 transition-transform duration-300" 
                      src="https://c.animaapp.com/mgskwdqsasbQOl/img/icon---k5anqebh7wvvq4jjucmvgwtiena-svg.svg" 
                      alt="download icon"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 shimmer-overlay"></div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div ref={fromRef} className="w-full">
          <From />
        </div>

        <div ref={footerRef} className="w-full">
          <Footer />
        </div>
      </div>

      <style jsx>{`
        .scroll-progress {
          position: fixed;
          top: 0;
          left: 0;
          width: 0%;
          height: 4px;
          background: linear-gradient(90deg, #CB460E, #ff6b35, #CB460E);
          z-index: 10000;
          pointer-events: none;
        }
        
        .page-loader {
          position: fixed;
          inset: 0;
          background: white;
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .floating-element {
          will-change: transform;
        }
        
        .pulse-element {
          will-change: transform;
        }
        
        .shimmer-overlay {
          pointer-events: none;
        }
        
        .text-reveal {
          opacity: 0;
          transform: translateY(30px);
        }
        
        .parallax-bg {
          will-change: transform;
        }
        
        .magnetic-button {
          will-change: transform;
        }
        
        .counter {
          font-variant-numeric: tabular-nums;
        }

        /* Responsive breakpoints */
        @media (min-width: 1280px) {
          .container-responsive {
            max-width: 1280px;
          }
        }

        @media (min-width: 1536px) {
          .container-responsive {
            max-width: 1536px;
          }
        }

        /* Smooth scrolling */
        html {
          scroll-behavior: smooth;
        }

        /* Custom scrollbar for desktop */
        ::-webkit-scrollbar {
          width: 12px;
        }

        ::-webkit-scrollbar-track {
          background: #f1f1f1;
        }

        ::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, #CB460E, #ff6b35);
          border-radius: 6px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(180deg, #a8380c, #e05a2b);
        }
      `}</style>
    </main>
  );
}