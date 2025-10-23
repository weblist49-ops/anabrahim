"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import gsap from "gsap";

// ----- data
const navItems = [
  { title: "Inicio", href: "/" },
  { title: "Precios", href: "/precios" },
  { title: "Instalacion", href: "/instalacion" },
  { title: "Blog", href: "/blog" },
  { title: "Contact", href: "/contact" },
];

// ----- simple menu animation variants (framer-motion)
const menuSlide = {
  initial: { x: "100%", opacity: 0 },
  enter: { x: 0, opacity: 1, transition: { duration: 0.38, ease: "easeInOut" } },
  exit: { x: "100%", opacity: 0, transition: { duration: 0.28 } },
};

// ----- Nav Link component with GSAP animation
function NavLink({ data, isActive, setSelectedIndicator }) {
  const linkRef = useRef(null);

  const handleMouseEnter = () => {
    setSelectedIndicator(data.href);
    
    // GSAP animation on hover
    gsap.to(linkRef.current, {
      x: 10,
      duration: 0.3,
      ease: "power2.out"
    });
  };

  const handleMouseLeave = () => {
    gsap.to(linkRef.current, {
      x: 0,
      duration: 0.3,
      ease: "power2.out"
    });
  };

  return (
    <a
      ref={linkRef}
      href={data.href}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={(e) => {
        // Add click animation
        gsap.to(linkRef.current, {
          scale: 0.95,
          duration: 0.1,
          yoyo: true,
          repeat: 1
        });
      }}
      className={
        `block font-light no-underline transition-colors duration-300 ` +
        (isActive ? "text-amber-300" : "text-white hover:text-amber-300")
      }
      aria-current={isActive ? "page" : undefined}
    >
      <span className="select-none">{data.title}</span>
    </a>
  );
}

// ----- Curve SVG with GSAP animation
function Curve() {
  const curveRef = useRef(null);

  useEffect(() => {
    // Animate the curve on mount
    gsap.fromTo(curveRef.current, 
      {
        opacity: 0,
        scale: 0.8,
        rotation: -10
      },
      {
        opacity: 0.1,
        scale: 1,
        rotation: 0,
        duration: 1.2,
        ease: "elastic.out(1, 0.5)",
        delay: 0.5
      }
    );
  }, []);

  return (
    <svg
      ref={curveRef}
      aria-hidden
      className="absolute left-0 bottom-0 w-44 opacity-10 pointer-events-none"
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fill="#ffffff"
        d="M0 200 C 50 120, 150 120, 200 60 L200 200 Z"
      />
    </svg>
  );
}

// ----- Footer small with GSAP animation
function Footer() {
  const footerRef = useRef(null);

  useEffect(() => {
    // Animate footer on mount
    gsap.fromTo(footerRef.current,
      {
        y: 50,
        opacity: 0
      },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power2.out",
        delay: 0.8
      }
    );
  }, []);

  return (
    <footer ref={footerRef} className="text-sm text-gray-300">
      <div className="uppercase tracking-wider text-xs text-gray-400 mb-3">Max TV</div>
      <div className="text-xs">© {new Date().getFullYear()} Max TV — Todos los derechos</div>
    </footer>
  );
}

// ----- Animated Button Component
function AnimatedButton({ selected, setSelected }) {
  const buttonRef = useRef(null);

  const handleClick = () => {
    setSelected(!selected);
    
    // Button click animation
    gsap.to(buttonRef.current, {
      scale: 0.95,
      duration: 0.1,
      yoyo: true,
      repeat: 1
    });
  };

  return (
    <button
      ref={buttonRef}
      onClick={handleClick}
      className={`
        flex items-center justify-center gap-2
        w-[90px] h-[35px] sm:w-[80px] sm:h-[45px] md:w-[90px] md:h-[50px]
        rounded-full font-medium transition-all duration-300
        ${selected ? "bg-white text-white scale-105 shadow-lg" : "bg-white text-black border border-gray-300"}
      `}
    >
      {selected ? (
        <>
          <img src="America.svg" alt="icon" className="w-5 h-5" />
          <span className="text-black">EN</span>
        </>
      ) : (
        <>
          <img src="German.svg" alt="icon" className="w-5 h-5" />
          <span className="text-black">ES</span>
        </>
      )}
    </button>
  );
}

