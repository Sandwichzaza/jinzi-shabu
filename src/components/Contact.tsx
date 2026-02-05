"use client";

import { useEffect, useRef, useState } from "react";

export default function Contact() {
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
      id="contact"
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-black overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#7F1D1D]/20 rounded-full blur-3xl" />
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
            CONTACT US
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
            ติดต่อ<span className="text-gradient-gold">เรา</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div
            className={`space-y-8 transition-all duration-1000 delay-200 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-10"
            }`}
          >
            {/* Phone */}
            <div className="group">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#1A1A1A] border border-[#D4AF37]/30 flex items-center justify-center group-hover:border-[#D4AF37] transition-colors">
                  <svg
                    className="w-5 h-5 text-[#FFD700]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="text-[#737373] text-sm mb-2">โทรจองโต๊ะ</p>
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href="tel:0843483249"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1A1A1A] border border-[#D4AF37]/30 text-white font-bold hover:border-[#FFD700] hover:bg-[#D4AF37]/10 transition-all duration-300"
                    >
                      <svg className="w-4 h-4 text-[#FFD700]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      <span className="text-gradient-gold">084-348-3249</span>
                    </a>
                    <a
                      href="tel:0975989456"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1A1A1A] border border-[#D4AF37]/30 text-white font-bold hover:border-[#FFD700] hover:bg-[#D4AF37]/10 transition-all duration-300"
                    >
                      <svg className="w-4 h-4 text-[#FFD700]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      <span className="text-gradient-gold">097-598-9456</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Address */}
            <div className="group">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#1A1A1A] border border-[#D4AF37]/30 flex items-center justify-center group-hover:border-[#D4AF37] transition-colors">
                  <svg
                    className="w-5 h-5 text-[#FFD700]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-[#737373] text-sm mb-1">ที่อยู่</p>
                  <p className="text-white text-lg">
                    ซอย 5 มหาราช (ใต้ตึกโรงแรมกรีน)
                  </p>
                  <p className="text-[#A3A3A3] text-sm mt-1">
                    จังหวัดกระบี่, ประเทศไทย
                  </p>
                </div>
              </div>
            </div>

            {/* Opening Hours */}
            <div className="group">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#1A1A1A] border border-[#D4AF37]/30 flex items-center justify-center group-hover:border-[#D4AF37] transition-colors">
                  <svg
                    className="w-5 h-5 text-[#FFD700]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-[#737373] text-sm mb-1">เวลาเปิด-ปิด</p>
                  <p className="text-white text-lg">ทุกวัน</p>
                  <p className="text-[#A3A3A3] text-sm mt-1">
                    11:00 - 22:00 น. (ทานได้ไม่จำกัดเวลา)
                  </p>
                </div>
              </div>
            </div>

            {/* Kids Price */}
            <div className="group">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#1A1A1A] border border-[#D4AF37]/30 flex items-center justify-center group-hover:border-[#D4AF37] transition-colors">
                  <span className="text-2xl">👶</span>
                </div>
                <div>
                  <p className="text-[#737373] text-sm mb-1">ราคาเด็ก</p>
                  <div className="space-y-1 text-sm">
                    <p className="text-white">
                      <span className="text-[#22C55E]">ต่ำกว่า 90 ซม.</span> = ทานฟรี! 🆓
                    </p>
                    <p className="text-white">
                      <span className="text-[#FFD700]">90-130 ซม.</span> = ครึ่งราคา
                    </p>
                    <p className="text-white">
                      <span className="text-white">130 ซม. ขึ้นไป</span> = คิดเต็มราคา
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Facebook Button */}
            <div className="pt-4">
              <a
                href="https://facebook.com/jinzishabu"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-[#1877F2] text-white hover:bg-[#166fe5] transition-all duration-300 hover:shadow-[0_0_30px_rgba(24,119,242,0.4)]"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
                <span className="font-medium">ติดตามเราบน Facebook</span>
              </a>
            </div>
          </div>

          {/* Map */}
          <div
            className={`transition-all duration-1000 delay-400 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-10"
            }`}
          >
            <div className="relative h-full min-h-[400px] rounded-2xl overflow-hidden border-2 border-[#D4AF37]/30">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3943.634!2d98.9132555!3d8.0656352!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x305195db417a8a0d%3A0x5bd13f71235d55b6!2z4Lij4LmJ4Liy4LiZ4LiY4Liy4LmJ4LiZ4Li1IOC4quC4suC4guC4mSDguIHguKPguK3guKDguLng!5e0!3m2!1sth!2sth!4v1700000000000!5m2!1sth!2sth"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "grayscale(100%) invert(92%)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0"
              />
              {/* Overlay for styling */}
              <div className="absolute inset-0 pointer-events-none border-[8px] border-[#1A1A1A] rounded-2xl" />
            </div>
            
            {/* Map Link */}
            <div className="mt-4 text-center">
              <a
                href="https://www.google.co.th/maps/place/%E0%B8%A3%E0%B9%89%E0%B8%B2%E0%B8%99%E0%B8%88%E0%B8%B4%E0%B9%89%E0%B8%99%E0%B8%8B%E0%B8%B6+%E0%B8%8A%E0%B8%B2%E0%B8%9A%E0%B8%B9+%E0%B8%81%E0%B8%A3%E0%B8%B0%E0%B8%9A%E0%B8%B5%E0%B9%88/@8.0656352,98.9132555,19z/data=!4m6!3m5!1s0x305195db417a8a0d:0x5bd13f71235d55b6!8m2!3d8.0656352!4d98.9138992!16s%2Fg%2F11k3k4mjxh?entry=ttu&g_ep=EgoyMDI2MDIwMS4wIKXMDSoASAFQAw%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#FFD700] hover:text-white transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
                <span className="text-sm">เปิดใน Google Maps</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
