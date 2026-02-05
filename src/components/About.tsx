"use client";

import { useEffect, useRef, useState } from "react";

const stats = [
  { value: "299+", label: "เริ่มต้น/คน" },
  { value: "🆓", label: "เด็ก <90cm" },
  { value: "⏰", label: "ไม่จำกัดเวลา" },
];

const highlights = [
  { icon: "🦐", text: "กุ้งไซร์ใหญ่สดจากทะเล" },
  { icon: "🍣", text: "ซาซิมิไม่อั้น" },
  { icon: "🥩", text: "เนื้อพรีเมี่ยม" },
  { icon: "🍲", text: "น้ำซุปหลากหลาย" },
];

export default function About() {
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
      id="about"
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-black overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#7F1D1D]/10 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Side */}
          <div
            className={`transition-all duration-1000 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-10"
            }`}
          >
            <div className="relative">
              {/* Decorative Frame */}
              <div className="absolute -inset-4 border-2 border-[#D4AF37]/30 rounded-3xl" />
              <div className="absolute -inset-8 border border-[#D4AF37]/10 rounded-3xl" />

              {/* Main Image */}
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border-2 border-[#D4AF37]">
                <img
                  src="/images/foodall.jpg"
                  alt="Jinzi Shabu Premium"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              </div>

              {/* Floating Badge */}
              <div className="absolute -bottom-6 -right-6 bg-[#1A1A1A] border border-[#D4AF37] rounded-2xl px-6 py-4 shadow-xl">
                <p className="text-[#FFD700] font-bold text-lg">🫕 Jinzi</p>
                <p className="text-white/70 text-sm">Shabu & Sashimi</p>
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div
            className={`transition-all duration-1000 delay-200 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-10"
            }`}
          >
            {/* Section Label */}
            <p className="text-[#FFD700] text-sm tracking-[0.3em] uppercase mb-4">
              ABOUT US
            </p>

            {/* Title */}
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
              อิ่มฟินๆ
              <span className="text-gradient-gold">จุกจุก</span>
              <br />
              กับเมนูเด็ด 🫕
            </h2>

            {/* Description */}
            <div className="space-y-4 text-[#A3A3A3] text-base md:text-lg leading-relaxed mb-8">
              <p>
                ยินดีต้อนรับสู่ <span className="text-[#FFD700] font-medium">Jinzi Shabu จิ้นซึ</span>{" "}
                ร้านชาบูสไตล์จีน-ไทย ณ ซอย 5 มหาราช กระบี่
              </p>
              <p>
                เสิร์ฟความอร่อยครบครัน ทั้ง <span className="text-white">ทะเลสดๆ ซูชิ ซาซิมิ และเนื้อพรีเมี่ยม</span>
                พร้อมน้ำจิ้มรสเด็ดและน้ำซุปหลากหลายให้เลือก
              </p>
              <p>
                ทุกชุดรวม <span className="text-[#FFD700]">เครื่องดื่มและของหวาน</span> แล้ว 
                พนักงานบริการดี รวดเร็ว ดูแลตลอดการทาน 
                มาสัมผัสประสบการณ์ชาบูที่ดีที่สุดในกระบี่ได้แล้ววันนี้!
              </p>
            </div>

            {/* Highlights */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              {highlights.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 bg-[#1A1A1A]/50 rounded-xl p-3 border border-[#D4AF37]/10"
                >
                  <span className="text-2xl">{item.icon}</span>
                  <span className="text-white text-sm">{item.text}</span>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-[#D4AF37]/20">
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className={`text-center transition-all duration-700 ${
                    isVisible
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-5"
                  }`}
                  style={{ transitionDelay: `${400 + index * 100}ms` }}
                >
                  <p className="text-2xl md:text-3xl font-bold text-gradient-gold mb-1">
                    {stat.value}
                  </p>
                  <p className="text-[#737373] text-sm">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Kids Promotion Banner */}
        <div
          className={`mt-20 transition-all duration-1000 delay-500 ${
            isVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }`}
        >
          <div className="relative bg-gradient-to-r from-[#1A1A1A] via-[#2A1A1A] to-[#1A1A1A] rounded-3xl p-8 border border-[#D4AF37]/20 overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#FFD700]/5 rounded-full blur-3xl" />
            
            <div className="relative z-10">
              <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="text-center md:text-left">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFD700]/10 border border-[#FFD700]/30 mb-4">
                    <span className="text-2xl">👶</span>
                    <span className="text-[#FFD700] font-medium">โปรโมชั่นสำหรับเด็ก</span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                    พาลูกมาทานฟินๆ กัน!
                  </h3>
                  <p className="text-[#A3A3A3]">
                    ราคาพิเศษสำหรับครอบครัว ตามส่วนสูงของน้องๆ
                  </p>
                </div>

                <div className="flex flex-wrap justify-center gap-4">
                  <div className="text-center bg-black/30 rounded-2xl px-6 py-4 border border-[#22C55E]/30">
                    <p className="text-3xl mb-1">🆓</p>
                    <p className="text-[#22C55E] font-bold">ฟรี</p>
                    <p className="text-white text-sm">ต่ำกว่า 90 ซม.</p>
                  </div>
                  <div className="text-center bg-black/30 rounded-2xl px-6 py-4 border border-[#FFD700]/30">
                    <p className="text-3xl mb-1">50%</p>
                    <p className="text-[#FFD700] font-bold">ครึ่งราคา</p>
                    <p className="text-white text-sm">90-130 ซม.</p>
                  </div>
                  <div className="text-center bg-black/30 rounded-2xl px-6 py-4 border border-white/20">
                    <p className="text-3xl mb-1">100%</p>
                    <p className="text-white font-bold">เต็มราคา</p>
                    <p className="text-[#A3A3A3] text-sm">130 ซม. ขึ้นไป</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
