import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

import { weddingData } from './config/weddingData';
import IntroPreloader from './components/IntroPreloader';
import Navbar from './components/Navbar';
import MiniMusicPlayer from './components/MiniMusicPlayer';
import HeroSection from './components/HeroSection';
import StoryAndGallery from './components/StoryAndGallery';
import CountdownTimeline from './components/CountdownTimeline';
import DarkMapSection from './components/DarkMapSection';
import RsvpAndGiftSection from './components/RsvpAndGiftSection';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [isIntroDone, setIsIntroDone] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [isGiftModalOpen, setIsGiftModalOpen] = useState(false);

  const lenisRef = useRef(null);
  const musicRef = useRef(null);

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    if (window.location.hash) {
      window.history.replaceState(
        null,
        '',
        window.location.pathname + window.location.search
      );
    }
    window.scrollTo(0, 0);

    if (weddingData.meta?.pageTitle) {
      document.title = weddingData.meta.pageTitle;
    }
  }, []);

  // Khởi tạo cuộn trang quán tính Lenis đồng bộ 60fps với GSAP ScrollTrigger
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: false,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;
    lenis.scrollTo(0, { immediate: true, force: true });
    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Khóa cuộn nền khi đang chạy Preloader hoặc đang mở Lightbox / Gift Modal
  useEffect(() => {
    const locked = !isIntroDone || isLightboxOpen || isGiftModalOpen;
    const lenis = lenisRef.current;

    if (locked) {
      lenis?.stop();
      document.body.style.overflow = 'hidden';
    } else {
      lenis?.start();
      document.body.style.overflow = '';
      window.setTimeout(() => ScrollTrigger.refresh(), 120);
    }
  }, [isIntroDone, isLightboxOpen, isGiftModalOpen]);

  const handlePreloaderComplete = useCallback(({ fromGesture } = {}) => {
    window.scrollTo(0, 0);
    lenisRef.current?.scrollTo(0, { immediate: true, force: true });
    setIsIntroDone(true);
    musicRef.current?.playOnOpen(Boolean(fromGesture));
  }, []);

  const handleSmoothNavigate = useCallback((selector) => {
    const targetEl = document.querySelector(selector);
    if (!targetEl) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(targetEl, { offset: -56, duration: 1.2 });
    } else {
      targetEl.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-obsidian text-cream">
      {/* Lớp Film Grain điện ảnh cực mịn (~3%) */}
      <div className="cinema-film-grain fixed inset-0 z-[60]" aria-hidden="true" />

      {/* 1. Màn hình Intro Preloader vẽ SVG 2 nhẫn vàng lồng vào nhau */}
      <IntroPreloader onComplete={handlePreloaderComplete} />

      {/* 2A. Sticky Glassmorphic Navbar */}
      <Navbar visible={isIntroDone} onNavigate={handleSmoothNavigate} />

      {/* Nội dung Điện Ảnh xuyên suốt (Dark <-> Light <-> Dark) */}
      <main>
        {/* 3. Hero Đỏ Rượu Vang + Nhẫn Kim Cương 3D */}
        <HeroSection isReady={isIntroDone} onScrollNext={handleSmoothNavigate} />

        {/* 4. Cốt truyện Đen/Đen Trắng (Video Parallax) <-> Bộ ảnh Trắng Kem Tạp Chí + Lightbox */}
        <StoryAndGallery onLightboxChange={setIsLightboxOpen} />

        {/* 5. Đồng hồ Đếm ngược Vàng Kim & Lịch trình (.ics) */}
        <CountdownTimeline />

        {/* 6. Bản đồ Google Maps Dark-Mode + Chấm Radar định vị */}
        <DarkMapSection />

        {/* 7. Form RSVP nổ pháo giấy & Hộp Quà Mừng Cưới kính mờ */}
        <RsvpAndGiftSection onModalChange={setIsGiftModalOpen} />
      </main>

      {/* 2B. Mini Music Player ghim cố định góc dưới bên trái */}
      <MiniMusicPlayer ref={musicRef} visible={isIntroDone} />
    </div>
  );
}
