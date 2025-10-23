"use client";
import React, { useState, useEffect, useRef } from 'react';
import Navbar from '../components/Navber/page';
import Faq from '../components/Faq/page';
import "./globals.css";
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import { SplitText } from 'gsap/SplitText';

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);
}

const BlogPage = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const mainWrapperRef = useRef(null);
  const contentRef = useRef(null);
  
  // Refs for sections
  const heroRef = useRef(null);
  const categoriesRef = useRef(null);
  const blogGridRef = useRef(null);
  const paginationRef = useRef(null);
  const footerRef = useRef(null);
  const faqRef = useRef(null);
  
  // Refs for individual elements
  const heroBadgeRef = useRef(null);
  const heroTitleRef = useRef(null);
  const heroDescRef = useRef(null);
  const searchBarRef = useRef(null);
  const categoryButtonsRef = useRef([]);
  const blogCardsRef = useRef([]);
  const paginationButtonsRef = useRef([]);
  const footerTitleRef = useRef(null);
  const footerFormRef = useRef(null);
  const logoRef = useRef(null);

  const categories = [
    { id: 'all', label: 'All' },
    { id: 'films', label: 'Films' },
    { id: 'series', label: 'Séries' },
    { id: 'sports', label: 'Sports' },
    { id: 'legalite', label: 'Légalité' },
    { id: 'films2025', label: 'Films 2025' },
  ];

  const blogPosts = [
    {
      id: 1,
      title: 'Optimizing Workflow Processes for Maximum Efficiency',
      description: 'Understand the importance of optimizing workflow processes to enhance efficiency. Learn techniques f…',
      author: 'Joel Keneley',
      readTime: '4 Min Read',
      image: 'https://c.animaapp.com/mgs83hol3fRmg1/img/image-1051.png',
      authorImage: 'https://c.animaapp.com/mgs83hol3fRmg1/img/profile-image---jug2ztc8tztnwz7r1xrsodoguc-png.png'
    },
    {
      id: 2,
      title: 'Best Practices for Effective Project Documentation',
      description: 'Dive into the importance of maintaining thorough project documentation. Learn best practices for…',
      author: 'Sarah Devis',
      readTime: '10 Min Read',
      image: 'https://c.animaapp.com/mgs83hol3fRmg1/img/image-1052.png',
      authorImage: 'https://c.animaapp.com/mgs83hol3fRmg1/img/profile-image---jugsf7keraprvu0v26xmp9gjbu-png.png'
    },
    {
      id: 3,
      title: 'Managing Stakeholder Expectations for Project Success',
      description: 'Understand the importance of stakeholder management in project planning. Learn strategies f…',
      author: 'Micheal Smith',
      readTime: '14 Min Read',
      image: 'https://c.animaapp.com/mgs83hol3fRmg1/img/image---5e832dvljsqmefb6m0mzdugeo-jpg.png',
      authorImage: 'https://c.animaapp.com/mgs83hol3fRmg1/img/profile-image---qftqgr5zlx9fukkamysmhtp9u5m-png.png'
    },
    {
      id: 4,
      title: 'Creating Effective Project Roadmaps for Success',
      description: 'Learn how to develop comprehensive project roadmaps that provide clear direction, outline key…',
      author: 'Jenney Cord',
      readTime: '8 Min Read',
      image: 'https://c.animaapp.com/mgs83hol3fRmg1/img/image-1059.png',
      authorImage: 'https://c.animaapp.com/mgs83hol3fRmg1/img/profile-image---xrx9ikurtyflf5cufrykpfxgkso-png.png'
    },
    {
      id: 5,
      title: 'Building a High-Performance Project Team',
      description: 'Learn how to assemble and nurture a high-performance project team. Explore best practices fo…',
      author: 'Emily Johnson',
      readTime: '8 Min Read',
      image: 'https://c.animaapp.com/mgs83hol3fRmg1/img/image---zycmgu4djxl3wg6krtybhwjzip8-jpg.png',
      authorImage: 'https://c.animaapp.com/mgs83hol3fRmg1/img/profile-image---0r4hhrdetm1qvmpvz4mjiluvu8-png.png'
    },
    {
      id: 6,
      title: 'Time Management for Project Managers',
      description: 'Uncover time management strategies that can help project managers stay organized, meet deadlines,…',
      author: 'David Lee',
      readTime: '16 Min Read',
      image: 'https://c.animaapp.com/mgs83hol3fRmg1/img/image-1057.png',
      authorImage: 'https://c.animaapp.com/mgs83hol3fRmg1/img/profile-image---jokgk1aijv8pgo0whkipwkpqapw-png.png'
    }
  ];

  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (id) => {
    setOpenFaq(openFaq === id ? null : id);
  };

  // Initialize ScrollSmoother and animations
  useEffect(() => {
    let ctx = gsap.context(() => {
      // Initialize ScrollSmoother
      const smoother = ScrollSmoother.create({
        wrapper: mainWrapperRef.current,
        content: contentRef.current,
        smooth: 1.5,
        effects: true,
        normalizeScroll: true,
        ignoreMobileResize: true,
      });

      // Hero section animations
      const heroTl = gsap.timeline();
      heroTl
        .fromTo(heroBadgeRef.current, {
          opacity: 0,
          y: 50,
          scale: 0.8
        }, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.2,
          ease: "back.out(1.7)"
        })
        .fromTo(heroTitleRef.current, {
          opacity: 0,
          y: 100,
          rotationX: 45
        }, {
          opacity: 1,
          y: 0,
          rotationX: 0,
          duration: 1.5,
          ease: "power3.out"
        }, "-=0.5")
        .fromTo(heroDescRef.current, {
          opacity: 0,
          y: 60
        }, {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power2.out"
        }, "-=0.8")
        .fromTo(searchBarRef.current, {
          opacity: 0,
          scale: 0.8,
          rotationY: 90
        }, {
          opacity: 1,
          scale: 1,
          rotationY: 0,
          duration: 1,
          ease: "back.out(1.7)"
        }, "-=0.5");

      // Split text animation for hero title
      const splitTitle = new SplitText(heroTitleRef.current, { type: "lines" });
      gsap.from(splitTitle.lines, {
        opacity: 0,
        y: 100,
        rotationX: -90,
        duration: 1.5,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: heroTitleRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      });

      // Category buttons animation
      categoryButtonsRef.current.forEach((button, index) => {
        if (button) {
          gsap.fromTo(button, {
            opacity: 0,
            y: 60,
            scale: 0.5,
            rotation: -180
          }, {
            opacity: 1,
            y: 0,
            scale: 1,
            rotation: 0,
            duration: 0.8,
            delay: index * 0.1,
            ease: "elastic.out(1, 0.5)",
            scrollTrigger: {
              trigger: categoriesRef.current,
              start: "top 85%",
              end: "bottom 20%",
              toggleActions: "play none none reverse"
            }
          });
        }
      });

      // Blog cards animation with 3D effects
      blogCardsRef.current.forEach((card, index) => {
        if (card) {
          gsap.fromTo(card, {
            opacity: 0,
            y: 150,
            rotationY: 45,
            rotationX: 15,
            scale: 0.8
          }, {
            opacity: 1,
            y: 0,
            rotationY: 0,
            rotationX: 0,
            scale: 1,
            duration: 1.2,
            delay: index * 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              end: "bottom 20%",
              toggleActions: "play none none reverse"
            }
          });

          // Hover effects
          card.addEventListener('mouseenter', () => {
            gsap.to(card, {
              y: -20,
              rotationY: 5,
              rotationX: 5,
              scale: 1.02,
              duration: 0.6,
              ease: "power2.out"
            });
          });

          card.addEventListener('mouseleave', () => {
            gsap.to(card, {
              y: 0,
              rotationY: 0,
              rotationX: 0,
              scale: 1,
              duration: 0.6,
              ease: "power2.out"
            });
          });
        }
      });

      // Pagination animation
      paginationButtonsRef.current.forEach((button, index) => {
        if (button) {
          gsap.fromTo(button, {
            opacity: 0,
            scale: 0,
            rotation: 360
          }, {
            opacity: 1,
            scale: 1,
            rotation: 0,
            duration: 0.6,
            delay: index * 0.1,
            ease: "back.out(1.7)",
            scrollTrigger: {
              trigger: paginationRef.current,
              start: "top 90%",
              end: "bottom 20%",
              toggleActions: "play none none reverse"
            }
          });
        }
      });

      // Footer animations
      const footerTl = gsap.timeline({
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      });

      footerTl
        .fromTo(footerTitleRef.current, {
          opacity: 0,
          x: -100,
          skewX: 15
        }, {
          opacity: 1,
          x: 0,
          skewX: 0,
          duration: 1,
          ease: "power3.out"
        })
        .fromTo(footerFormRef.current, {
          opacity: 0,
          x: 100,
          skewX: -15
        }, {
          opacity: 1,
          x: 0,
          skewX: 0,
          duration: 1,
          ease: "power3.out"
        }, "-=0.5")
        .fromTo(logoRef.current, {
          opacity: 0,
          scale: 0.5,
          rotation: 180
        }, {
          opacity: 1,
          scale: 1,
          rotation: 0,
          duration: 1.5,
          ease: "elastic.out(1, 0.5)"
        }, "-=0.8");

      // Parallax effects for blog card images
      blogCardsRef.current.forEach((card, index) => {
        if (card) {
          const image = card.querySelector('img');
          if (image) {
            gsap.to(image, {
              yPercent: -20,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top bottom",
                end: "bottom top",
                scrub: true
              }
            });
          }
        }
      });

      // Magnetic button effects for category buttons
      categoryButtonsRef.current.forEach((button) => {
        if (button) {
          button.addEventListener('mousemove', (e) => {
            const rect = button.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const moveX = (x - centerX) * 0.1;
            const moveY = (y - centerY) * 0.1;
            
            gsap.to(button, {
              x: moveX,
              y: moveY,
              duration: 0.3,
              ease: "power2.out"
            });
          });
          
          button.addEventListener('mouseleave', () => {
            gsap.to(button, {
              x: 0,
              y: 0,
              duration: 0.6,
              ease: "elastic.out(1, 0.5)"
            });
          });
        }
      });

      // Text reveal animations for all headings
      const headings = document.querySelectorAll('h1, h2, h3, h4');
      headings.forEach(heading => {
        const split = new SplitText(heading, { type: "lines" });
        
        gsap.from(split.lines, {
          opacity: 0,
          y: 100,
          rotationX: -90,
          duration: 1,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: heading,
            start: "top 85%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        });
      });

      // Smooth scrolling for anchor links
      const scrollToSection = (e, target) => {
        e.preventDefault();
        const element = document.querySelector(target);
        if (element) {
          smoother.scrollTo(element, true, "top top");
        }
      };

      // Add scroll progress indicator
      const progressBar = document.createElement('div');
      progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(90deg, #ff6b6b, #4ecdc4);
        z-index: 10000;
        transition: width 0.1s;
      `;
      document.body.appendChild(progressBar);

      ScrollTrigger.create({
        onUpdate: (self) => {
          progressBar.style.width = `${self.progress * 100}%`;
        }
      });

    }, mainWrapperRef);

    return () => ctx.revert();
  }, []);

  // Add category button to ref array
  const addToCategoryButtonsRef = (el, index) => {
    categoryButtonsRef.current[index] = el;
  };

  // Add blog card to ref array
  const addToBlogCardsRef = (el, index) => {
    blogCardsRef.current[index] = el;
  };

  // Add pagination button to ref array
  const addToPaginationButtonsRef = (el, index) => {
    paginationButtonsRef.current[index] = el;
  };

  const handleCategoryClick = (categoryLabel) => {
    setActiveCategory(categoryLabel);
    
    // Enhanced button click animation
    const activeButton = categoryButtonsRef.current.find(
      (button, index) => categories[index]?.label === categoryLabel
    );
    
    if (activeButton) {
      const tl = gsap.timeline();
      tl
        .to(activeButton, {
          scale: 0.8,
          duration: 0.1,
          ease: "power2.in"
        })
        .to(activeButton, {
          scale: 1.1,
          duration: 0.3,
          ease: "elastic.out(1, 0.5)"
        })
        .to(activeButton, {
          scale: 1,
          duration: 0.2,
          ease: "power2.out"
        });
    }
  };

  return (
    <div ref={mainWrapperRef} className="min-h-screen bg-white overflow-hidden">
      <div ref={contentRef}>
        {/* Header */}
        <section>
          <Navbar />
        </section>

        {/* Hero Section */}
        <section ref={heroRef} className="relative bg-[url('https://c.animaapp.com/mgs83hol3fRmg1/img/hero.svg')] pt-32 pb-20 px-4 md:px-8 overflow-hidden">
          <div className="absolute inset-0 -z-10 overflow-hidden">
            {/* Background image */}
          </div>
          
          <div className="max-w-4xl mx-auto text-center">
            <div ref={heroBadgeRef} className="inline-block bg-[#f8faf5] rounded-full px-4 py-1 mb-6 transform-gpu">
              <span className="text-xs font-bold tracking-wider">OUR BLOGS</span>
            </div>
            
            <h1 ref={heroTitleRef} className="text-4xl md:text-5xl font-bold mb-6 leading-tight transform-gpu">
              Insights and Inspiration,<br />Explore Our Blog
            </h1>
            
            <p ref={heroDescRef} className="text-lg opacity-70 mb-10 max-w-2xl mx-auto transform-gpu">
              Acceso inmediato tras el pago – activación 100% automática.
            </p>
            
            <div ref={searchBarRef} className="relative max-w-2xl mx-auto mb-16 transform-gpu">
              <div className="bg-[#f8f9fa] rounded-full h-14 flex items-center px-5 border border-[#e6e9ee]">
                <input 
                  type="text" 
                  placeholder="Search for Blogs..." 
                  className="bg-transparent w-full outline-none text-[#606060]"
                />
                <img 
                  src="https://c.animaapp.com/mgs83hol3fRmg1/img/search-icon---p0kylrerjbzbn3fdcblfwwmsu-svg.svg" 
                  alt="Search" 
                  className="w-5 h-5"
                />
              </div>
            </div>
            
            {/* Category Filters */}
            <div ref={categoriesRef} className="flex flex-wrap justify-center gap-2 mb-16 overflow-x-auto">
              {categories.map((category, index) => (
                <button
                  key={category.id}
                  ref={el => addToCategoryButtonsRef(el, index)}
                  onClick={() => handleCategoryClick(category.label)}
                  className={`px-4 py-2 rounded-full transform-gpu transition-all duration-300 ${
                    activeCategory === category.label 
                      ? 'bg-neutral-800 text-white shadow-md' 
                      : 'bg-white text-[#333333] hover:shadow-lg'
                  }`}
                >
                  {category.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Blog Posts Grid */}
        <section className="px-4 md:px-8 pb-20">
          <div className="max-w-7xl mx-auto">
            <div ref={blogGridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.map((post, index) => (
                <div 
                  key={post.id}
                  ref={el => addToBlogCardsRef(el, index)}
                  className="bg-white rounded-3xl border border-[#e6e9ee] overflow-hidden transform-gpu cursor-pointer group"
                >
                  <div className="h-64 overflow-hidden">
                    <img 
                      src={post.image} 
                      alt={post.title} 
                      className="w-full h-full object-cover transform-gpu group-hover:scale-110 transition-transform duration-700 ease-out"
                    />
                  </div>
                  
                  <div className="p-6">
                    <h3 className="font-medium text-lg mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors duration-300">
                      {post.title}
                    </h3>
                    <p className="text-[#666666] text-base mb-6 line-clamp-2">
                      {post.description}
                    </p>
                    
                    <div className="border-t border-dashed border-[#e1e4eb] pt-4 flex justify-between items-center">
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-10 h-10 rounded-full bg-cover bg-center transform-gpu group-hover:scale-110 transition-transform duration-300"
                          style={{backgroundImage: `url(${post.authorImage})`}}
                        ></div>
                        <span className="text-[#3d3d3d] group-hover:text-blue-600 transition-colors duration-300">
                          {post.author}
                        </span>
                      </div>
                      
                      <div className="bg-[#f8f9fa] rounded-lg border border-[#edeff3] px-3 py-1 transform-gpu group-hover:scale-105 transition-transform duration-300">
                        <span className="text-sm text-[#3d3d3d]">{post.readTime}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Pagination */}
            <div ref={paginationRef} className="flex justify-center items-center gap-3 mt-16">
              <button 
                ref={el => addToPaginationButtonsRef(el, 0)}
                className="w-8 h-8 flex items-center justify-center transform-gpu hover:scale-110 transition-transform duration-300"
              >
                <img src="https://c.animaapp.com/mgs83hol3fRmg1/img/search-bar-2.svg" alt="Previous" />
              </button>
              
              {[1, 2, 3, 4, 5, 6].map((num, index) => (
                <button 
                  key={num}
                  ref={el => addToPaginationButtonsRef(el, index + 1)}
                  className={`w-8 h-8 flex items-center justify-center rounded-full transform-gpu hover:scale-110 transition-transform duration-300 ${
                    num === 1 ? 'bg-white border border-[#1f3d3d]' : 'bg-white'
                  }`}
                >
                  <span className="text-xs">{num}</span>
                </button>
              ))}
              
              <button 
                ref={el => addToPaginationButtonsRef(el, 7)}
                className="w-8 h-8 flex items-center justify-center transform-gpu hover:scale-110 transition-transform duration-300"
              >
                <img src="https://c.animaapp.com/mgs83hol3fRmg1/img/search-bar-1.svg" alt="Next" />
              </button>
              
              <button 
                ref={el => addToPaginationButtonsRef(el, 8)}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-white transform-gpu hover:scale-110 transition-transform duration-300"
              >
                <span className="text-xs">20</span>
              </button>
              
              <button 
                ref={el => addToPaginationButtonsRef(el, 9)}
                className="w-8 h-8 flex items-center justify-center transform-gpu hover:scale-110 transition-transform duration-300"
              >
                <img src="https://c.animaapp.com/mgs83hol3fRmg1/img/search-bar.svg" alt="Last" />
              </button>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section ref={faqRef} className="py-20 px-4 md:px-8">
          <Faq />
        </section>

        {/* Footer */}
        <footer ref={footerRef} className="bg-neutral-100 pt-20 pb-10 px-4 md:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
              <div ref={footerTitleRef}>
                <h3 className="text-3xl font-medium mb-8">
                  Buscas entretenimiento sin límites, con canales premium y soporte inmediato?
                </h3>
                <p className="text-3xl font-medium mb-12">
                  En MaxTV, estamos aquí para ayudarte a disfrutar más y pagar menos.
                </p>
                
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-cover bg-center" style={{backgroundImage: 'url(https://c.animaapp.com/mgs83hol3fRmg1/img/image---b9rhzpbklxbm2bljru0agcinwsg-jpg.png)'}}></div>
                  <div>
                    <h4 className="text-base font-medium">George Stern</h4>
                    <p className="text-sm opacity-60">Client Success Manager</p>
                  </div>
                </div>
              </div>
              
              <div ref={footerFormRef}>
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
                  
                  <button className="bg-[#090909] text-white rounded-full px-6 py-2 flex items-center gap-2 transform-gpu hover:scale-105 transition-transform duration-300">
                    <span>Suscribir</span>
                    <div className="flex">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                      <div className="w-2 h-2 bg-white rounded-full -ml-1"></div>
                    </div>
                  </button>
                </div>
                
                <p className="text-base opacity-60 max-w-md">
                  Suscríbete para recibir nuestras últimas novedades, actualizaciones y promociones especiales.
                </p>
              </div>
            </div>
          </div>

          <div ref={logoRef} className="flex items-center justify-center mt-12 transform-gpu">
            <h1 className="text-[60px] sm:text-[120px] md:text-[200px] lg:text-[280px] xl:text-[350px] font-bold text-black leading-none">
              MAXTV
              <span className="text-[40px] sm:text-[80px] md:text-[150px] lg:text-[200px] xl:text-[240px]">®</span>
            </h1>
          </div>
        </footer>
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 w-full px-6 md:px-12 lg:px-20 h-auto md:h-[112px] bg-black py-6">
          <p className="text-[#FFFFFF]/50 text-[12px] md:text-[14px] text-center md:text-left">
            © 2025 MaxTv® Pro. All rights reserved.
          </p>

          <div className="flex gap-4">
            <p className="text-white text-[13px] md:text-[15px] hover:underline cursor-pointer">Privacy Policy</p>
            <p className="text-white text-[13px] md:text-[15px] hover:underline cursor-pointer">Terms of Use</p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-white/50 text-[12px] md:text-[13px]">Created by</span>
            <img src="../webtrix.svg" alt="Webtrix Logo" className="h-4" />
            <span className="text-white text-[12px] md:text-[13px] font-medium">Webtrix</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogPage;