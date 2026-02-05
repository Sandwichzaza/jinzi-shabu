"use client";

import { useEffect, useRef, useState } from "react";

const signatureItems = [
  {
    id: 1,
    name: "กุ้งไซร์ใหญ่",
    nameEn: "Jumbo Fresh Shrimp",
    description: "กุ้งสดไซร์ใหญ่จากทะเลวันต่อวัน เนื้อหวานแน่น",
    icon: "🦐",
  },
  {
    id: 2,
    name: "น้ำจิ้ม & น้ำซุป",
    nameEn: "Special Sauces & Soup",
    description: "น้ำจิ้มรสเด็ดสูตรพิเศษ น้ำซุปหลากหลายให้เลือก",
    icon: "🍲",
  },
  {
    id: 3,
    name: "ซาซิมิไม่อั้น",
    nameEn: "Unlimited Sashimi",
    description: "แซลมอนสด กุ้งดองซีอิ๊วญี่ปุ่น ซาซิมิคุณภาพพรีเมี่ยม",
    icon: "🍣",
  },
  {
    id: 4,
    name: "เนื้อพรีเมี่ยม",
    nameEn: "Premium Beef",
    description: "เนื้อคุณภาพพรีเมี่ยม นุ่มละลายในปาก ถ้าให้ต้องลอง",
    icon: "🥩",
  },
];

export default function Signature() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="signature"
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-black overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, #FFD700 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }`}
        >
          <p className="text-[#FFD700] text-sm tracking-[0.3em] uppercase mb-4">
            SIGNATURE
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
            <span className="text-gradient-gold">เมนูซิกเนเจอร์	</span>
          </h2>
          <p className="text-[#A3A3A3] mt-4 max-w-2xl mx-auto">
            อิ่มฟินๆ จุกจุกกับเมนูเด็ด ทะเล ซูชิ ซาซิมิ และเนื้อคุณภาพสุดพรีเมียม 🫕
          </p>
        </div>

        {/* Signature Items Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {signatureItems.map((item, index) => (
            <div
              key={item.id}
              className={`group relative transition-all duration-700 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${200 + index * 100}ms` }}
            >
              <div className="relative bg-[#1A1A1A]/80 backdrop-blur-sm rounded-2xl p-6 border border-[#D4AF37]/20 hover:border-[#D4AF37]/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,215,0,0.1)]">
                {/* Number Badge */}
                <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-gradient-to-br from-[#FFD700] to-[#D4AF37] flex items-center justify-center text-black font-bold text-sm shadow-lg">
                  {item.id}
                </div>

                {/* Icon */}
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>

                {/* Content */}
                <p className="text-[#737373] text-xs uppercase tracking-wider mb-1">
                  {item.nameEn}
                </p>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#FFD700] transition-colors">
                  {item.name}
                </h3>
                <p className="text-[#A3A3A3] text-sm">{item.description}</p>

                {/* Decorative Line */}
                <div className="mt-4 h-px bg-gradient-to-r from-[#D4AF37]/50 via-[#D4AF37]/20 to-transparent" />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Info */}
        <div
          className={`mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 transition-all duration-1000 delay-700 ${
            isVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }`}
        >
          <div className="bg-[#1A1A1A]/50 rounded-xl p-4 border border-[#D4AF37]/10 text-center">
            <span className="text-2xl mb-2 block">🥤</span>
            <p className="text-white font-medium">รวมเครื่องดื่ม</p>
            <p className="text-[#737373] text-sm">ทุกชุด</p>
          </div>
          <div className="bg-[#1A1A1A]/50 rounded-xl p-4 border border-[#D4AF37]/10 text-center">
            <span className="text-2xl mb-2 block">🍨</span>
            <p className="text-white font-medium">รวมของหวาน</p>
            <p className="text-[#737373] text-sm">ทุกชุด</p>
          </div>
          <div className="bg-[#1A1A1A]/50 rounded-xl p-4 border border-[#D4AF37]/10 text-center">
            <span className="text-2xl mb-2 block">⏰</span>
            <p className="text-white font-medium">ไม่จำกัดเวลา</p>
            <p className="text-[#737373] text-sm">ทานได้ยาวๆ</p>
          </div>
        </div>

        {/* Bottom Decorative Element */}
        <div
          className={`mt-12 flex items-center justify-center gap-4 transition-all duration-1000 delay-700 ${
            isVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }`}
        >
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#D4AF37]" />
          <div className="relative">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-[#FFD700] via-[#FFA500] to-[#FFD700] rounded-full blur-sm" />
            <img
              src="/images/logo.jpg"
              alt="金子"
              className="relative h-8 w-8 object-cover rounded-full border border-[#FFD700] shadow-[0_0_10px_rgba(255,215,0,0.5)]"
            />
          </div>
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#D4AF37]" />
        </div>
      </div>
    </section>
  );
}
