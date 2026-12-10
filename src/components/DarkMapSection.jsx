import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, MapPin, Navigation } from 'lucide-react';
import { getSideData } from '../config/weddingData';

gsap.registerPlugin(ScrollTrigger);

/**
 * 6. Bản Đồ Dark-Mode & Chỉ Đường Riêng Từng Bên (`side="trai"` hoặc `side="gai"`):
 * - Hiển thị đúng địa điểm, địa chỉ, iframe bản đồ Dark-mode và link Google Maps riêng của nhà đó.
 */
export default function DarkMapSection({ side = 'trai' }) {
  const sectionRef = useRef(null);
  const sideData = getSideData(side);
  const { location } = sideData;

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

  return (
    <section
      id="location"
      ref={sectionRef}
      className="relative bg-obsidian text-cream py-16 sm:py-24 px-4 sm:px-8 border-t border-gold/15"
    >
      <div className="max-w-4xl mx-auto">
        <div className="map-dark-reveal text-center max-w-xl mx-auto mb-9 space-y-3">
          <p className="text-[11px] tracking-[0.38em] uppercase text-gold font-medium">
            {location.eyebrow}
          </p>

          <h2 className="font-serif text-3xl sm:text-5xl font-medium text-cream pt-1">
            {location.venueName}
          </h2>
          <p className="font-serif italic text-lg sm:text-xl text-gold-light">
            {location.hallName}
          </p>
          <p className="inline-flex items-start justify-center gap-2 text-sm sm:text-base text-cream/90 font-medium leading-relaxed pt-1">
            <MapPin className="w-4 h-4 text-gold shrink-0 mt-1 stroke-[1.8]" />
            <span>{location.address}</span>
          </p>
          <p className="text-xs text-cream/55">{location.guidanceNote}</p>
        </div>

        {/* Khung Bản Đồ Google Maps Dark-Mode + Chấm Radar Định Vị Vàng Kim */}
        <div className="map-dark-reveal relative w-full h-[320px] sm:h-[400px] border border-gold/40 bg-obsidian-card shadow-cinema overflow-hidden">
          <iframe
            key={sideData.sideKey}
            title={`Bản đồ ${location.venueName}`}
            src={location.embedMapUrl}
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
            RADAR ĐỊNH VỊ • {location.address}
          </div>
        </div>

        {/* Nút Mở Google Maps Chỉ Đường */}
        <div className="map-dark-reveal mt-8 text-center">
          <a
            href={location.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-champagne-shimmer inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-gradient-to-r from-[#B68F25] via-gold to-[#DFBD56] text-obsidian font-semibold text-xs sm:text-sm uppercase tracking-[0.22em] shadow-goldGlow transition-transform duration-300 hover:scale-[1.02] active:scale-[0.98]"
          >
            <Navigation className="w-4 h-4 stroke-[2]" />
            <span>Mở Google Maps Chỉ Đường</span>
            <ExternalLink className="w-3.5 h-3.5 stroke-[2] opacity-80" />
          </a>
        </div>
      </div>
    </section>
  );
}
