"use client";

import { useEffect, useRef, useState } from "react";

const reviews = [
  {
    id: 1,
    name: "Elpidio Brugnacci",
    nameEn: "Local Guide · 24 รีวิว",
    avatar: "E",
    avatarColor: "bg-gradient-to-br from-blue-500 to-blue-700",
    rating: 5,
    text: "I honestly don't understand the negative reviews about this place. I come here often for shabu and I've always had a great experience. The menus are generous, the portions are big, and you can enjoy your meal with no time limit.",
    textTh: "ไม่เข้าใจรีวิวลบเลย มาที่นี่บ่อยมาก ประสบการณ์ดีเสมอ เมนูใหญ่  portion เยอะ ทานได้ไม่จำกัดเวลา",
    time: "2 เดือนที่แล้ว",
  },
  {
    id: 2,
    name: "นางสาววันวิสาข์ แซ่โง้ว",
    nameEn: "Local Guide · 12 รีวิว",
    avatar: "ว",
    avatarColor: "bg-gradient-to-br from-pink-500 to-rose-600",
    rating: 5,
    text: "อาหารสด อร่อยมากๆ พนักงานบริการดีสุดๆ เข้าชาจเก็บจาน เสริฟอาหารไวมากๆ ขนาดลูกค้าเยอะแต่อาหารก็ยังออกไวไม่มีแผ่ว ส่วนตัวชอบกุ้งลายเสือเด้ง เด้งสู้ฟันแซ่บนัวอร่อย",
    textEn: "Fresh food, very delicious. Staff service is excellent. Fast serving even when crowded. Love the fresh shrimp!",
    time: "3 เดือนที่แล้ว",
  },
  {
    id: 3,
    name: "Nhona.Pattaya",
    nameEn: "Local Guide · 130 รีวิว",
    avatar: "N",
    avatarColor: "bg-gradient-to-br from-purple-500 to-purple-700",
    rating: 5,
    text: "อร่อย สะอาด บริการดี พนักงานและพี่เจ้าของร้านอัธยาศัยดีเป็นมิตร ~ ชอบคอกเทลนะ 🍸 วันนี้ไปกินคนเดียว 🙂 ขอบคุณครับที่ดูแล",
    textEn: "Delicious, clean, great service. Staff and owner are very friendly. Love the cocktails!",
    time: "1 ปีที่แล้ว",
  },
  {
    id: 4,
    name: "Nitzan Axelrod",
    nameEn: "Local Guide · 10 รีวิว",
    avatar: "N",
    avatarColor: "bg-gradient-to-br from-green-500 to-emerald-700",
    rating: 5,
    text: "This was our first ever shabu/hot pot experience, and the standard is so high for the next one! Aun and the rest of the staff took the time to patiently explain to us how everything works, and what we should order.",
    textTh: "ครั้งแรกกับชาบูและมาตรฐานสูงมาก! พนักงานอธิบายละเอียดว่าต้องสั่งอะไรยังไง",
    time: "9 เดือนที่แล้ว",
  },
  {
    id: 5,
    name: "งานไม่ทำ รำอย่างเดียว",
    nameEn: "Local Guide · 97 รีวิว",
    avatar: "ง",
    avatarColor: "bg-gradient-to-br from-orange-500 to-red-600",
    rating: 5,
    text: "ยกให้เป็นร้านชาบูที่หนึ่งในใจดีมากๆ กุ้งตัวใหญ่ น้ำจิ้มอร่อย พุดดิ้งชาไทยอร่อยเข้มข้น แนะนำของสด บริการดี",
    textEn: "My #1 shabu restaurant! Big shrimp, delicious dipping sauce, tasty Thai tea pudding. Highly recommend!",
    time: "1 ปีที่แล้ว",
  },
  {
    id: 6,
    name: "Lilly Lilly",
    nameEn: "Local Guide · 16 รีวิว",
    avatar: "L",
    avatarColor: "bg-gradient-to-br from-teal-500 to-cyan-600",
    rating: 5,
    text: "มี 100/100 ดาวมั้ยคะ 55555 มาจากภูเก็ต ลองถามพนักงานที่โรงแรม เขาแนะนำมา สมคำแนะนำจริงๆ คือสดมาก ปลาสด กุ้งสด ซาซิมิสดก็คือคุ้มค่าละค่ะ ไอติมอร่อย พุดดิ้งชาอร่อย กินคู่กับไอติมวนิลาคือเดอะเบสๆๆๆ",
    textEn: "100/100 stars! Came from Phuket based on hotel recommendation. So fresh - fish, shrimp, sashimi. Ice cream and pudding are the best!",
    time: "1 ปีที่แล้ว",
  },
];

