import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CalendarPlus, Check, Clock, MapPin } from 'lucide-react';
import { getSideData } from '../config/weddingData';
import { downloadWeddingIcs } from '../utils/calendar';

gsap.registerPlugin(ScrollTrigger);

function getRemainingTime(isoTarget) {
  const targetMs = new Date(isoTarget).getTime();
  const diff = targetMs - Date.now();

  if (Number.isNaN(targetMs) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, finished: true };
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    finished: false,
  };
}

/**
 * 5. Đếm Ngược & Lịch Trình Riêng Từng Bên (Nhà Trai / Nhà Gái):
 * - Đồng hồ đếm ngược tới đúng giờ làm lễ/tiệc của bên tương ứng (`countdownTarget`)
 * - Danh sách lịch trình (`timeline`) và nút tải file `.ics` chuẩn giờ của bên đó
 */
export default function CountdownTimeline({ side = 'trai' }) {
  const sectionRef = useRef(null);
  const sideData = getSideData(side);

  const [countdown, setCountdown] = useState(() =>
    getRemainingTime(sideData.countdownTarget)
  );
  const [downloadedId, setDownloadedId] = useState(null);

  useEffect(() => {
    setCountdown(getRemainingTime(sideData.countdownTarget));
    const id = window.setInterval(() => {
      setCountdown(getRemainingTime(sideData.countdownTarget));
    }, 1000);
    return () => window.clearInterval(id);
  }, [sideData.countdownTarget]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.timeline-dark-reveal',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.13,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleDownloadIcs = (eventItem) => {
    downloadWeddingIcs(eventItem, sideData.coupleDisplay);
    setDownloadedId(eventItem.id);
    window.setTimeout(() => {
      setDownloadedId((cur) => (cur === eventItem.id ? null : cur));
    }, 2800);
  };

  const units = [
    { label: 'Ngày', value: countdown.days },
    { label: 'Giờ', value: countdown.hours },
    { label: 'Phút', value: countdown.minutes },
    { label: 'Giây', value: countdown.seconds },
  ];

  return (
    <section
      id="timeline"
      ref={sectionRef}
      className="relative bg-obsidian text-cream py-20 sm:py-28 px-4 sm:px-8 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[520px] h-[320px] rounded-full bg-burgundy/40 blur-[120px]"
      />

      <div className="relative z-10 max-w-4xl mx-auto">
        <div className="timeline-dark-reveal text-center mb-12">
          <p className="text-[11px] tracking-[0.38em] uppercase text-gold font-medium mb-2">
            SAVE THE DATE • {sideData.sideLabel.toUpperCase()}
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl font-medium text-cream">
            Đếm Ngược {sideData.ceremonyTitle}
          </h2>
          <p className="text-xs sm:text-sm text-cream/65 mt-2">
            {sideData.weddingDate.solarText} •{' '}
            <span className="italic text-gold-light/85">
              {sideData.weddingDate.lunarText}
            </span>
          </p>
        </div>

        {/* Đồng hồ số Serif lớn màu Vàng Kim */}
        <div className="timeline-dark-reveal grid grid-cols-4 gap-2.5 sm:gap-5 max-w-2xl mx-auto mb-20">
          {units.map((u) => (
            <div
              key={u.label}
              className="relative bg-obsidian-card/90 border border-gold/30 py-5 sm:py-7 px-2 text-center shadow-cinema"
            >
              <span className="block font-serif text-4xl sm:text-6xl font-medium text-gold-gradient tabular-nums leading-none">
                {String(u.value).padStart(2, '0')}
              </span>
              <span className="block w-6 h-px bg-gold/40 mx-auto my-2.5" />
              <span className="block text-[10px] sm:text-xs uppercase tracking-[0.24em] text-cream/65">
                {u.label}
              </span>
            </div>
          ))}
        </div>

        {/* Lịch Trình Của Bên Tương Ứng */}
        <div className="timeline-dark-reveal text-center mb-10">
          <p className="text-[11px] tracking-[0.34em] uppercase text-gold-light/70 mb-1.5">
            CHƯƠNG TRÌNH {sideData.sideLabel.toUpperCase()}
          </p>
          <h3 className="font-serif text-3xl sm:text-4xl text-cream">
            Lịch Trình {sideData.ceremonyTitle}
          </h3>
        </div>

        <div
          className={
            sideData.timeline.length === 1
              ? 'max-w-xl mx-auto'
              : 'grid grid-cols-1 md:grid-cols-2 gap-6'
          }
        >
          {sideData.timeline.map((item, idx) => {
            const isSaved = downloadedId === item.id;
            const badgeText =
              sideData.timeline.length > 1
                ? `0${idx + 1} • ${item.tag}`
                : item.tag;
            return (
              <article
                key={item.id}
                className="timeline-dark-reveal relative bg-obsidian-card/95 border border-gold/30 p-6 sm:p-9 flex flex-col justify-between shadow-cinema hover:border-gold/65 transition-colors"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="text-[10px] tracking-[0.24em] uppercase px-2.5 py-1 bg-gold/10 text-gold-light border border-gold/25">
                      {badgeText}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-gold-light">
                      <Clock className="w-3.5 h-3.5 text-gold stroke-[1.75]" />
                      {item.time}
                    </span>
                  </div>

                  <h4 className="font-serif text-3xl font-medium text-cream mb-3">
                    {item.title}
                  </h4>

                  <div className="border-l-2 border-gold/70 bg-white/[0.03] pl-3.5 py-2.5 my-4 space-y-1">
                    <p className="text-sm text-cream font-medium">
                      Dương lịch: {item.solarDate}
                    </p>
                    <p className="text-xs text-gold-light/80 italic">
                      Âm lịch: {item.lunarDate}
                    </p>
                  </div>

                  <div className="flex items-start gap-2.5 text-sm mt-4">
                    <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5 stroke-[1.75]" />
                    <div>
                      <p className="font-medium text-cream">{item.venueName}</p>
                      <p className="text-xs sm:text-[13.5px] text-cream/65 leading-relaxed mt-0.5">
                        {item.address}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs sm:text-[13.5px] text-cream/60 leading-relaxed mt-4">
                    {item.note}
                  </p>
                </div>

                <div className="mt-7 pt-4 border-t border-gold/15 flex items-center justify-between gap-3">
                  <span className="text-[10.5px] text-cream/45 uppercase tracking-wider">
                    Apple &amp; Google Calendar
                  </span>
                  <button
                    type="button"
                    onClick={() => handleDownloadIcs(item)}
                    className={`inline-flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-[0.16em] font-medium border transition-all active:scale-95 ${
                      isSaved
                        ? 'bg-gold text-obsidian border-gold'
                        : 'bg-transparent text-gold-light border-gold/55 hover:bg-gold/15'
                    }`}
                  >
                    {isSaved ? (
                      <>
                        <Check className="w-3.5 h-3.5 stroke-[2.2]" />
                        Đã lưu (.ics)
                      </>
                    ) : (
                      <>
                        <CalendarPlus className="w-3.5 h-3.5 stroke-[1.75]" />
                        Lưu vào lịch
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
