import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { getSideData, weddingData } from '../config/weddingData';

/**
 * 1. Intro Preloader (Màn hình mở đầu điện ảnh):
 * - Nền đen Deep Obsidian #0B0B0C
 * - Inline SVG vẽ 2 chiếc nhẫn vàng kim lồng vào nhau bằng stroke-dashoffset + drop-shadow phát sáng
 * - Vẽ xong nhẫn -> hiện nút "Mở Thiệp" tinh tế (hoặc tự động mở sau 2.5s) và kích hoạt nhạc nền
 */
export default function IntroPreloader({ side = 'trai', onComplete }) {
  const containerRef = useRef(null);
  const ringLeftRef = useRef(null);
  const ringRightRef = useRef(null);
  const ringInterlockArcRef = useRef(null);
  const diamondRef = useRef(null);
  const ctaWrapRef = useRef(null);
  const progressBarRef = useRef(null);

  const autoTimerRef = useRef(null);
  const isClosingRef = useRef(false);
  const [drawFinished, setDrawFinished] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  const triggerExit = useCallback(
    (fromGesture = false) => {
      if (isClosingRef.current) return;
      isClosingRef.current = true;

      if (autoTimerRef.current) {
        window.clearTimeout(autoTimerRef.current);
        autoTimerRef.current = null;
      }

      // Gọi callback để kích hoạt nhạc nền & Hero stagger
      if (onComplete) {
        onComplete({ fromGesture });
      }

      gsap.to(containerRef.current, {
        opacity: 0,
        scale: 1.04,
        duration: 0.9,
        ease: 'power3.inOut',
        onComplete: () => setDismissed(true),
      });
    },
    [onComplete]
  );

  useEffect(() => {
    const ctx = gsap.context(() => {
      const paths = [
        ringLeftRef.current,
        ringRightRef.current,
        ringInterlockArcRef.current,
      ].filter(Boolean);

      paths.forEach((p) => {
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      });

      gsap.set(diamondRef.current, { scale: 0, opacity: 0, transformOrigin: '50% 50%' });
      gsap.set(ctaWrapRef.current, { y: 16, opacity: 0 });

      const tl = gsap.timeline({
        onComplete: () => {
          setDrawFinished(true);
          const delay = weddingData.meta.autoOpenDelayMs || 2500;

          if (progressBarRef.current) {
            gsap.fromTo(
              progressBarRef.current,
              { scaleX: 0 },
              {
                scaleX: 1,
                duration: delay / 1000,
                ease: 'none',
                transformOrigin: 'left center',
              }
            );
          }

          autoTimerRef.current = window.setTimeout(() => {
            triggerExit(false);
          }, delay);
        },
      });

      // Vẽ chiếc nhẫn thứ nhất
      tl.to(ringLeftRef.current, {
        strokeDashoffset: 0,
        duration: 1.25,
        ease: 'power2.inOut',
      })
        // Vẽ chiếc nhẫn thứ hai đan lồng vào nhau
        .to(
          ringRightRef.current,
          {
            strokeDashoffset: 0,
            duration: 1.25,
            ease: 'power2.inOut',
          },
          '-=0.82'
        )
        // Vẽ cung khóa giao nhau để tạo hiệu ứng lồng 3D thật
        .to(
          ringInterlockArcRef.current,
          {
            strokeDashoffset: 0,
            duration: 0.45,
            ease: 'power2.out',
          },
          '-=0.35'
        )
        // Bừng sáng viên kim cương trên đỉnh nhẫn
        .to(
          diamondRef.current,
          {
            scale: 1,
            opacity: 1,
            duration: 0.55,
            ease: 'back.out(1.9)',
          },
          '-=0.2'
        )
        // Hiện tên cặp đôi & nút "Mở Thiệp"
        .to(
          ctaWrapRef.current,
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            ease: 'power3.out',
          },
          '-=0.15'
        );
    }, containerRef);

    return () => {
      ctx.revert();
      if (autoTimerRef.current) {
        window.clearTimeout(autoTimerRef.current);
      }
    };
  }, [triggerExit]);

  if (dismissed) return null;

  const { meta } = weddingData;
  const sideData = getSideData(side);
  const { first, second } = sideData.coupleDisplay;

  return (
    <div
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label="Màn hình mở đầu thiệp cưới"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center px-6 bg-obsidian select-none overflow-hidden"
    >
      {/* Quầng sáng vàng kim cực nhẹ phía sau nhẫn */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute w-72 h-72 rounded-full bg-gold/10 blur-[90px]"
      />

      {/* Inline SVG 2 Chiếc Nhẫn Vàng Kim Lồng Vào Nhau Phát Sáng */}
      <div className="relative w-48 h-40 sm:w-56 sm:h-44 flex items-center justify-center">
        <svg
          viewBox="0 0 240 180"
          fill="none"
          className="w-full h-full overflow-visible drop-shadow-[0_0_14px_rgba(212,175,55,0.62)]"
        >
          <defs>
            <linearGradient id="ringGoldLeft" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F3E5AB" />
              <stop offset="50%" stopColor="#D4AF37" />
              <stop offset="100%" stopColor="#9A7B1C" />
            </linearGradient>
            <linearGradient id="ringGoldRight" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFF5CC" />
              <stop offset="52%" stopColor="#D4AF37" />
              <stop offset="100%" stopColor="#B89028" />
            </linearGradient>
          </defs>

          {/* Chiếc nhẫn trái */}
          <circle
            ref={ringLeftRef}
            cx="94"
            cy="102"
            r="46"
            stroke="url(#ringGoldLeft)"
            strokeWidth="3.2"
            strokeLinecap="round"
          />

          {/* Chiếc nhẫn phải */}
          <circle
            ref={ringRightRef}
            cx="146"
            cy="102"
            r="46"
            stroke="url(#ringGoldRight)"
            strokeWidth="3.2"
            strokeLinecap="round"
          />

          {/* Cung đè giao điểm phía trên để 2 nhẫn khóa lồng vào nhau thật mắt */}
          <path
            ref={ringInterlockArcRef}
            d="M 120 63.8 A 46 46 0 0 1 139.5 92"
            stroke="url(#ringGoldLeft)"
            strokeWidth="3.8"
            strokeLinecap="round"
          />

          {/* Viên Kim Cương đa giác & tia sáng lấp lánh trên đỉnh nhẫn phải */}
          <g ref={diamondRef}>
            {/* Đế chấu vàng */}
            <path
              d="M140 55 L146 58 L152 55"
              stroke="#D4AF37"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            {/* Thân kim cương cắt giác */}
            <polygon
              points="146,34 157,43 146,56 135,43"
              fill="rgba(243, 229, 171, 0.18)"
              stroke="#F3E5AB"
              strokeWidth="1.7"
            />
            <polyline
              points="135,43 157,43 M141,38 146,43 151,38 M146,43 146,56"
              stroke="#F3E5AB"
              strokeWidth="1"
              opacity="0.85"
            />
            {/* Tia sao lấp lánh */}
            <path
              d="M146 21 V29 M146 19 L146 20 M133 28 L138 33 M159 28 L154 33"
              stroke="#FFF6D6"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </g>
        </svg>
      </div>

      {/* Khu vực chữ & Nút "Mở Thiệp" xuất hiện sau khi vẽ nhẫn */}
      <div ref={ctaWrapRef} className="mt-4 text-center space-y-5 max-w-xs">
        <div className="space-y-1.5">
          <p className="text-[10px] tracking-[0.34em] uppercase text-gold-light/75">
            {sideData.preloaderSubtitle}
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl text-cream tracking-wide">
            {first.shortName}{' '}
            <span className="text-gold italic font-normal">&amp;</span>{' '}
            {second.shortName}
          </h2>
        </div>

        <div className="flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={() => triggerExit(true)}
            className="btn-champagne-shimmer relative px-9 py-3 rounded-full border border-gold/70 bg-gold/10 text-gold-light text-xs uppercase tracking-[0.28em] font-medium shadow-goldGlow transition-all duration-300 hover:bg-gold hover:text-obsidian active:scale-95"
          >
            {meta.openInvitationLabel}
          </button>

          {/* Thanh tiến trình tự động chuyển sau 2.5s */}
          <div className="w-28 h-[1.5px] bg-white/10 overflow-hidden rounded-full">
            <div
              ref={progressBarRef}
              className={`w-full h-full bg-gradient-to-r from-gold/40 via-gold-light to-gold ${
                drawFinished ? 'opacity-100' : 'opacity-0'
              }`}
              style={{ transform: 'scaleX(0)' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
