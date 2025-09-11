import React from "react";

const testimonials = [
  {
    name: "FINNIAN BRAHIM",
    role: "DIGITAL MARKETING STRATEGIST",
    image: "avaa.svg",
    text: `Saasleek has revolutionized the way I handle campaigns. 
    The AI-driven insights are spot on, and the automation 
    has saved me hours every week. I can't imagine going 
    back to the old way of doing things!`,
  },
  {
    name: "JANE DOE",
    role: "PRODUCT MANAGER",
    image: "avaa.svg",
    text: `Using Saasleek helped our team streamline processes 
    and make data-driven decisions faster. Total game changer!`,
  },
  {
    name: "JOHN SMITH",
    role: "ENTREPRENEUR",
    image: "avaa.svg",
    text: `I save at least 10 hours per week now. Automation and 
    insights are a must-have for anyone serious about growth.`,
  },  {
    name: "JOHN SMITH",
    role: "ENTREPRENEUR",
    image: "avaa.svg",
    text: `I save at least 10 hours per week now. Automation and 
    insights are a must-have for anyone serious about growth.`,
  },
  {
    name: "JOHN SMITH",
    role: "ENTREPRENEUR",
    image: "avaa.svg",
    text: `I save at least 10 hours per week now. Automation and 
    insights are a must-have for anyone serious about growth.`,
  },
  {
    name: "JOHN SMITH",
    role: "ENTREPRENEUR",
    image: "avaa.svg",
    text: `I save at least 10 hours per week now. Automation and 
    insights are a must-have for anyone serious about growth.`,
  },
  {
    name: "JOHN SMITH",
    role: "ENTREPRENEUR",
    image: "avaa.svg",
    text: `I save at least 10 hours per week now. Automation and 
    insights are a must-have for anyone serious about growth.`,
  },
  {
    name: "JOHN SMITH",
    role: "ENTREPRENEUR",
    image: "avaa.svg",
    text: `I save at least 10 hours per week now. Automation and 
    insights are a must-have for anyone serious about growth.`,
  },
  // تقدر تزيد Testimonials آخرين هنا بلا تكرار الكود
];

export default function Maxvi() {
  return (
    <div className="w-screen h-screen p-10 bg-white">
      <div className="flex p-10 md:px-[200px] w-full h-full rounded-[20px] bg-black">
        {/* النصوص */}
        <div className="space-y-6">
          <h1 className="flex items-center justify-center bg-white/50 font-bold px-3 py-1 text-[#CCFC7E] text-[11px] rounded-full max-w-[120px]">
            TESTIMONIALS
          </h1>

          <h1 className="w-[357px] text-[48px] font-bold text-white">
            Real stories from beloved clients
          </h1>

          <p className="w-[387px] text-[18px] text-[#F5FFFD]">
            See how businesses just like yours are leveling up with a little
            help from our AI magic!
          </p>
        </div>

        {/* Testimonials */}
        <div className="ml-[350px] overflow-y-scroll h-[600px] w-[570px] space-y-6">
          {testimonials.map((t, index) => (
            <div
              key={index}
              className="bg-white/10 w-[570px] rounded-[30px] p-6 space-y-4"
            >
              {/* Header */}
              <div className="flex gap-4 items-center">
                <div className="relative">
                  <div className="w-[71px] h-[71px] bg-black rounded-br-[20px] flex items-center justify-center">
                    <img
                      className="w-[61px] h-[61px] "
                      src={t.image}
                      alt={t.name}
                    />
                  </div>
                  {/* <div className="absolute w-[18px] h-[18px] bg-black top-0 right-0 rounded-br-[20px]" /> */}
                </div>
                <div>
                  <h1 className="text-[#F5FFFD] font-bold text-[18px]">
                    {t.name}
                  </h1>
                  <h2 className="text-[#F5FFFD]/50 text-[11px]">
                    {t.role}
                  </h2>
                </div>
              </div>

              {/* Text */}
              <p className="text-white text-[15px]">{t.text}</p>
            </div>
          ))}

        </div>
        
      </div>

    </div>
  );
}
