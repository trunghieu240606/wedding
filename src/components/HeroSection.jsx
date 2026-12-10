import React, { Suspense, lazy, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ChevronDown } from 'lucide-react';
import { getSideData, weddingData } from '../config/weddingData';

const DiamondRing3D = lazy(() => import('./DiamondRing3D'));

/**
 * 3. Hero Section (Nền Đỏ Rượu Vang #3A0711 -> #1E0308 + Nhẫn Kim Cương 3D):
 * - Tự động hiển thị "Lễ Thành Hôn" (Chú Rể trước - Cô Dâu sau) ở bản Nhà Trai
 *   hoặc "Lễ Vu Quy" (Cô Dâu trước - Chú Rể sau) ở bản Nhà Gái.
 */
export default function HeroSection({ side = 'trai', isReady, onScrollNext }) {
  const heroRef = useRef(null);
  const animatedRef = useRef(false);

  useEffect(() => {
    if (!isReady || animatedRef.current) return;
    animatedRef.current = true;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-ring-stage',
        { opacity: 0, scale: 0.9, y: 20 },
        { opacity: 1, scale: 1, y: 0, duration: 1.25, ease: 'power3.out' }
      );

      gsap.fromTo(
        '.hero-stagger-item',
        { y: 38, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.0,
          stagger: 0.15,
          ease: 'power3.out',
          delay: 0.15,
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, [isReady]);

  const { meta } = weddingData;
  const sideData = getSideData(side);
  const { first, second } = sideData.coupleDisplay;
  const { weddingDate } = sideData;

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-[100svh] w-full bg-burgundy-cinema flex flex-col items-center justify-between pt-20 pb-10 px-4 sm:px-8 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3.5 sm:inset-7 border border-gold/15"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] sm:w-[460px] sm:h-[460px] rounded-full bg-[#7A1126]/35 blur-[95px]"
      />

      {/* Tiêu đề Nghi Lễ theo từng nhà + Save The Date */}
      <div className="relative z-10 text-center mt-2 sm:mt-4">
        <p className="hero-stagger-item text-[11px] sm:text-xs tracking-[0.42em] uppercase text-gold-light/85 font-medium">
          {sideData.ceremonyTitle} • {meta.saveTheDateLabel}
        </p>
        <h2 className="hero-stagger-item font-serif italic text-2xl sm:text-4xl text-gold-gradient tracking-[0.08em] mt-2">
          {sideData.ceremonyTitle}
        </h2>
      </div>

      {/* Sân khấu Canvas 3D Nhẫn Kim Cương Xoay Chậm */}
      <div className="hero-ring-stage relative z-10 w-full max-w-xl my-auto min-h-[300px] sm:min-h-[370px] flex items-center justify-center">
        <Suspense
          fallback={
            <div className="w-24 h-24 rounded-full border border-gold/30 animate-pulse bg-gold/5" />
          }
        >
          <DiamondRing3D />
        </Suspense>
      </div>

      {/* Tên Cặp Đôi (đảo thứ tự chuẩn theo Nhà Trai / Nhà Gái) + Ngày Giờ riêng */}
      <div className="relative z-10 text-center max-w-4xl mx-auto space-y-4 px-2">
        <h1 className="hero-stagger-item font-serif text-4xl sm:text-6xl md:text-7xl font-medium tracking-wide text-cream leading-[1.14]">
          <span className="whitespace-nowrap">{first.shortName}</span>
          <span className="inline-block mx-3 sm:mx-4 font-display italic text-gold font-normal text-3xl sm:text-5xl align-middle">
            &amp;
          </span>
          <span className="whitespace-nowrap">{second.shortName}</span>
        </h1>

        <div className="hero-stagger-item flex items-center justify-center gap-3">
          <span className="w-12 sm:w-20 h-px bg-gradient-to-r from-transparent to-gold/70" />
          <span className="w-1.5 h-1.5 rotate-45 bg-gold" />
          <span className="w-12 sm:w-20 h-px bg-gradient-to-l from-transparent to-gold/70" />
        </div>

        <div className="hero-stagger-item space-y-1">
          <p className="font-serif text-2xl sm:text-3xl tracking-[0.26em] text-gold-light font-medium">
            {weddingDate.displayDots}
          </p>
          <p className="text-xs sm:text-sm text-cream/75 tracking-wide">
            {weddingDate.solarText} • <span className="italic">{weddingDate.lunarText}</span>
          </p>
        </div>

        <div className="hero-stagger-item pt-3">
          <button
            type="button"
            onClick={() => onScrollNext && onScrollNext('#story')}
            aria-label="Cuộn xuống xem câu chuyện"
            className="inline-flex flex-col items-center gap-1 text-gold-light/70 hover:text-gold-light transition-colors"
          >
            <span className="text-[9.5px] uppercase tracking-[0.3em]">Khám phá</span>
            <ChevronDown className="w-4 h-4 animate-bounce stroke-[1.5]" />
          </button>
        </div>
      </div>
    </section>
  );
}