const StarRating = ({ rating }: { rating: number }) => {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${
            i < rating ? "text-[#FFD700]" : "text-[#404040]"
          }`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
};

export default function Reviews() {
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
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="reviews"
      ref={sectionRef}
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#0A0A0A] to-black" />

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
            TESTIMONIALS
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
            ลูกค้า<span className="text-gradient-gold">พูดถึง</span>เรา
          </h2>
          <p className="text-[#A3A3A3] mt-4 max-w-2xl mx-auto">
            รีวิวจริงจากลูกค้าที่มาทานที่ร้านจิ้นซึ ชาบู กระบี่
          </p>
        </div>

        {/* Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <div
              key={review.id}
              className={`group relative transition-all duration-700 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${200 + index * 100}ms` }}
            >
              <div className="relative bg-[#1A1A1A] rounded-2xl p-6 border border-[#D4AF37]/20 hover:border-[#D4AF37]/50 transition-all duration-300 h-full flex flex-col">
                {/* Header */}
                <div className="flex items-start gap-3 mb-4">
                  {/* Avatar */}
                  <div
                    className={`w-12 h-12 rounded-full ${review.avatarColor} flex items-center justify-center text-white font-bold text-lg shadow-lg`}
                  >
                    {review.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-medium text-sm truncate">
                      {review.name}
                    </p>
                    <p className="text-[#737373] text-xs">
                      {review.nameEn}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <StarRating rating={review.rating} />
                    </div>
                  </div>
                </div>

                {/* Review Text */}
                <div className="flex-1">
                  <p className="text-[#A3A3A3] text-sm leading-relaxed mb-3">
                    "{review.text}"
                  </p>
                  {review.textTh && (
                    <p className="text-[#737373] text-xs italic border-t border-[#333] pt-2 mt-2">
                      {review.textTh}
                    </p>
                  )}
                  {review.textEn && (
                    <p className="text-[#737373] text-xs italic border-t border-[#333] pt-2 mt-2">
                      {review.textEn}
                    </p>
                  )}
                </div>

                {/* Time */}
                <p className="text-[#505050] text-xs mt-4">{review.time}</p>

                {/* Google Badge */}
                <div className="absolute top-4 right-4">
                  <svg className="w-5 h-5 text-[#4285F4]" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Reviews Button */}
        <div
          className={`mt-12 text-center transition-all duration-1000 delay-700 ${
            isVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }`}
        >
          <a
            href="https://www.google.co.th/maps/place/%E0%B8%A3%E0%B9%89%E0%B8%B2%E0%B8%99%E0%B8%88%E0%B8%B4%E0%B9%89%E0%B8%99%E0%B8%8B%E0%B8%B6+%E0%B8%8A%E0%B8%B2%E0%B8%9A%E0%B8%B9+%E0%B8%81%E0%B8%A3%E0%B8%B0%E0%B8%9A%E0%B8%B5%E0%B9%88/@8.0656352,98.9132555,19z"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1A1A1A] border border-[#D4AF37]/30 text-white hover:bg-[#D4AF37]/10 hover:border-[#FFD700] transition-all duration-300"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            <span>ดูรีวิวทั้งหมดบน Google Maps</span>
          </a>
        </div>
      </div>
    </section>
  );
}
