"use client";

import { useState, useEffect } from "react";

interface MenuModalProps {
  isOpen: boolean;
  onClose: () => void;
  menuName: string;
  imageFolder: string;
  totalImages: number;
  startIndex?: number; // Starting image number (default: 1)
}

export default function MenuModal({
  isOpen,
  onClose,
  menuName,
  imageFolder,
  totalImages,
  startIndex = 1,
}: MenuModalProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Calculate actual image number
  const actualImageNumber = startIndex + currentIndex;

  // Reset index when open
  useEffect(() => {
    if (isOpen) {
      setCurrentIndex(0);
    }
  }, [isOpen]);

  // Close on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prevImage();
      if (e.key === "ArrowRight") nextImage();
    };

    if (isOpen) {
      window.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }

    return () => {
      window.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "auto";
    };
  }, [isOpen, currentIndex]);

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % totalImages);
  };

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + totalImages) % totalImages);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/90 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative z-10 w-full max-w-5xl mx-4">
        {/* Header with Close Button */}
        <div className="flex items-center justify-between mb-4 px-2">
          <div className="flex-1">
            <h3 className="text-2xl font-bold text-gradient-gold">{menuName}</h3>
            <p className="text-[#A3A3A3] text-sm mt-1">
              รูปที่ {currentIndex + 1} / {totalImages}
            </p>
          </div>
          {/* Close Button */}
          <button
            onClick={onClose}
            className="text-white/70 hover:text-white transition-colors p-2 hover:bg-white/10 rounded-full"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Image Container */}
        <div className="relative bg-[#1A1A1A] rounded-2xl overflow-hidden border border-[#D4AF37]/30">
          {/* Main Image */}
          <div className="relative aspect-[16/10] md:aspect-[16/9]">
            <img
              src={`/images/${imageFolder}/${actualImageNumber}.jpg`}
              alt={`${menuName} - รูป ${actualImageNumber}`}
              className="w-full h-full object-contain bg-black/50"
              onError={(e) => {
                // If image not found, show placeholder
                (e.target as HTMLImageElement).src = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect fill='%231A1A1A' width='400' height='300'/%3E%3Ctext fill='%23D4AF37' x='50%25' y='50%25' text-anchor='middle' dy='.3em' font-size='14'%3Eใส่รูป ${imageFolder}/${actualImageNumber}.jpg%3C/text%3E%3C/svg%3E`;
              }}
            />
          </div>

          {/* Navigation Arrows */}
          {totalImages > 1 && (
            <>
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/60 border border-[#D4AF37]/30 text-white hover:bg-[#D4AF37] hover:text-black transition-all flex items-center justify-center"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/60 border border-[#D4AF37]/30 text-white hover:bg-[#D4AF37] hover:text-black transition-all flex items-center justify-center"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </>
          )}
        </div>

        {/* Thumbnail Navigation */}
        {totalImages > 1 && (
          <div className="flex justify-center gap-2 mt-4 flex-wrap">
            {[...Array(totalImages)].map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentIndex
                    ? "bg-[#FFD700] w-8"
                    : "bg-[#404040] hover:bg-[#606060]"
                }`}
              />
            ))}
          </div>
        )}

        {/* Swipe hint for mobile */}
        <p className="text-center text-[#737373] text-xs mt-4 md:hidden">
          ปัดซ้าย/ขวาเพื่อเลื่อนรูป
        </p>
      </div>
    </div>
  );
}
