'use client';

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextPlugin } from "gsap/TextPlugin";
import Faq from "../components/Faq/page";
import "./globals.css"
import Navbar from "../components/Navber/page";

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, TextPlugin);
}

export default function PageContact() {
  const mainContainerRef = useRef(null);
  const headerRef = useRef(null);
  const contactMethodsRef = useRef(null);
  const formRef = useRef(null);
  const downloadSectionRef = useRef(null);
  const footerRef = useRef(null);
  const logoRef = useRef(null);
  const heroTitleRef = useRef(null);
  const matxtvTextRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Master timeline for coordinated animations
      const masterTL = gsap.timeline();

      // Hero title typewriter effect
      const typewriterTL = gsap.timeline({
        scrollTrigger: {
          trigger: headerRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      });

      typewriterTL
        .fromTo(".hero-badge", 
          { 
            opacity: 0, 
            scale: 0,
            rotation: -180
          },
          { 
            opacity: 1, 
            scale: 1,
            rotation: 0,
            duration: 1,
            ease: "elastic.out(1, 0.8)"
          }
        )
        .fromTo(heroTitleRef.current,
          {
            text: "",
            opacity: 0
          },
          {
            text: "Get in Touch with Us",
            duration: 1.5,
            opacity: 1,
            ease: "power2.inOut",
            onUpdate: function() {
              // Add cursor effect during typing
              const cursor = document.createElement('span');
              cursor.className = 'typing-cursor';
              cursor.innerHTML = '|';
              heroTitleRef.current.appendChild(cursor);
            },
            onComplete: function() {
              // Remove cursor after typing
              const cursor = heroTitleRef.current.querySelector('.typing-cursor');
              if (cursor) cursor.remove();
            }
          },
          "-=0.5"
        )
        .fromTo(".hero-subtitle",
          {
            opacity: 0,
            y: 30
          },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out"
          },
          "-=0.3"
        );

      // MATXTV text animation with glitch effect
      const matxtvTL = gsap.timeline({
        scrollTrigger: {
          trigger: matxtvTextRef.current,
          start: "top 85%",
          end: "bottom 20%",
          toggleActions: "play none none reverse",
          onEnter: () => {
            // Glitch effect sequence
            gsap.to(matxtvTextRef.current, {
              duration: 0.1,
              x: 10,
              color: "#ff00ff",
              repeat: 3,
              yoyo: true,
              ease: "power1.inOut"
            });
            gsap.to(matxtvTextRef.current, {
              duration: 0.1,
              x: -10,
              color: "#00ffff",
              repeat: 3,
              yoyo: true,
              ease: "power1.inOut",
              delay: 0.3
            });
          }
        }
      });

      matxtvTL
        .fromTo(matxtvTextRef.current,
          {
            opacity: 0,
            scale: 0.3,
            rotationX: 90,
            textShadow: "0 0 20px rgba(255,255,255,0.8)"
          },
          {
            opacity: 1,
            scale: 1,
            rotationX: 0,
            duration: 2,
            ease: "back.out(1.7)",
            textShadow: "0 0 0px rgba(255,255,255,0)"
          }
        )
        .to(matxtvTextRef.current, {
          duration: 0.5,
          scale: 1.05,
          textShadow: "0 0 30px rgba(204,252,126,0.8)",
          repeat: 1,
          yoyo: true,
          ease: "power2.inOut"
        });

      // Contact cards animation with magnetic effect
      gsap.fromTo(".contact-card", 
        { 
          opacity: 0, 
          x: -100,
          scale: 0.8,
          rotationY: 45
        },
        { 
          opacity: 1, 
          x: 0,
          scale: 1,
          rotationY: 0,
          duration: 1.2,
          stagger: {
            each: 0.3,
            from: "start",
            grid: "auto"
          },
          ease: "power3.out",
          scrollTrigger: {
            trigger: contactMethodsRef.current,
            start: "top 70%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Form section animation with 3D perspective
      gsap.fromTo(formRef.current, 
        { 
          opacity: 0, 
          x: 200,
          rotationY: 15,
          perspective: 1000,
          transformStyle: "preserve-3d"
        },
        { 
          opacity: 1, 
          x: 0,
          rotationY: 0,
          duration: 1.5,
          ease: "power3.out",
          scrollTrigger: {
            trigger: formRef.current,
            start: "top 70%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Input fields wave animation
      gsap.fromTo(".form-input", 
        { 
          opacity: 0, 
          y: 50,
          scale: 0.9,
          rotationX: 45
        },
        { 
          opacity: 1, 
          y: 0,
          scale: 1,
          rotationX: 0,
          duration: 0.8,
          stagger: {
            each: 0.15,
            from: "start"
          },
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: formRef.current,
            start: "top 60%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Download section animation with bounce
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

      // Footer content animation with split text effect
      gsap.fromTo(".footer-content", 
        { 
          opacity: 0, 
          y: 100,
          rotationX: 10
        },
        { 
          opacity: 1, 
          y: 0,
          rotationX: 0,
          duration: 1.2,
          stagger: {
            each: 0.4,
            from: "start"
          },
          ease: "power3.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 85%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Enhanced logo animation with particle effect simulation
      const logoTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: logoRef.current,
          start: "top 90%",
          end: "bottom 20%",
          toggleActions: "play none none reverse",
          onEnter: () => {
            // Create particle explosion effect
            for (let i = 0; i < 20; i++) {
              const particle = document.createElement('div');
              particle.className = 'logo-particle';
              particle.style.cssText = `
                position: absolute;
                width: 4px;
                height: 4px;
                background: #ccfc7e;
                border-radius: 50%;
                pointer-events: none;
              `;
              logoRef.current.appendChild(particle);

              gsap.fromTo(particle,
                {
                  x: 0,
                  y: 0,
                  opacity: 1,
                  scale: 1
                },
                {
                  x: gsap.utils.random(-100, 100),
                  y: gsap.utils.random(-100, 100),
                  opacity: 0,
                  scale: 0,
                  duration: gsap.utils.random(1, 2),
                  ease: "power2.out",
                  onComplete: () => particle.remove()
                }
              );
            }
          }
        }
      });

      logoTimeline
        .fromTo(logoRef.current,
          {
            opacity: 0,
            scale: 0.1,
            rotation: 360,
            filter: "blur(20px)"
          },
          {
            opacity: 1,
            scale: 1,
            rotation: 0,
            filter: "blur(0px)",
            duration: 2,
            ease: "elastic.out(1, 0.5)"
          }
        )
        .to(logoRef.current, {
          duration: 0.3,
          scale: 1.1,
          color: "#ccfc7e",
          textShadow: "0 0 30px #ccfc7e",
          repeat: 3,
          yoyo: true,
          ease: "power1.inOut"
        });

      // Text reveal animations with character splitting
      gsap.utils.toArray(".text-reveal").forEach((text, index) => {
        const originalText = text.textContent;
        text.textContent = "";
        
        for (let i = 0; i < originalText.length; i++) {
          const char = document.createElement('span');
          char.className = 'char';
          char.textContent = originalText[i];
          char.style.display = 'inline-block';
          char.style.opacity = '0';
          char.style.transform = 'translateY(100%) rotateX(90deg)';
          text.appendChild(char);
        }

        gsap.to(text.querySelectorAll('.char'), {
          opacity: 1,
          y: 0,
          rotationX: 0,
          duration: 0.8,
          stagger: 0.03,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: text,
            start: "top 85%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        });
      });

      // Magnetic button effects
      const buttons = gsap.utils.toArray(".magnetic-button");
      buttons.forEach(button => {
        button.addEventListener("mouseenter", () => {
          gsap.to(button, {
            scale: 1.1,
            y: -5,
            duration: 0.3,
            ease: "power2.out"
          });
          
          // Create ripple effect
          const ripple = document.createElement('div');
          ripple.className = 'button-ripple';
          ripple.style.cssText = `
            position: absolute;
            width: 100%;
            height: 100%;
            background: radial-gradient(circle, rgba(204,252,126,0.3) 0%, transparent 70%);
            border-radius: inherit;
            top: 0;
            left: 0;
            pointer-events: none;
          `;
          button.appendChild(ripple);
          
          gsap.fromTo(ripple,
            { scale: 0, opacity: 1 },
            { scale: 2, opacity: 0, duration: 0.6, onComplete: () => ripple.remove() }
          );
        });

        button.addEventListener("mouseleave", () => {
          gsap.to(button, {
            scale: 1,
            y: 0,
            duration: 0.3,
            ease: "power2.out"
          });
        });
      });

      // Advanced card hover with 3D tilt
      const cards = gsap.utils.toArray(".hover-card-3d");
      cards.forEach(card => {
        card.addEventListener("mousemove", (e) => {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          
          const centerX = rect.width / 2;
          const centerY = rect.height / 2;
          
          const rotateX = (y - centerY) / 10;
          const rotateY = (centerX - x) / 10;
          
          gsap.to(card, {
            rotationX: rotateX,
            rotationY: rotateY,
            transformPerspective: 1000,
            duration: 0.5,
            ease: "power2.out"
          });
        });

        card.addEventListener("mouseleave", () => {
          gsap.to(card, {
            rotationX: 0,
            rotationY: 0,
            duration: 0.5,
            ease: "power2.out"
          });
        });
      });

      // Parallax background with depth
      gsap.to(".background-image", {
        yPercent: -30,
        ease: "none",
        scrollTrigger: {
          trigger: mainContainerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.5
        }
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
        background: linear-gradient(90deg, #ccfc7e, #00ffff);
        z-index: 10000;
        pointer-events: none;
      `;
      document.body.appendChild(progressBar);

      gsap.to(progressBar, {
        width: "100%",
        ease: "none",
        scrollTrigger: {
          trigger: document.body,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.5
        }
      });

    }, mainContainerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={mainContainerRef}>
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta charSet="utf-8" />
      <link rel="stylesheet" href="globals.css" />
      
      <div className="bg-white overflow-hidden w-full min-w-[320px] min-h-screen relative">
        {/* Background with parallax */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
          <img 
            className="w-full h-full object-cover background-image" 
            src="https://c.animaapp.com/mgskwdqsasbQOl/img/background.svg" 
            alt="background"
          />
        </div>
        
        <Navbar />

        {/* Main Content */}
        <div className="relative px-4 py-8 md:py-16 max-w-7xl mx-auto">
          {/* Header Section */}
          <div ref={headerRef} className="text-center mb-12">
            <div className="hero-badge bg-[#f8faf5] rounded-[15px] px-4 py-2 inline-block mb-4">
              <div className="[font-family:'Roboto_Mono',Helvetica] font-bold text-[#0f0f0f] text-[11px] tracking-[1.54px]">
                CONTACT US
              </div>
            </div>

            <h1 ref={heroTitleRef} className="font-bold text-3xl md:text-4xl lg:text-[40px] leading-tight mb-4 [font-family:'Inter',Helvetica] text-[#0c0c0c] typing-container">
              {/* Text will be populated by GSAP */}
            </h1>

            <p className="hero-subtitle [font-family:'Inter',Helvetica] font-medium text-[#606060] text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
              Reach out to us for inquiries, support, or partnership opportunities. We're here to assist you!
            </p>
          </div>

          {/* Contact Methods & Form Container */}
          <div className="flex flex-col lg:flex-row gap-8 mb-12">
            {/* Contact Methods */}
            <div ref={contactMethodsRef} className="lg:w-1/2">
              <div className="space-y-4">
                {/* Email Card */}
                <div className="bg-white rounded-2xl p-6 border border-[#e6e9ee] flex items-start hover-card-3d contact-card transform-style-3d">
                  <img 
                    className="w-12 h-12 mr-4 flex-shrink-0" 
                    src="https://c.animaapp.com/mgskwdqsasbQOl/img/icon-container.svg" 
                    alt="email icon"
                  />
                  
                  <div className="flex-1">
                    <p className="[font-family:'Inter',Helvetica] font-normal text-transparent text-base leading-6">
                      <span className="text-[#666666]">You can email us here<br /></span>
                      <span className="font-medium text-neutral-800">contact@maxtv.es</span>
                    </p>
                  </div>
                  <img 
                    className="w-8 h-8 ml-2 flex-shrink-0" 
                    src="https://c.animaapp.com/mgskwdqsasbQOl/img/icon-container-1.svg" 
                    alt="action icon"
                  />
                </div>

                {/* Phone Card */}
                <div className="bg-white rounded-2xl p-6 border border-[#e6e9ee] flex items-start hover-card-3d contact-card transform-style-3d">
                  <img 
                    className="w-12 h-12 mr-4 flex-shrink-0" 
                    src="https://c.animaapp.com/mgskwdqsasbQOl/img/icon-container-3.svg" 
                    alt="phone icon"
                  />
                  <div className="flex-1">
                    <p className="[font-family:'Inter',Helvetica] font-normal text-transparent text-base leading-6">
                      <span className="text-[#666666]">Or give us a call<br /></span>
                      <span className="font-medium text-neutral-800">+212 633674921</span>
                    </p>
                  </div>
                  <img 
                    className="w-8 h-8 ml-2 flex-shrink-0" 
                    src="https://c.animaapp.com/mgskwdqsasbQOl/img/icon-container-1.svg" 
                    alt="action icon"
                  />
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div ref={formRef} className="lg:w-1/2">
              <div className="bg-white rounded-[20px] p-6 md:p-8 border border-[#e6e9ee] hover-card-3d transform-style-3d">
                <div className="mb-8">
                  <h3 className="text-reveal [font-family:'Inter',Helvetica] font-medium text-neutral-800 text-xl md:text-lg mb-2">
                    Send Us a Message
                  </h3>
                  <p className="text-reveal [font-family:'Inter',Helvetica] font-normal text-[#666666] text-sm md:text-[17px] leading-relaxed">
                    Use our convenient contact form to reach out with questions, feedback, or collaboration inquiries.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="bg-[#f8f9fa] rounded-lg overflow-hidden border border-[#e6e9ee] ">
                    <input 
                      className="w-full h-12 px-4 bg-transparent [font-family:'Inter',Helvetica] font-medium text-[#666666] text-base border-none outline-none"
                      placeholder="Enter your name" 
                      type="text" 
                    />
                  </div>

                  <div className="bg-[#f8f9fa] rounded-lg overflow-hidden border border-[#e6e9ee] ">
                    <input 
                      className="w-full h-12 px-4 bg-transparent [font-family:'Inter',Helvetica] font-medium text-[#666666] text-base border-none outline-none"
                      placeholder="Enter your email" 
                      type="email" 
                    />
                  </div>

                  <div className="bg-[#f8f9fa] rounded-lg overflow-hidden border border-[#e6e9ee] min-h-[126px] ">
                    <textarea 
                      className="w-full h-full min-h-[126px] p-4 bg-transparent [font-family:'Inter',Helvetica] font-medium text-[#666666] text-base border-none outline-none resize-none"
                      placeholder="Enter your message"
                    ></textarea>
                  </div>

                  <button className="magnetic-button w-full md:w-auto bg-neutral-800 text-white rounded-[100px] px-8 py-3 [font-family:'Instrument_Sans',Helvetica] font-medium text-base border border-[#606060] hover:bg-neutral-700 transition-colors relative overflow-hidden">
                    Submit
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div>
        <Faq/>
      </div>

      {/* Download App Section */}

      
      <div ref={downloadSectionRef} className="bg-white w-full p-[10px] px-4 md:px-[150px]">
        <div className="bg-[#ccfc7e] rounded-3xl p-6 md:p-8 mb-8 hover-card-3d transform-style-3d">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="lg:w-1/2 text-center lg:text-left">
              <h2 className="text-reveal font-semibold text-2xl md:text-3xl lg:text-[34px] leading-tight mb-4 [font-family:'Inter',Helvetica] text-[#0c0c0c]">
                Download APP MaxTv Now for Enhanced Project!
              </h2>
              <p className="text-reveal [font-family:'Instrument_Sans',Helvetica] font-normal text-[#666666] text-base md:text-lg leading-relaxed">
                Elevate your project management experience with SAP. Download the app now for seamless collaboration and productivity on the go.
              </p>
            </div>

            <div className="lg:w-1/2 flex flex-col items-center lg:items-end gap-6">
              {/* Stats */}
              <div className="flex items-center justify-center gap-6 md:gap-8">
                <div className="text-center">
                  <div className="flex items-center gap-2">
                    <img 
                      className="w-12 h-8" 
                      src="https://c.animaapp.com/mgskwdqsasbQOl/img/images-container.svg" 
                      alt="users icon"
                    />
                    <div className="[font-family:'false-Normal',Helvetica] font-normal text-[#333333] text-2xl md:text-[28px] stat-number">
                      0
                    </div>
                  </div>
                  <div className="[font-family:'Instrument_Sans',Helvetica] font-normal text-[#4c4c4c] text-sm md:text-base">
                    Active Users
                  </div>
                </div>

                <div className="w-px h-8 bg-[#666666]"></div>

                <div className="text-center">
                  <div className="[font-family:'false-Normal',Helvetica] font-normal text-[#333333] text-2xl md:text-[28px] stat-number">
                    0
                  </div>
                  <div className="[font-family:'Instrument_Sans',Helvetica] font-normal text-[#4c4c4c] text-sm md:text-base">
                    Downloads
                  </div>
                </div>
              </div>

              {/* Download Button */}
              <button className="magnetic-button w-full md:w-auto rounded-[10px] px-6 py-4 shadow-lg [background:radial-gradient(50%_50%_at_50%_-38%,rgba(86,86,86,1)_0%,rgba(38,38,38,1)_100%)] border border-[#606060] text-white [font-family:'Instrument_Sans',Helvetica] font-medium text-base flex items-center justify-center gap-2 hover:opacity-90 transition-opacity relative overflow-hidden">
                Download App
                <img 
                  className="w-5 h-5" 
                  src="https://c.animaapp.com/mgskwdqsasbQOl/img/icon---k5anqebh7wvvq4jjucmvgwtiena-svg.svg" 
                  alt="download icon"
                />
              </button>
            </div>
          </div>
        </div>
      </div>

      <footer ref={footerRef} className="bg-neutral-100 pt-20 pb-10 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
            <div className="footer-content">
              <h3 className="text-reveal text-3xl font-medium mb-8">
                Buscas entretenimiento sin límites, con canales premium y soporte inmediato?
              </h3>
              <p className="text-reveal text-3xl font-medium mb-12">
                En MaxTV, estamos aquí para ayudarte a disfrutar más y pagar menos.
              </p>
              
              <div className="flex items-center gap-4 hover-card-3d transform-style-3d">
                <div className="w-10 h-10 rounded-full bg-cover bg-center" style={{backgroundImage: 'url(https://c.animaapp.com/mgs83hol3fRmg1/img/image---b9rhzpbklxbm2bljru0agcinwsg-jpg.png)'}}></div>
                <div>
                  <h4 className="text-base font-medium">George Stern</h4>
                  <p className="text-sm opacity-60">Client Success Manager</p>
                </div>
              </div>
            </div>
            
            <div className="footer-content">
              <h3 className="text-reveal text-4xl font-normal mb-10">hoja informativa</h3>
              
              <div className="space-y-8 mb-10">
                <div className="">
                  <div className="border-b border-black border-opacity-20 pb-2">
                    <input 
                      type="text" 
                      placeholder="Su nombre *" 
                      className="w-full bg-transparent outline-none text-lg"
                    />
                  </div>
                </div>
                
                <div className="">
                  <div className="border-b border-black border-opacity-20 pb-2">
                    <input 
                      type="email" 
                      placeholder="Email *" 
                      className="w-full bg-transparent outline-none text-lg"
                    />
                  </div>
                </div>
                
                <button className="magnetic-button bg-[#090909] text-white rounded-full px-6 py-2 flex items-center gap-2 relative overflow-hidden">
                  <span>Suscribir</span>
                  <div className="flex">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                    <div className="w-2 h-2 bg-white rounded-full -ml-1"></div>
                  </div>
                </button>
              </div>
              
              <p className="text-reveal text-base opacity-60 max-w-md">
                Suscríbete para recibir nuestras últimas novedades, actualizaciones y promociones especiales.
              </p>
            </div>
          </div>
        </div>

        <div ref={logoRef} className="flex items-center justify-center mt-12 relative">
          <h1  className="text-[60px] sm:text-[120px] md:text-[200px] lg:text-[280px] xl:text-[350px] font-bold text-black leading-none glitch-text">
            MAXTV
            <span className="text-[40px] sm:text-[80px] md:text-[150px] lg:text-[200px] xl:text-[240px]">®</span>
          </h1>
        </div>
      </footer>

      <div className="flex flex-col md:flex-row items-center justify-between gap-6 w-full px-6 md:px-12 lg:px-20 h-auto md:h-[112px] bg-black py-6">
        <p className="text-[#FFFFFF]/50  text-[12px] md:text-[14px] text-center md:text-left">
          © 2025 MaxTv® Pro. All rights reserved.
        </p>

        <div className="flex gap-4">
          <p className="magnetic-button text-white text-[13px] md:text-[15px] cursor-pointer">Privacy Policy</p>
          <p className="magnetic-button text-white text-[13px] md:text-[15px] cursor-pointer">Terms of Use</p>
        </div>

        <div className="magnetic-button flex items-center gap-2">
          <span className="text-white/50 text-[12px] md:text-[13px]">Created by</span>
          <img src="../webtrix.svg" alt="Webtrix Logo" className="h-4" />
          <span className="text-white text-[12px] md:text-[13px] font-medium">Webtrix</span>
        </div>
      </div>

      <style jsx>{`
        .transform-style-3d {
          transform-style: preserve-3d;
        }
        
        .typing-container {
          min-height: 1.2em;
        }
        
        .typing-cursor {
          animation: blink 1s infinite;
          color: #ccfc7e;
        }
        
        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }
        
        .glitch-text {
          position: relative;
        }
        
        .glitch-text::before,
        .glitch-text::after {
          content: attr(data-text);
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
        }
        
        .glitch-text::before {
          left: 2px;
          text-shadow: -1px 0 #ff00ff;
          clip: rect(24px, 550px, 90px, 0);
          animation: glitch-anim 5s infinite linear alternate-reverse;
        }
        
        .glitch-text::after {
          left: -2px;
          text-shadow: -1px 0 #00ffff;
          clip: rect(85px, 550px, 140px, 0);
          animation: glitch-anim2 5s infinite linear alternate-reverse;
        }
        
        @keyframes glitch-anim {
          0% { clip: rect(42px, 9999px, 44px, 0); }
          5% { clip: rect(12px, 9999px, 59px, 0); }
          10% { clip: rect(48px, 9999px, 29px, 0); }
          15% { clip: rect(42px, 9999px, 73px, 0); }
          20% { clip: rect(63px, 9999px, 27px, 0); }
          25% { clip: rect(34px, 9999px, 55px, 0); }
          30% { clip: rect(86px, 9999px, 73px, 0); }
          35% { clip: rect(20px, 9999px, 20px, 0); }
          40% { clip: rect(26px, 9999px, 60px, 0); }
          45% { clip: rect(25px, 9999px, 66px, 0); }
          50% { clip: rect(57px, 9999px, 98px, 0); }
          55% { clip: rect(5px, 9999px, 46px, 0); }
          60% { clip: rect(82px, 9999px, 31px, 0); }
          65% { clip: rect(54px, 9999px, 27px, 0); }
          70% { clip: rect(28px, 9999px, 99px, 0); }
          75% { clip: rect(45px, 9999px, 69px, 0); }
          80% { clip: rect(23px, 9999px, 85px, 0); }
          85% { clip: rect(54px, 9999px, 84px, 0); }
          90% { clip: rect(45px, 9999px, 47px, 0); }
          95% { clip: rect(37px, 9999px, 20px, 0); }
          100% { clip: rect(4px, 9999px, 91px, 0); }
        }
        
        @keyframes glitch-anim2 {
          0% { clip: rect(65px, 9999px, 100px, 0); }
          5% { clip: rect(52px, 9999px, 74px, 0); }
          10% { clip: rect(79px, 9999px, 85px, 0); }
          15% { clip: rect(75px, 9999px, 5px, 0); }
          20% { clip: rect(67px, 9999px, 61px, 0); }
          25% { clip: rect(14px, 9999px, 79px, 0); }
          30% { clip: rect(1px, 9999px, 66px, 0); }
          35% { clip: rect(86px, 9999px, 30px, 0); }
          40% { clip: rect(23px, 9999px, 98px, 0); }
          45% { clip: rect(85px, 9999px, 72px, 0); }
          50% { clip: rect(71px, 9999px, 75px, 0); }
          55% { clip: rect(2px, 9999px, 48px, 0); }
          60% { clip: rect(30px, 9999px, 16px, 0); }
          65% { clip: rect(59px, 9999px, 50px, 0); }
          70% { clip: rect(41px, 9999px, 62px, 0); }
          75% { clip: rect(2px, 9999px, 82px, 0); }
          80% { clip: rect(47px, 9999px, 73px, 0); }
          85% { clip: rect(3px, 9999px, 27px, 0); }
          90% { clip: rect(26px, 9999px, 55px, 0); }
          95% { clip: rect(42px, 9999px, 97px, 0); }
          100% { clip: rect(38px, 9999px, 49px, 0); }
        }
        
        .char {
          display: inline-block;
        }
        
        .button-ripple {
          position: absolute;
          border-radius: inherit;
          pointer-events: none;
        }
        
        .logo-particle {
          position: absolute;
          pointer-events: none;
        }
      `}</style>
    </div>
  );
}