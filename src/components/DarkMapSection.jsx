import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, MapPin, Navigation } from 'lucide-react';
import { weddingData } from '../config/weddingData';

gsap.registerPlugin(ScrollTrigger);

/**
 * 6. Bản Đồ Dark-Mode & Chỉ Đường (Hỗ trợ chuyển đổi Nhà Trai & Nhà Gái):
 * - Khung bản đồ Google Maps áp dụng bộ lọc CSS Dark-mode
 * - Chấm Radar / Tia sáng vàng kim định vị ở tâm
 * - Nút nổi bật "Mở Google Maps Chỉ Đường" tới thẳng Tổ 9 P. Bình Thuận hoặc Thôn Nà Thài Xã Thanh Thủy
 */
export default function DarkMapSection() {
  const sectionRef = useRef(null);
  const [selectedSide, setSelectedSide] = useState('groom');

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.map-dark-reveal',
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const { location } = weddingData;
  const activeVenue = location.venues[selectedSide] || location.venues.groom;

  return (
    <section
      id="location"
      ref={sectionRef}
      className="relative bg-obsidian text-cream py-16 sm:py-24 px-4 sm:px-8 border-t border-gold/15"
    >
      <div className="max-w-4xl mx-auto">
        <div className="map-dark-reveal text-center max-w-xl mx-auto mb-8 space-y-3">
          <p className="text-[11px] tracking-[0.38em] uppercase text-gold font-medium">
            {location.eyebrow}
          </p>

          {/* Nút chuyển đổi Bản đồ Nhà Trai (02/01) / Nhà Gái (01/01) */}
          <div className="inline-grid grid-cols-2 p-1 bg-obsidian-card border border-gold/35 my-2">
            {(['groom', 'bride']).map((key) => {
              const v = location.venues[key];
              const isSelected = selectedSide === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSelectedSide(key)}
                  className={`px-4 sm:px-6 py-2 text-xs uppercase tracking-[0.16em] font-medium transition-all ${
                    isSelected
                      ? 'bg-gold text-obsidian shadow-sm'
                      : 'text-cream/70 hover:text-gold-light'
                  }`}
                >
                  {v.tabLabel}
                </button>
              );
            })}
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-medium text-cream pt-2">
            {activeVenue.venueName}
          </h2>
          <p className="font-serif italic text-lg sm:text-xl text-gold-light">
            {activeVenue.hallName}
          </p>
          <p className="inline-flex items-start justify-center gap-2 text-sm sm:text-base text-cream/90 font-medium leading-relaxed pt-1">
            <MapPin className="w-4 h-4 text-gold shrink-0 mt-1 stroke-[1.8]" />
            <span>{activeVenue.address}</span>
          </p>
          <p className="text-xs text-cream/55">{activeVenue.guidanceNote}</p>
        </div>

        {/* Khung Bản Đồ Google Maps Dark-Mode + Chấm Radar Định Vị Vàng Kim */}
        <div className="map-dark-reveal relative w-full h-[320px] sm:h-[400px] border border-gold/40 bg-obsidian-card shadow-cinema overflow-hidden">
          <iframe
            key={selectedSide}
            title={`Bản đồ ${activeVenue.venueName}`}
            src={activeVenue.embedMapUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full border-0 dark-mode-map-iframe"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 shadow-[inset_0_0_55px_rgba(11,11,12,0.75)]"
          />

          {/* Chấm Radar / Tia Sáng Định Vị Vàng Kim ở tâm bản đồ */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
          >
            <span className="absolute w-14 h-14 rounded-full border border-gold/80 bg-gold/15 animate-radar-ping" />
            <span
              style={{ animationDelay: '1.1s' }}
              className="absolute w-10 h-10 rounded-full border border-gold-light/70 animate-radar-ping"
            />
            <span className="absolute -top-9 w-px h-9 bg-gradient-to-t from-gold-light to-transparent" />
            <span className="relative w-3.5 h-3.5 rounded-full bg-gold-light border-2 border-obsidian shadow-[0_0_16px_4px_rgba(212,175,55,0.95)]" />
          </div>

          <div className="pointer-events-none absolute top-3 left-3 right-3 sm:right-auto px-3 py-1.5 bg-obsidian/85 backdrop-blur-md border border-gold/35 text-[10px] tracking-[0.2em] uppercase text-gold-light truncate">
            RADAR ĐỊNH VỊ • {activeVenue.address}
          </div>
        </div>

        {/* Nút Mở Google Maps Chỉ Đường */}
        <div className="map-dark-reveal mt-8 text-center">
          <a
            href={activeVenue.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-champagne-shimmer inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-gradient-to-r from-[#B68F25] via-gold to-[#DFBD56] text-obsidian font-semibold text-xs sm:text-sm uppercase tracking-[0.22em] shadow-goldGlow transition-transform duration-300 hover:scale-[1.02] active:scale-[0.98]"
          >
            <Navigation className="w-4 h-4 stroke-[2]" />
            <span>Mở Google Maps Chỉ Đường ({activeVenue.tabLabel})</span>
            <ExternalLink className="w-3.5 h-3.5 stroke-[2] opacity-80" />
          </a>
        </div>
      </div>
    </section>
  );
}
