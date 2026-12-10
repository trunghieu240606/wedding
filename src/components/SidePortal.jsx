import React from 'react';
import { ArrowRight, Calendar, MapPin } from 'lucide-react';
import { weddingData } from '../config/weddingData';

/**
 * Trang Cổng Chọn Thiệp (hiển thị tại index.html khi không truyền ?nha=trai|gai):
 * - Đồng bộ tông màu Đỏ Rượu Vang (#3A0711 -> #0B0B0C) & Vàng Kim (#D4AF37 / #F3E5AB)
 * - 2 thẻ chọn sang trọng dẫn tới ./nha-trai.html và ./nha-gai.html
 */
export default function SidePortal() {
  const { couple, sides } = weddingData;

  const cards = [
    {
      key: 'trai',
      href: './nha-trai.html',
      badge: 'NHÀ TRAI • GROOM’S FAMILY',
      title: 'Thiệp Nhà Trai (Lễ Thành Hôn)',
      coupleLine: `${sides.trai.coupleDisplay.first.shortName} & ${sides.trai.coupleDisplay.second.shortName}`,
      timeLine: sides.trai.weddingDate.solarText,
      addressLine: sides.trai.location.address,
    },
    {
      key: 'gai',
      href: './nha-gai.html',
      badge: 'NHÀ GÁI • BRIDE’S FAMILY',
      title: 'Thiệp Nhà Gái (Lễ Vu Quy)',
      coupleLine: `${sides.gai.coupleDisplay.first.shortName} & ${sides.gai.coupleDisplay.second.shortName}`,
      timeLine: sides.gai.weddingDate.solarText,
      addressLine: sides.gai.location.address,
    },
  ];

  return (
    <div className="relative min-h-[100svh] w-full bg-burgundy-cinema text-cream flex flex-col items-center justify-center px-4 py-12 overflow-x-hidden">
      {/* Lớp Film Grain điện ảnh */}
      <div className="cinema-film-grain fixed inset-0 z-30" aria-hidden="true" />

      {/* Viền khung chỉ vàng mảnh */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-3.5 sm:inset-7 border border-gold/20 z-10"
      />

      <div className="relative z-20 w-full max-w-3xl mx-auto text-center space-y-8">
        {/* Biểu tượng 2 chiếc nhẫn vàng lồng vào nhau */}
        <div className="flex flex-col items-center space-y-3">
          <svg
            viewBox="0 0 180 110"
            fill="none"
            className="w-28 h-16 drop-shadow-[0_0_12px_rgba(212,175,55,0.55)]"
            aria-hidden="true"
          >
            <circle cx="72" cy="64" r="30" stroke="#D4AF37" strokeWidth="2.6" />
            <circle cx="108" cy="64" r="30" stroke="#F3E5AB" strokeWidth="2.6" />
            <polygon
              points="108,18 116,25 108,34 100,25"
              fill="rgba(243,229,171,0.22)"
              stroke="#F3E5AB"
              strokeWidth="1.4"
            />
          </svg>

          <p className="text-[10.5px] sm:text-xs tracking-[0.38em] uppercase text-gold-light/80 font-medium">
            SAVE THE DATE • THIỆP MỜI CƯỚI ONLINE
          </p>

          <h1 className="font-serif text-4xl sm:text-6xl font-medium text-cream tracking-wide">
            <span className="whitespace-nowrap">{couple.groom.shortName}</span>
            <span className="inline-block mx-3 font-display italic text-gold font-normal text-3xl sm:text-5xl align-middle">
              &amp;
            </span>
            <span className="whitespace-nowrap">{couple.bride.shortName}</span>
          </h1>

          <p className="text-xs sm:text-sm text-cream/70 max-w-md mx-auto">
            Kính mời Quý khách chọn xem thiệp mời tương ứng để xem lịch trình và bản đồ chỉ đường chi tiết:
          </p>
        </div>

        {/* 2 Thẻ Chọn Thiệp Nhà Trai / Thiệp Nhà Gái */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-left pt-2">
          {cards.map((card) => (
            <a
              key={card.key}
              href={card.href}
              className="btn-champagne-shimmer group relative bg-obsidian/80 backdrop-blur-md border border-gold/40 hover:border-gold p-6 sm:p-8 shadow-cinema flex flex-col justify-between transition-all duration-300 hover:-translate-y-1"
            >
              <div className="space-y-3">
                <span className="inline-block text-[10px] tracking-[0.26em] uppercase px-2.5 py-1 bg-gold/10 text-gold-light border border-gold/25">
                  {card.badge}
                </span>

                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-gold-gradient leading-snug">
                  {card.title}
                </h2>

                <p className="font-serif italic text-lg text-cream/90">
                  {card.coupleLine}
                </p>

                <div className="pt-2 space-y-2 border-t border-gold/15 text-xs sm:text-[13px] text-cream/75">
                  <p className="flex items-start gap-2">
                    <Calendar className="w-3.5 h-3.5 text-gold shrink-0 mt-0.5 stroke-[1.8]" />
                    <span>{card.timeLine}</span>
                  </p>
                  <p className="flex items-start gap-2">
                    <MapPin className="w-3.5 h-3.5 text-gold shrink-0 mt-0.5 stroke-[1.8]" />
                    <span>{card.addressLine}</span>
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-gold/20 flex items-center justify-between text-xs uppercase tracking-[0.22em] text-gold-light font-medium">
                <span>Mở Xem Thiệp</span>
                <ArrowRight className="w-4 h-4 text-gold transition-transform duration-300 group-hover:translate-x-1.5" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
