import React, { useEffect, useState } from 'react';
import { weddingData } from '../config/weddingData';

const NAV_ITEMS = [
  { label: 'Câu chuyện', target: '#story' },
  { label: 'Lịch trình', target: '#timeline' },
  { label: 'Địa điểm', target: '#location' },
  { label: 'Gửi lời chúc', target: '#rsvp' },
];

/**
 * 2A. Sticky Glassmorphic Navbar:
 * - Kính mờ trong suốt (backdrop-blur-md) ghim trên cùng
 * - Hiển thị tên viết tắt cặp đôi & 4 nút cuộn nhanh mượt mà trên cả Mobile (Zalo/Messenger) & Desktop
 */
export default function Navbar({ onNavigate, visible }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = (e, selector) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(selector);
    } else {
      const el = document.querySelector(selector);
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
        visible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 -translate-y-4 pointer-events-none'
      } ${
        scrolled
          ? 'bg-obsidian/75 backdrop-blur-md border-b border-gold/20 py-2.5 shadow-lg'
          : 'bg-gradient-to-b from-obsidian/70 to-transparent backdrop-blur-[2px] py-3.5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-3.5 sm:px-8 flex items-center justify-between gap-2">
        {/* Tên viết tắt cặp đôi */}
        <a
          href="#hero"
          onClick={(e) => handleClick(e, '#hero')}
          className="font-serif text-base sm:text-xl font-semibold tracking-[0.22em] text-gold-light shrink-0 hover:text-gold transition-colors"
        >
          {weddingData.meta.monogram}
        </a>

        {/* Các nút cuộn nhanh (tối ưu vừa khít cả màn hình 360px không tràn ngang) */}
        <nav aria-label="Điều hướng thiệp cưới" className="flex items-center gap-2.5 sm:gap-7">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.target}
              href={item.target}
              onClick={(e) => handleClick(e, item.target)}
              className="text-[11px] sm:text-xs uppercase tracking-[0.12em] sm:tracking-[0.2em] text-cream/80 hover:text-gold-light transition-colors whitespace-nowrap py-1"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