// ----- CTA Button with GSAP animation
function CTAButton() {
  const buttonRef = useRef(null);
  const dotRef = useRef(null);
  const textRef = useRef(null);
  const iconRef = useRef(null);

  useEffect(() => {
    // Stagger animation for button elements
    const tl = gsap.timeline({ delay: 1 });
    tl.fromTo(dotRef.current,
      { scale: 0, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.7)" }
    )
    .fromTo(textRef.current,
      { x: -20, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.4, ease: "power2.out" },
      "-=0.2"
    )
    .fromTo(iconRef.current,
      { scale: 0, rotation: -180 },
      { scale: 1, rotation: 0, duration: 0.4, ease: "back.out(1.7)" },
      "-=0.2"
    );
  }, []);

  const handleHover = () => {
    // Hover animation
    gsap.to(buttonRef.current, {
      scale: 1.05,
      duration: 0.3,
      ease: "power2.out"
    });
    
    // Pulse animation for the dot
    gsap.to(dotRef.current, {
      scale: 1.2,
      duration: 0.3,
      yoyo: true,
      repeat: 1
    });
  };

  const handleHoverExit = () => {
    gsap.to(buttonRef.current, {
      scale: 1,
      duration: 0.3,
      ease: "power2.out"
    });
  };

  return (
    <button
      ref={buttonRef}
      onMouseEnter={handleHover}
      onMouseLeave={handleHoverExit}
      className="
        flex items-center justify-between gap-2
        bg-white text-black
        w-[150px] h-[35px]
        sm:w-[180px] sm:h-[45px]
        md:w-[200px] md:h-[50px]
        rounded-full
        px-1 font-semibold
        hover:bg-[#f0f0f0] transition
      "
    >
      <span ref={dotRef} className="w-[10px] h-[10px] rounded-full bg-[#66FC75]"></span>
      <h1 ref={textRef} className="text-[10px] sm:text-base md:text-lg">Empezar ahora</h1>
      <span ref={iconRef} className="bg-black px-1 p-1 w-[30px] h-[30px] rounded-full">
        <svg width="20" height="20" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M16.0359 5.41115V13.6697C16.0359 13.8382 15.9689 13.9998 15.8498 14.1189C15.7307 14.2381 15.5691 14.305 15.4006 14.305C15.2321 14.305 15.0705 14.2381 14.9514 14.1189C14.8323 13.9998 14.7653 13.8382 14.7653 13.6697V6.94455L5.68567 16.025C5.56647 16.1442 5.40479 16.2112 5.23621 16.2112C5.06763 16.2112 4.90596 16.1442 4.78676 16.025C4.66755 15.9058 4.60059 15.7441 4.60059 15.5755C4.60059 15.407 4.66755 15.2453 4.78676 15.1261L13.8672 6.04643H7.14204C6.97355 6.04643 6.81197 5.9795 6.69283 5.86036C6.57369 5.74122 6.50676 5.57964 6.50676 5.41115C6.50676 5.24267 6.57369 5.08108 6.69283 4.96195C6.81197 4.84281 6.97355 4.77588 7.14204 4.77588H15.4006C15.5691 4.77588 15.7307 4.84281 15.8498 4.96195C15.9689 5.08108 16.0359 5.24267 16.0359 5.41115Z" fill="white"/>
        </svg> 
      </span>
    </button>
  );
}

// ----- Page / Menu component (default export)
export default function MenuPage() {
  const pathname = usePathname() || "/";
  const [selectedIndicator, setSelectedIndicator] = useState(pathname);
  const [selected, setSelected] = useState(false);
  const navRef = useRef(null);
  const headerRef = useRef(null);
  const navItemsRef = useRef([]);

  useEffect(() => {
    // Main menu entrance animation
    const tl = gsap.timeline();
    
    // Animate header
    tl.fromTo(headerRef.current,
      { y: -50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" }
    );
    
    // Stagger animation for nav items
    tl.fromTo(navItemsRef.current,
      { x: 50, opacity: 0 },
      { 
        x: 0, 
        opacity: 1, 
        duration: 0.5, 
        stagger: 0.1,
        ease: "power2.out"
      },
      "-=0.3"
    );

    // Cleanup function
    return () => {
      tl.kill();
    };
  }, []);

  // Function to add ref to nav items
  const addToRefs = (el) => {
    if (el && !navItemsRef.current.includes(el)) {
      navItemsRef.current.push(el);
    }
  };

  return (
    <motion.aside
      variants={menuSlide}
      initial="initial"
      animate="enter"
      exit="exit"
      className={
        "fixed right-0 top-0 h-screen bg-black text-white text-left transition-all z-40 " +
        "w-700px md:w-[45vh] sm:w-[80%]"
      }
    >
      <div className="box-border h-screen flex flex-col justify-between p-[100px] md:p-[60px] sm:p-[40px_25px]">
        {/* NAV */}
        <nav
          ref={navRef}
          onMouseLeave={() => setSelectedIndicator(pathname)}
          className="flex flex-col"
          aria-label="Main menu"
        >
          <div ref={headerRef} className="border-b border-[#1e1e1e] pb-10 mb-10">
            <p className="text-[12px] uppercase text-[#f0f0f0]">Max TV</p>
          </div>

          <div className="flex flex-col gap-3 sm:gap-2">
            {navItems.map((item, idx) => (
              <div key={idx} className="mb-3 sm:mb-2" ref={addToRefs}>
                <NavLink
                  data={{ ...item }}
                  isActive={selectedIndicator === item.href}
                  setSelectedIndicator={setSelectedIndicator}
                />
              </div>
            ))}
          </div>
        </nav>
        
        {/* Buttons section */}
        <div className="flex gap-1">
          <AnimatedButton selected={selected} setSelected={setSelected} />
          <CTAButton />
        </div>

        {/* Footer */}
        <Footer />
      </div>

      {/* decorative curve (kept outside content so it can overlap) */}
      <Curve />
    </motion.aside>
  );
}