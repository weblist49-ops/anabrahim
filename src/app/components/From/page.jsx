"use client";
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, SplitText);
}

export default function From() {
  const componentRef = useRef(null);
  const formRef = useRef(null);
  const rightTextRef = useRef(null);
  const titleRef = useRef(null);
  const descriptionRef = useRef(null);
  const featuresRef = useRef(null);
  const whatsappCardRef = useRef(null);
  const movingLineRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Moving line animation
      gsap.to(movingLineRef.current, {
        scaleX: 1,
        duration: 2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: componentRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      });

      // Form animation - slide in from left with 3D effect
      gsap.fromTo(formRef.current, 
        {
          x: -100,
          opacity: 0,
          rotationY: -30,
          scale: 0.9
        },
        {
          x: 0,
          opacity: 1,
          rotationY: 0,
          scale: 1,
          duration: 1.5,
          ease: "power3.out",
          scrollTrigger: {
            trigger: formRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Right text section animation - slide in from right
      gsap.fromTo(rightTextRef.current,
        {
          x: 100,
          opacity: 0,
          rotationY: 30
        },
        {
          x: 0,
          opacity: 1,
          rotationY: 0,
          duration: 1.5,
          ease: "power3.out",
          scrollTrigger: {
            trigger: rightTextRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Title split text animation
      const splitTitle = new SplitText(titleRef.current, { 
        type: "lines,words", 
        linesClass: "lineChild" 
      });
      
      gsap.from(splitTitle.words, {
        opacity: 0,
        y: 100,
        rotationX: -90,
        duration: 1.2,
        stagger: 0.05,
        ease: "power3.out",
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 85%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      });

      // Description animation
      gsap.fromTo(descriptionRef.current,
        {
          opacity: 0,
          y: 50,
          scale: 0.95
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1,
          delay: 0.5,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: descriptionRef.current,
            start: "top 85%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Features animation - stagger
      gsap.fromTo(featuresRef.current?.children,
        {
          opacity: 0,
          y: 30,
          scale: 0.8
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: "elastic.out(1, 0.5)",
          scrollTrigger: {
            trigger: featuresRef.current,
            start: "top 85%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // WhatsApp card animation - scale and bounce
      gsap.fromTo(whatsappCardRef.current,
        {
          opacity: 0,
          y: 60,
          scale: 0.5,
          rotation: -10
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          rotation: 0,
          duration: 1.2,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: whatsappCardRef.current,
            start: "top 85%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Input field animations on focus
      const inputs = formRef.current?.querySelectorAll('input, textarea');
      inputs?.forEach(input => {
        input.addEventListener('focus', () => {
          gsap.to(input, {
            scale: 1.02,
            y: -2,
            duration: 0.3,
            ease: "power2.out",
            boxShadow: "0 10px 30px rgba(0,0,0,0.1)"
          });
        });

        input.addEventListener('blur', () => {
          gsap.to(input, {
            scale: 1,
            y: 0,
            duration: 0.3,
            ease: "power2.out",
            boxShadow: "none"
          });
        });
      });

      // Button hover animations
      const submitButton = formRef.current?.querySelector('button');
      if (submitButton) {
        submitButton.addEventListener('mouseenter', () => {
          gsap.to(submitButton, {
            scale: 1.05,
            y: -2,
            duration: 0.3,
            ease: "power2.out"
          });
        });

        submitButton.addEventListener('mouseleave', () => {
          gsap.to(submitButton, {
            scale: 1,
            y: 0,
            duration: 0.3,
            ease: "power2.out"
          });
        });

        // Button click animation
        submitButton.addEventListener('click', (e) => {
          e.preventDefault();
          const tl = gsap.timeline();
          tl
            .to(submitButton, {
              scale: 0.95,
              duration: 0.1,
              ease: "power2.in"
            })
            .to(submitButton, {
              scale: 1.05,
              duration: 0.3,
              ease: "elastic.out(1, 0.5)"
            })
            .to(submitButton, {
              scale: 1,
              duration: 0.2,
              ease: "power2.out"
            });
        });
      }

      // WhatsApp button animation
      const whatsappButton = whatsappCardRef.current?.querySelector('button');
      if (whatsappButton) {
        // Pulse animation for the green dot
        gsap.to(whatsappButton.querySelector('.pulse-dot'), {
          scale: 1.5,
          opacity: 0.5,
          duration: 1,
          repeat: -1,
          yoyo: true,
          ease: "power2.inOut"
        });

        whatsappButton.addEventListener('mouseenter', () => {
          gsap.to(whatsappButton, {
            scale: 1.05,
            y: -2,
            duration: 0.3,
            ease: "power2.out"
          });
        });

        whatsappButton.addEventListener('mouseleave', () => {
          gsap.to(whatsappButton, {
            scale: 1,
            y: 0,
            duration: 0.3,
            ease: "power2.out"
          });
        });
      }

      // Magnetic effect for form container
      formRef.current?.addEventListener('mousemove', (e) => {
        const rect = formRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const moveX = (x - centerX) * 0.02;
        const moveY = (y - centerY) * 0.02;
        
        gsap.to(formRef.current, {
          x: moveX,
          y: moveY,
          rotationY: moveX * 0.5,
          rotationX: -moveY * 0.5,
          duration: 1,
          ease: "power2.out"
        });
      });
      
      formRef.current?.addEventListener('mouseleave', () => {
        gsap.to(formRef.current, {
          x: 0,
          y: 0,
          rotationY: 0,
          rotationX: 0,
          duration: 1,
          ease: "elastic.out(1, 0.5)"
        });
      });

      // Scroll progress animation for the entire component
      ScrollTrigger.create({
        trigger: componentRef.current,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          // Parallax effect for background elements
          gsap.to(formRef.current, {
            y: self.progress * 50,
            duration: 0.1,
            ease: "none"
          });
          
          gsap.to(rightTextRef.current, {
            y: -self.progress * 30,
            duration: 0.1,
            ease: "none"
          });
        }
      });

    }, componentRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={componentRef} className="w-full min-h-screen bg-black px-6 py-12 md:px-20 lg:px-40 overflow-hidden">
      {/* Moving Line */}
      <div 
        ref={movingLineRef}
        className="absolute top-20 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-white to-transparent scale-x-0 origin-left transform-gpu"
        style={{
          transform: 'scaleX(0)',
          background: 'linear-gradient(90deg, transparent, #ffffff, transparent)'
        }}
      />
      
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-32 relative">
        {/* form */}
        <div 
          ref={formRef}
          className="bg-white w-full max-w-md rounded-2xl p-6 transform-gpu hover:shadow-2xl transition-all duration-300"
          style={{
            transformStyle: 'preserve-3d',
            perspective: '1000px'
          }}
        >
          <div className="space-y-6">
            {/* text */}
            <div className="space-y-3">
              <h1 className="text-[20px] text-black font-bold">MaxTv® </h1>
              <h1 className="text-[26px] md:text-[38px] text-black font-bold">
                Tienes algo en mente?
              </h1>
            </div>

            {/* inputs */}
            <div className="space-y-4">
              <div>
                <h1 className="text-[12px] text-black mb-2">Su nombre*</h1>
                <input
                  className="bg-[#F5F5F5] rounded-lg w-full h-[48px] md:h-[58px] px-3 border border-transparent focus:border-black transition-all duration-300 outline-none transform-gpu"
                  type="text"
                />
              </div>

              <div>
                <h1 className="text-[12px] text-black mb-2">E-mail*</h1>
                <input
                  className="bg-[#F5F5F5] rounded-lg w-full h-[48px] md:h-[58px] px-3 border border-transparent focus:border-black transition-all duration-300 outline-none transform-gpu"
                  type="text"
                />
              </div>

              <div>
                <h1 className="text-[12px] text-black mb-2">Mensaje</h1>
                <textarea
                  className="bg-[#F5F5F5] rounded-lg w-full h-[120px] p-3 resize-none border border-transparent focus:border-black transition-all duration-300 outline-none transform-gpu"
                />
              </div>

              <div className="space-y-4 mt-6">
                <button className="w-full h-[48px] md:h-[58px] bg-black text-white rounded-full text-[16px] md:text-[18px] transform-gpu hover:bg-gray-900 transition-colors duration-300">
                  Enviar un mensaje
                </button>

                <p className="text-[#0A0A0A]/50 text-[12px] text-center">
                  By submitting, you agree to our{" "}
                  <span className="text-black cursor-pointer hover:underline">Terms</span> and{" "}
                  <span className="text-black cursor-pointer hover:underline">Privacy Policy</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* right text */}
        <div ref={rightTextRef} className="flex-1 space-y-16 transform-gpu">
          <div>
            <h1 
              ref={titleRef}
              className="text-white text-[48px] sm:text-[72px] md:text-[100px] lg:text-[144px] font-bold leading-none"
            >
              Hablemos
            </h1>
            <p 
              ref={descriptionRef}
              className="text-white text-[16px] md:text-[24px] lg:text-[30px] mt-4"
            >
              Cuéntanos lo que necesitas — ya sea soporte, suscripción o
              cualquier duda.
            </p>
          </div>

          <div ref={featuresRef} className="flex flex-col sm:flex-row gap-6">
            <div className="flex items-center gap-2 transform-gpu hover:scale-105 transition-transform duration-300">
              <img className="w-6 h-6" src="m1.svg" alt="Fast response icon" />
              <h1 className="text-white text-[16px] md:text-[18px]">
                Respuesta rápida
              </h1>
            </div>

            <div className="flex items-center gap-2 transform-gpu hover:scale-105 transition-transform duration-300">
              <img className="w-6 h-6" src="m2.svg" alt="Support icon" />
              <h1 className="text-white text-[16px] md:text-[18px]">
                Soporte 24/7
              </h1>
            </div>
          </div>

          {/* whatsapp card */}
          <div 
            ref={whatsappCardRef}
            className="flex flex-col sm:flex-row gap-0 items-center sm:items-stretch transform-gpu hover:scale-105 transition-transform duration-300"
          >
            <div className="w-[100px] sm:w-[125px] h-[100px] sm:h-[160px] bg-white rounded-2xl flex items-center justify-center">
              <img className="w-2/3 h-2/3" src="wht.svg" alt="WhatsApp" />
            </div>
            <a href="https://wa.me/212633674921" className="flex-1">
              <div className="bg-white p-4 rounded-2xl h-full">
                <div className="space-y-2">
                  <h1 className="text-black text-[14px] font-bold">
                    Mensaje whatsapp
                  </h1>
                  <p className="text-[#090909] text-[12px]">en MaxTv®</p>
                  <h1 className="text-[18px] md:text-[22px] text-black font-bold">
                    Suscríbete ahora
                  </h1>
                  <div>
                    <button className="flex items-center justify-center gap-2 bg-black w-full sm:w-[171px] h-[36px] text-white text-[12px] rounded-full hover:bg-gray-900 transition-colors duration-300 transform-gpu">
                      <span>Preguntar directamente</span>
                      <span className="pulse-dot bg-[#5CF979] w-[8px] h-[8px] rounded-full"></span>
                    </button>
                  </div>
                </div>
              </div>
            </a>
          </div>
        </div>
      </div>

      <h1 className="text-[12px] md:text-[14px] text-[#FFFFFF]/60 mt-10">
        © 2025 MaxTv® Pro
      </h1>
    </div>
  );
}