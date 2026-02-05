"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('/images/front.jpg')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80" />
        {/* Smoke/Fog Effect */}
        <div className="absolute inset-0 opacity-30">
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 50% 50%, transparent 0%, rgba(0,0,0,0.8) 100%)",
            }}
          />
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-1/4 left-10 w-px h-32 bg-gradient-to-b from-transparent via-[#D4AF37] to-transparent opacity-50" />
      <div className="absolute top-1/3 right-10 w-px h-24 bg-gradient-to-b from-transparent via-[#D4AF37] to-transparent opacity-50" />

      {/* Main Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        {/* Chinese Characters */}
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="relative mx-auto mb-4 w-24 md:w-36 lg:w-48">
            <div className="absolute -inset-2 bg-gradient-to-r from-[#FFD700] via-[#FFA500] to-[#FFD700] rounded-full blur-md animate-pulse" />
            <img
              src="/images/logo.jpg"
              alt="金子"
              className="relative h-24 md:h-36 lg:h-48 w-24 md:w-36 lg:w-48 object-cover rounded-full border-4 border-[#FFD700] shadow-[0_0_40px_rgba(255,215,0,0.6)]"
            />
          </div>
        </div>

        {/* JINZI Text */}
        <div
          className={`transition-all duration-1000 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-[0.2em] text-[#FFD700] mb-6">
            JINZI
          </h2>
        </div>

        {/* Subtitle */}
        <div
          className={`transition-all duration-1000 delay-300 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <p className="text-2xl md:text-3xl text-white font-light mb-8">
            SHABU
          </p>
        </div>

        {/* Slogan */}
        <div
          className={`transition-all duration-1000 delay-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="inline-block backdrop-blur-sm bg-black/30 rounded-2xl px-8 py-4 border border-[#D4AF37]/30 mb-12">
            <p className="text-lg md:text-xl text-[#A3A3A3] font-light">
              "เสิร์ฟฟุจิกุ สุขไม่อั้น ประสบการณ์ชาบูระดับพรีเมี่ยม"
            </p>
          </div>
        </div>

        {/* CTA Buttons */}
        <div
          className={`flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-1000 delay-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <Link
            href="#menu"
            className="group px-8 py-3 rounded-full border-2 border-[#FFD700] text-[#FFD700] font-medium hover:bg-[#FFD700] hover:text-black transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,215,0,0.4)]"
          >
            ดูเมนู
          </Link>
          <Link
            href="#contact"
            className="px-8 py-3 rounded-full bg-[#DC2626] text-white font-medium hover:bg-[#EF4444] transition-all duration-300 hover:shadow-[0_0_30px_rgba(220,38,38,0.4)]"
          >
            ติดต่อเรา
          </Link>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <Link
          href="#about"
          className="flex flex-col items-center gap-2 text-[#A3A3A3] hover:text-[#FFD700] transition-colors animate-bounce-slow"
        >
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </Link>
      </div>
    </section>
  );
}
