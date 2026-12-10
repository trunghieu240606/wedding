import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, Expand, Film, X } from 'lucide-react';
import { getSideData, weddingData } from '../config/weddingData';

gsap.registerPlugin(ScrollTrigger);

/**
 * 4. Cốt truyện & Album Điện Ảnh (Xen kẽ tương phản Dark #0B0B0C ↔ Light #F7F4EF):
 * - Bản Nhà Trai: Xếp khối Nhà Trai lên trước / bên trái, Nhà Gái bên phải + câu báo tin Lễ Thành Hôn con trai
 * - Bản Nhà Gái: Đảo khối Nhà Gái lên trước / bên trái, Nhà Trai bên phải + câu báo tin Lễ Vu Quy con gái
 */
export default function StoryAndGallery({ side = 'trai', onLightboxChange }) {
  const rootRef = useRef(null);
  const videoFrameRef = useRef(null);
  const videoMediaRef = useRef(null);

  const [reelIdx, setReelIdx] = useState(0);
  const [activePhotoIdx, setActivePhotoIdx] = useState(null);
  const [swipeX, setSwipeX] = useState(0);
  const touchStartRef = useRef({ x: null, y: null });

  const sideData = getSideData(side);
  const { first, second } = sideData.coupleDisplay;
  const { parents } = sideData;
  const story = weddingData.storyCommon;
  const videoConfig = sideData.video || story.video;
  const { editorialGallery } = weddingData;

  const photos = sideData.photos || editorialGallery?.photos || [];
  const reelSlides = videoConfig?.reelSlides?.length
    ? videoConfig.reelSlides
    : [videoConfig?.poster].filter(Boolean);
  const hasVideoFile = Boolean(videoConfig?.url);
  const isLightboxOpen = activePhotoIdx !== null;

  useEffect(() => {
    onLightboxChange?.(isLightboxOpen);
  }, [isLightboxOpen, onLightboxChange]);

  useEffect(() => {
    if (hasVideoFile || reelSlides.length <= 1) return;
    const timer = window.setInterval(() => {
      setReelIdx((prev) => (prev + 1) % reelSlides.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [hasVideoFile, reelSlides.length]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.story-dark-reveal',
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.story-dark-block',
            start: 'top 78%',
          },
        }
      );

      if (videoFrameRef.current && videoMediaRef.current) {
        gsap.fromTo(
          videoMediaRef.current,
          { yPercent: -8, scale: 1.12 },
          {
            yPercent: 8,
            scale: 1.12,
            ease: 'none',
            scrollTrigger: {
              trigger: videoFrameRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      gsap.fromTo(
        '.editorial-light-reveal',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.editorial-cream-block',
            start: 'top 78%',
          },
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const closeLightbox = useCallback(() => {
    setActivePhotoIdx(null);
    setSwipeX(0);
  }, []);

  const prevPhoto = useCallback(() => {
    if (!photos.length) return;
    setSwipeX(0);
    setActivePhotoIdx((i) => (i === null ? 0 : (i - 1 + photos.length) % photos.length));
  }, [photos.length]);

  const nextPhoto = useCallback(() => {
    if (!photos.length) return;
    setSwipeX(0);
    setActivePhotoIdx((i) => (i === null ? 0 : (i + 1) % photos.length));
  }, [photos.length]);

  useEffect(() => {
    if (!isLightboxOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') prevPhoto();
      if (e.key === 'ArrowRight') nextPhoto();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isLightboxOpen, closeLightbox, prevPhoto, nextPhoto]);

  const handleTouchStart = (e) => {
    if (e.touches.length !== 1) return;
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleTouchMove = (e) => {
    if (touchStartRef.current.x === null || e.touches.length !== 1) return;
    const dx = e.touches[0].clientX - touchStartRef.current.x;
    const dy = e.touches[0].clientY - touchStartRef.current.y;
    if (Math.abs(dx) > Math.abs(dy)) {
      setSwipeX(dx * 0.65);
    }
  };

  const handleTouchEnd = (e) => {
    if (touchStartRef.current.x === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartRef.current.x;
    const dx = endX - touchStartRef.current.x;
    touchStartRef.current = { x: null, y: null };

    if (dx > 50) prevPhoto();
    else if (dx < -50) nextPhoto();
    else setSwipeX(0);
  };

  const currentPhoto = activePhotoIdx !== null ? photos[activePhotoIdx] : null;
  const familyColumns = [parents.primary, parents.secondary];

  return (
    <div ref={rootRef}>
      {/* =====================================================================
          PHẦN 4A: MẢNG NỀN ĐEN ĐIỆN ẢNH (#0B0B0C) — LỜI NGỎ, 2 HỌ & PHIM PARALLAX
         ===================================================================== */}
      <section
        id="story"
        className="story-dark-block relative bg-obsidian text-cream py-20 sm:py-28 px-4 sm:px-8"
      >
        <div className="max-w-4xl mx-auto">
          {/* Lời Ngỏ */}
          <div className="text-center max-w-2xl mx-auto space-y-5 mb-14">
            <p className="story-dark-reveal text-[11px] tracking-[0.38em] uppercase text-gold font-medium">
              {story.eyebrow}
            </p>
            <h2 className="story-dark-reveal font-serif text-3xl sm:text-5xl font-medium leading-tight text-cream">
              {story.title}
            </h2>
            <div className="story-dark-reveal w-16 h-px bg-gold/50 mx-auto" />
            <p className="story-dark-reveal text-sm sm:text-base text-cream/75 leading-relaxed font-light">
              {story.prologue}
            </p>
            <p className="story-dark-reveal font-display italic text-lg sm:text-xl text-gold-light pt-1">
              {story.signatureQuote}
            </p>
          </div>

          {/* Thông tin Gia Đình Hai Họ (Tự động xếp họ chính lên trước / bên trái theo side) */}
          <div className="story-dark-reveal relative border border-gold/25 bg-obsidian-soft/90 p-6 sm:p-11 mb-16 shadow-cinema">
            {/* Câu dẫn mời đúng vai vế Nhà Trai (con trai chúng tôi) / Nhà Gái (con gái chúng tôi) */}
            <div className="text-center max-w-xl mx-auto pb-8 mb-8 border-b border-gold/20 space-y-2">
              <p className="text-xs sm:text-sm uppercase tracking-[0.22em] text-gold-light font-medium">
                {parents.invitationHeading}
              </p>
              <p className="text-xs sm:text-[13.5px] text-cream/70">
                {parents.invitationSubnote}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-12 relative items-stretch">
              <div
                aria-hidden="true"
                className="hidden sm:block absolute left-1/2 top-2 bottom-2 -translate-x-1/2 w-px bg-gradient-to-b from-transparent via-gold/40 to-transparent"
              />

              {familyColumns.map((fam, idx) => (
                <React.Fragment key={fam.sideKey}>
                  {idx === 1 && (
                    <div className="sm:hidden w-24 h-px bg-gold/30 mx-auto" />
                  )}

                  <div className="text-center flex flex-col justify-between space-y-3">
                    <div className="space-y-2.5">
                      <span className="inline-block text-[11px] tracking-[0.3em] uppercase text-gold border-b border-gold/35 pb-1">
                        {fam.title}
                      </span>
                      <div className="pt-1 space-y-1 text-[15px] sm:text-base text-cream font-medium min-h-[48px] flex flex-col justify-center">
                        {fam.father && <p>{fam.father}</p>}
                        {fam.mother && <p>{fam.mother}</p>}
                      </div>
                      <p className="text-xs text-cream/65 leading-relaxed">
                        {fam.location}
                      </p>
                    </div>

                    <div className="pt-3">
                      <p className="text-[10px] uppercase tracking-[0.24em] text-gold-light/70">
                        {fam.personRole}
                      </p>
                      <p className="font-serif text-2xl sm:text-3xl text-cream mt-0.5">
                        {fam.personFullName}
                      </p>
                    </div>
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Khung Video Pre-wedding hoặc Thước Phim Ken Burns Widescreen Parallax */}
          <div className="story-dark-reveal space-y-3">
            <div className="flex items-center justify-between text-[10px] sm:text-xs tracking-[0.26em] uppercase text-gold-light/75 px-1">
              <span className="inline-flex items-center gap-2">
                <Film className="w-3.5 h-3.5 text-gold stroke-[1.6]" />
                <span>
                  {videoConfig.caption} • {first.shortName.toUpperCase()} &amp;{' '}
                  {second.shortName.toUpperCase()}
                </span>
              </span>
              <span className="hidden sm:inline text-cream/45">2.39:1 CINEMASCOPE</span>
            </div>

            <div
              ref={videoFrameRef}
              className="group relative aspect-video w-full overflow-hidden border border-gold/35 bg-obsidian shadow-cinema"
            >
              {hasVideoFile ? (
                <div ref={videoMediaRef} className="w-full h-full relative will-change-transform">
                  <video
                    src={videoConfig.url}
                    poster={videoConfig.poster}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <>
                  {/* Lớp 1: Các slide ngang widescreen & nền mờ điện ảnh cho slide dọc/vuông */}
                  <div ref={videoMediaRef} className="w-full h-full relative will-change-transform">
                    {reelSlides.map((slideItem, idx) => {
                      const slideSrc =
                        typeof slideItem === 'string' ? slideItem : slideItem.src;
                      const isPortrait =
                        typeof slideItem === 'object' && slideItem.mode === 'portrait';
                      const isActive = idx === reelIdx;

                      if (isPortrait) {
                        return (
                          <div
                            key={`${slideSrc}-bg-${idx}`}
                            className={`absolute inset-0 transition-opacity duration-[1500ms] ease-out ${
                              isActive ? 'opacity-100' : 'opacity-0'
                            }`}
                          >
                            {/* Phông nền ánh sáng mờ (Ambient Studio Backdrop) lấp đầy khung 16:9 */}
                            <img
                              src={slideSrc}
                              alt=""
                              aria-hidden="true"
                              className="w-full h-full object-cover object-center scale-125 blur-2xl opacity-55 saturate-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-r from-obsidian/80 via-obsidian/30 to-obsidian/80" />
                          </div>
                        );
                      }

                      return (
                        <img
                          key={`${slideSrc}-${idx}`}
                          src={slideSrc}
                          alt={`Thước phim cưới ${idx + 1}`}
                          className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-[1800ms] ease-out ${
                            isActive ? 'opacity-100 scale-105' : 'opacity-0 scale-100'
                          }`}
                        />
                      );
                    })}
                  </div>

                  {/* Lớp 2: Khung Matte Portrait trung tâm sắc nét (không bị cắt đầu/váy trong khung 16:9) */}
                  {reelSlides.map((slideItem, idx) => {
                    const isPortrait =
                      typeof slideItem === 'object' && slideItem.mode === 'portrait';
                    if (!isPortrait) return null;
                    const slideSrc = slideItem.src;
                    const isActive = idx === reelIdx;

                    return (
                      <div
                        key={`${slideSrc}-fg-${idx}`}
                        className={`pointer-events-none absolute inset-0 z-10 flex items-center justify-center py-2.5 sm:py-4 px-6 transition-all duration-[1400ms] ease-out ${
                          isActive
                            ? 'opacity-100 scale-100'
                            : 'opacity-0 scale-[0.97]'
                        }`}
                      >
                        {/* Họa tiết đường chỉ vàng cân hai bên cánh gà khung Cinema */}
                        <div className="hidden sm:flex flex-col items-end pr-6 text-right opacity-55">
                          <span className="w-10 h-px bg-gold/60 mb-2" />
                          <span className="font-serif italic text-xs tracking-[0.22em] text-gold-light">
                            {first.shortName}
                          </span>
                        </div>

                        <div className="relative h-full flex items-center justify-center border border-gold/45 bg-obsidian/40 p-1 sm:p-1.5 shadow-[0_14px_45px_rgba(0,0,0,0.8)]">
                          <img
                            src={slideSrc}
                            alt={`Khung hình kỷ niệm ${idx + 1}`}
                            className="h-full w-auto max-w-full object-contain"
                          />
                        </div>

                        <div className="hidden sm:flex flex-col items-start pl-6 text-left opacity-55">
                          <span className="w-10 h-px bg-gold/60 mb-2" />
                          <span className="font-serif italic text-xs tracking-[0.22em] text-gold-light">
                            {second.shortName}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </>
              )}

              <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-obsidian/70 via-transparent to-obsidian/25" />
              <div className="absolute bottom-3 left-4 right-4 z-30 flex items-center justify-between text-[10px] tracking-[0.24em] uppercase text-cream/80">
                <span className="pointer-events-none">CINEMA ARCHIVE</span>
                {!hasVideoFile && reelSlides.length > 1 && (
                  <div className="flex items-center gap-1.5">
                    {reelSlides.map((_, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setReelIdx(i)}
                        aria-label={`Chuyển tới khung phim ${i + 1}`}
                        className={`h-1.5 rounded-full transition-all duration-500 ${
                          i === reelIdx ? 'w-6 bg-gold-light' : 'w-2 bg-white/35 hover:bg-white/60'
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          PHẦN 4B: MẢNG NỀN TRẮNG KEM TẠP CHÍ (#F7F4EF) — EDITORIAL MASONRY & LIGHTBOX
         ===================================================================== */}
      <section className="editorial-cream-block relative bg-cream text-cream-ink py-20 sm:py-28 px-4 sm:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="editorial-light-reveal flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-cream-ink/15 pb-7 mb-10">
            <div>
              <p className="text-[11px] tracking-[0.34em] uppercase text-[#8A6D1F] font-medium mb-2">
                {editorialGallery.eyebrow}
              </p>
              <h2 className="font-serif text-4xl sm:text-6xl font-medium text-cream-ink tracking-tight">
                {editorialGallery.title}
              </h2>
            </div>
            <p className="font-serif italic text-base sm:text-lg text-cream-muted max-w-xs">
              {first.shortName} &amp; {second.shortName} — Ấn bản {sideData.ceremonyTitle}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-12 gap-3.5 sm:gap-5 items-stretch">
            {photos[0] && (
              <PhotoCard
                photo={photos[0]}
                onClick={() => setActivePhotoIdx(0)}
                className="col-span-2 sm:col-span-1 md:col-span-7 aspect-[3/4]"
              />
            )}

            <div className="col-span-2 sm:col-span-1 md:col-span-5 flex flex-col justify-between gap-4 sm:gap-5">
              <div className="editorial-light-reveal bg-cream-warm/85 border border-cream-ink/10 p-6 sm:p-8 flex flex-col justify-center">
                <span className="font-serif text-4xl text-[#9A7B1C] leading-none mb-2">“</span>
                <p className="font-serif italic text-2xl sm:text-[27px] leading-snug text-cream-ink">
                  {editorialGallery.interludeQuote.replace(/[“”]/g, '')}
                </p>
                <span className="mt-5 w-12 h-px bg-[#9A7B1C]/60" />
              </div>

              {photos[1] && (
                <PhotoCard
                  photo={photos[1]}
                  onClick={() => setActivePhotoIdx(1)}
                  className="w-full aspect-[3/4] flex-1"
                />
              )}
            </div>

            {photos[2] && (
              <PhotoCard
                photo={photos[2]}
                onClick={() => setActivePhotoIdx(2)}
                className="col-span-1 md:col-span-4 aspect-[3/4]"
              />
            )}

            {photos[3] && (
              <PhotoCard
                photo={photos[3]}
                onClick={() => setActivePhotoIdx(3)}
                className="col-span-1 md:col-span-8 aspect-[3/4] md:aspect-[3/2]"
              />
            )}

            {photos[4] && (
              <PhotoCard
                photo={photos[4]}
                onClick={() => setActivePhotoIdx(4)}
                className="col-span-1 md:col-span-5 aspect-[3/4]"
              />
            )}

            <div className="editorial-light-reveal hidden md:flex md:col-span-2 items-center justify-center border-y border-cream-ink/15 py-6">
              <p className="font-serif uppercase tracking-[0.38em] text-xs text-cream-muted [writing-mode:vertical-rl] rotate-180">
                {first.shortName.toUpperCase()} &amp; {second.shortName.toUpperCase()} •{' '}
                {sideData.weddingDate.displayDots}
              </p>
            </div>

            {photos[5] && (
              <PhotoCard
                photo={photos[5]}
                onClick={() => setActivePhotoIdx(5)}
                className="col-span-1 md:col-span-5 aspect-[3/4]"
              />
            )}

            {photos.slice(6).map((extraPhoto, offset) => (
              <PhotoCard
                key={extraPhoto.id || offset + 6}
                photo={extraPhoto}
                onClick={() => setActivePhotoIdx(offset + 6)}
                className="col-span-1 md:col-span-3 aspect-[3/4]"
              />
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          LIGHTBOX TOÀN MÀN HÌNH NÉT CĂNG
         ===================================================================== */}
      {isLightboxOpen && currentPhoto && (
        <div
          data-lenis-prevent
          role="dialog"
          aria-modal="true"
          aria-label="Trình xem ảnh cưới toàn màn hình"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-50 bg-obsidian/95 backdrop-blur-lg flex flex-col justify-between p-4 sm:p-8 select-none"
        >
          <div className="flex items-center justify-between text-cream z-10">
            <span className="font-serif tracking-[0.28em] text-xs sm:text-sm text-gold-light">
              {String(activePhotoIdx + 1).padStart(2, '0')} /{' '}
              {String(photos.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Đóng ảnh phóng to"
              className="w-10 h-10 rounded-full border border-gold/35 bg-white/5 flex items-center justify-center text-cream hover:bg-gold hover:text-obsidian transition-colors"
            >
              <X className="w-5 h-5 stroke-[1.75]" />
            </button>
          </div>

          <div
            onClick={(e) => {
              if (e.target === e.currentTarget) closeLightbox();
            }}
            className="relative flex-1 flex items-center justify-center my-3 overflow-hidden"
          >
            <button
              type="button"
              onClick={prevPhoto}
              aria-label="Ảnh trước"
              className="hidden sm:flex absolute left-2 z-10 w-11 h-11 rounded-full border border-gold/35 bg-obsidian/70 items-center justify-center text-cream hover:border-gold hover:text-gold-light transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <img
              key={currentPhoto.id || activePhotoIdx}
              src={currentPhoto.src}
              alt={currentPhoto.alt}
              style={{
                transform: `translate3d(${swipeX}px, 0, 0)`,
                transition: swipeX === 0 ? 'transform 0.26s ease-out' : 'none',
              }}
              className="max-h-[76dvh] max-w-full object-contain border border-gold/30 shadow-cinema"
            />

            <button
              type="button"
              onClick={nextPhoto}
              aria-label="Ảnh kế tiếp"
              className="hidden sm:flex absolute right-2 z-10 w-11 h-11 rounded-full border border-gold/35 bg-obsidian/70 items-center justify-center text-cream hover:border-gold hover:text-gold-light transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div className="text-center space-y-3 z-10">
            {currentPhoto.caption && (
              <p className="font-serif italic text-base sm:text-xl text-gold-light">
                {currentPhoto.caption}
              </p>
            )}
            <div className="flex sm:hidden items-center justify-center gap-5 text-cream/75">
              <button
                type="button"
                onClick={prevPhoto}
                className="px-3.5 py-1.5 rounded-full border border-gold/30 text-xs uppercase tracking-wider"
              >
                ← Trước
              </button>
              <span className="text-[10px] tracking-[0.22em] uppercase text-cream/45">
                Vuốt qua lại
              </span>
              <button
                type="button"
                onClick={nextPhoto}
                className="px-3.5 py-1.5 rounded-full border border-gold/30 text-xs uppercase tracking-wider"
              >
                Tiếp →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function PhotoCard({ photo, onClick, className = '' }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Phóng to ảnh ${photo.caption || photo.alt}`}
      className={`editorial-light-reveal group relative overflow-hidden bg-cream-warm shadow-editorialLight text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9A7B1C] ${className}`}
    >
      <img
        src={photo.src}
        alt={photo.alt}
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 p-3 sm:p-4 bg-gradient-to-t from-black/65 via-black/15 to-transparent flex items-end justify-between gap-2">
        <span className="font-serif italic text-xs sm:text-sm text-cream/95 truncate">
          {photo.caption}
        </span>
        <Expand className="w-3.5 h-3.5 text-gold-light shrink-0 opacity-80 group-hover:opacity-100 transition-opacity" />
      </div>
    </button>
  );
}
