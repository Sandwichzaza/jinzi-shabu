"use client";

import { useEffect, useRef, useState } from "react";
import MenuModal from "./MenuModal";

const menuItems = [
  {
    id: 1,
    name: "ชุดมาตรฐาน",
    nameEn: "Standard Set",
    price: "299",
    image: "/images/set1/1.jpg",
    badge: "เริ่มต้น",
    badgeColor: "bg-[#D4AF37]",
    description: "หมูสไลซ์คุณภาพดี ผักสด เครื่องเคียงครบเซ็ต รวมเครื่องดื่มและของหวาน",
    imageFolder: "set1",
    totalImages: 10,
    startIndex: 1,
  },
  {
    id: 2,
    name: "ชุดซีฟู้ด",
    nameEn: "Seafood Set",
    price: "459",
    image: "/images/set2/11.jpg",
    badge: "ยอดนิยม",
    badgeColor: "bg-[#DC2626]",
    description: "กุ้งไซร์ใหญ่จากทะเลวันต่อวัน หอย ปลาหมึก รวมเครื่องดื่มและของหวาน",
    imageFolder: "set2",
    totalImages: 2,
    startIndex: 11,
  },
  {
    id: 3,
    name: "ชุดพรีเมี่ยม",
    nameEn: "Premium Set",
    price: "699+",
    image: "/images/set3/13.jpg",
    badge: "แนะนำ",
    badgeColor: "bg-[#FFD700] text-black",
    description: "เนื้อพรีเมี่ยม ซาซิมิไม่อั้น กุ้งดองซีอิ๊วญี่ปุ่น แซลมอน รวมทุกอย่าง",
    imageFolder: "set3",
    totalImages: 2,
    startIndex: 13,
  },
];

export default function Menu() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedMenu, setSelectedMenu] = useState<(typeof menuItems)[0] | null>(null);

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

  const openMenuModal = (menu: (typeof menuItems)[0]) => {
    setSelectedMenu(menu);
    setModalOpen(true);
  };

  const closeMenuModal = () => {
    setModalOpen(false);
    setSelectedMenu(null);
  };

  return (
    <>
      <section
        id="menu"
        ref={sectionRef}
        className="relative py-24 md:py-32 overflow-hidden"
      >
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-black via-[#7F1D1D]/30 to-black" />

        {/* Decorative Elements */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-[#FFD700]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-[#DC2626]/10 rounded-full blur-3xl" />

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
              OUR MENU
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
              เลือก<span className="text-gradient-gold">ชุด</span>ที่ใช่สำหรับคุณ
            </h2>
            <p className="text-[#A3A3A3] mt-4 max-w-2xl mx-auto">
              อิ่มฟินๆ จุกจุกกับเมนูเด็ด ราคาเริ่มต้นเพียง 299 บาท รวมเครื่องดื่มและของหวาน 🥤🍨
            </p>
          </div>

          {/* Menu Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {menuItems.map((item, index) => (
              <div
                key={item.id}
                className={`group relative bg-[#1A1A1A] rounded-2xl overflow-hidden card-hover border border-[#D4AF37]/20 transition-all duration-700 ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-10"
                }`}
                style={{ transitionDelay: `${200 + index * 150}ms` }}
              >
                {/* Image Container */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-transparent to-transparent" />

                  {/* Badge */}
                  {item.badge && (
                    <div
                      className={`absolute top-4 right-4 ${item.badgeColor} px-3 py-1 rounded-full text-white text-xs font-medium shadow-lg`}
                    >
                      {item.badge}
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6">
                  <p className="text-[#737373] text-xs uppercase tracking-wider mb-1">
                    {item.nameEn}
                  </p>
                  <h3 className="text-xl font-bold text-white mb-2">{item.name}</h3>
                  <p className="text-[#A3A3A3] text-sm mb-4 line-clamp-2">
                    {item.description}
                  </p>

                  {/* Price & CTA */}
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[#737373] text-sm">ราคา</span>
                      <p className="text-3xl font-bold text-gradient-gold">
                        ฿{item.price}
                      </p>
                    </div>
                    <button
                      onClick={() => openMenuModal(item)}
                      className="px-6 py-2.5 rounded-full bg-[#DC2626] text-white text-sm font-medium hover:bg-[#EF4444] transition-all duration-300 hover:shadow-[0_0_20px_rgba(220,38,38,0.4)]"
                    >
                      เมนู
                    </button>
                  </div>
                </div>

                {/* Hover Border Effect */}
                <div className="absolute inset-0 rounded-2xl border-2 border-[#FFD700] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </div>
            ))}
          </div>

          {/* Unlimited Time Note */}
          <div
            className={`mt-8 text-center transition-all duration-1000 delay-700 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1A1A1A] border border-[#D4AF37]/30">
              <span className="text-2xl">🍴</span>
              <span className="text-[#FFD700] font-medium">ทานได้ไม่จำกัดเวลา!</span>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Modal */}
      {selectedMenu && (
        <MenuModal
          isOpen={modalOpen}
          onClose={closeMenuModal}
          menuName={selectedMenu.name}
          imageFolder={selectedMenu.imageFolder}
          totalImages={selectedMenu.totalImages}
          startIndex={selectedMenu.startIndex}
        />
      )}
    </>
  );
}
