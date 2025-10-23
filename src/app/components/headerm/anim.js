// Menu sliding from right
export const menuSlide = {
    initial: { x: "calc(100% + 100px)" },
    enter: {
      x: 0,
      transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] }
    },
    exit: {
      x: "calc(100% + 100px)",
      transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] }
    }
  };
  
  // Staggered slide animation (useful for lists)
  export const slide = {
    initial: { x: 80, opacity: 0 },
    enter: i => ({
      x: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.05 * i }
    }),
    exit: i => ({
      x: 80,
      opacity: 0,
      transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.05 * i }
    })
  };
  
  // Scale animation for popups or modals
  export const scale = {
    open: {
      scale: 1,
      opacity: 1,
      transition: { duration: 0.3, ease: "easeOut" }
    },
    closed: {
      scale: 0,
      opacity: 0,
      transition: { duration: 0.4, ease: "easeIn" }
    }
  };
  