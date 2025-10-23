"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    question: "How long does it take to build a website?",
    answer:
      "The timeline for building a website depends on its complexity and specific requirements. On average. We’ll provide a detailed timeline during the initial consultation to ensure clear expectations.",
  },
  {
    question: "Do you offer custom websites or use templates?",
    answer:
      "Yes! We offer ongoing support and maintenance packages to ensure your website remains updated, secure, and optimized.",
  },
  {
    question: "Can you redesign an existing website?",
    answer:
      "Absolutely. We can redesign your existing website to give it a fresh, modern look while improving performance and user experience.",
  },
  {
    question: "Do you also handle hosting and domain setup?",
    answer:
      "Yes, we can guide you through hosting and domain registration, or manage it entirely for you as part of our service.",
  },
  {
    question: "Will my website be mobile-friendly?",
    answer:
      "Of course! Every website we build is fully responsive and optimized for all devices, including smartphones and tablets.",
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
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

  const answerVariants = {
    hidden: { height: 0, opacity: 0 },
    visible: {
      height: "auto",
      opacity: 1,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    },
    exit: {
      height: 0,
      opacity: 0,
      transition: {
        duration: 0.2,
        ease: "easeIn"
      }
    }
  };

  return (
    <div className="w-screen p-[60px] md:p-[100px] px-[30px] md:px-[130px] h-full">
      <div className="flex flex-col md:flex-row gap-[60px] md:gap-[200px]">
        {/* Left text */}
        <motion.div 
          className="space-y-6"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <h1 className="text-[80px] md:text-[144px] text-black font-bold">
            FAQ.
          </h1>
          <p className="text-[#0A0A0A] text-[16px] max-w-[300px]">
            Got questions? We’ve got answers. Here’s everything you need to know
            about working with us.
          </p>
        </motion.div>

        {/* FAQ List */}
        <motion.div 
          className="w-full md:w-[758px] space-y-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="border-b border-gray-200 pb-4 cursor-pointer overflow-hidden"
              onClick={() => toggleFaq(index)}
            >
              {/* Question */}
              <motion.div 
                className="flex justify-between items-center"
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                <h1 className="text-[18px] font-medium text-black">
                  {faq.question}
                </h1>
                <motion.div 
                  className="bg-black w-[18px] h-[18px] rounded-full flex items-center justify-center text-white text-xs"
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {openIndex === index ? "-" : "+"}
                </motion.div>
              </motion.div>

              {/* Answer */}
              <AnimatePresence>
                {openIndex === index && (
                  <motion.p 
                    className="mt-3 text-[15px] text-gray-700 overflow-hidden"
                    variants={answerVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                  >
                    {faq.answer}
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}