import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Check,
  CheckCircle2,
  Copy,
  Gift,
  Heart,
  Send,
  X,
} from 'lucide-react';
import { getSideData, sendRsvpToWebhook, weddingData } from '../config/weddingData';

gsap.registerPlugin(ScrollTrigger);

/**
 * 7. Form Xác Nhận Tham Dự (RSVP) & Hộp Mừng Cưới Tinh Tế Theo Từng Bên (`side`):
 * - RSVP: Tự động gửi kèm `side: "Nhà Trai"` hoặc `"Nhà Gái"` lên Google Sheets Webhook.
 * - Hộp Mừng Cưới: Chỉ hiển thị QR & STK của bên tương ứng khi `showOtherSide: false`
 *   (hoặc hiển thị 2 tab với tab mặc định của nhà đó khi `showOtherSide: true`).
 */
export default function RsvpAndGiftSection({ side = 'trai', onModalChange }) {
  const sectionRef = useRef(null);
  const confettiCanvasRef = useRef(null);
  const confettiRafRef = useRef(null);

  const sideData = getSideData(side);
  const { first, second } = sideData.coupleDisplay;
  const { rsvp, giftBox, weddingDate } = sideData;
  const defaultTabKey = giftBox.defaultSide === 'gai' ? 'gai' : 'trai';

  const [form, setForm] = useState({
    guestName: '',
    attendance: 'attending',
    message: '',
  });
  const [errorText, setErrorText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedPayload, setSubmittedPayload] = useState(null);

  const [isGiftModalOpen, setIsGiftModalOpen] = useState(false);
  const [giftTab, setGiftTab] = useState(defaultTabKey);
  const [qrImgError, setQrImgError] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  useEffect(() => {
    setGiftTab(defaultTabKey);
  }, [defaultTabKey]);

  useEffect(() => {
    onModalChange?.(isGiftModalOpen);
  }, [isGiftModalOpen, onModalChange]);

  useEffect(() => {
    setQrImgError(false);
  }, [giftTab]);

  useEffect(() => {
    if (!isGiftModalOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setIsGiftModalOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isGiftModalOpen]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.rsvp-dark-reveal',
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

    return () => {
      ctx.revert();
      if (confettiRafRef.current) {
        window.cancelAnimationFrame(confettiRafRef.current);
      }
    };
  }, []);

  const fireGoldConfetti = useCallback(() => {
    const canvas = confettiCanvasRef.current;
    if (!canvas || !canvas.parentElement) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    canvas.width = Math.floor(rect.width * dpr);
    canvas.height = Math.floor(rect.height * dpr);
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const palette = ['#D4AF37', '#F3E5AB', '#FFF6D1', '#8F1D32', '#C59B27'];
    const cx = rect.width / 2;
    const cy = rect.height * 0.42;

    const particles = Array.from({ length: 60 }, () => {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.4;
      const speed = 3.4 + Math.random() * 6.5;
      return {
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.4,
        g: 0.13 + Math.random() * 0.06,
        drag: 0.985,
        w: 4.5 + Math.random() * 5.5,
        h: 2.8 + Math.random() * 3.8,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.2,
        alpha: 1,
        decay: 0.011 + Math.random() * 0.008,
        color: palette[Math.floor(Math.random() * palette.length)],
      };
    });

    if (confettiRafRef.current) {
      window.cancelAnimationFrame(confettiRafRef.current);
    }

    const step = () => {
      ctx.clearRect(0, 0, rect.width, rect.height);
      let active = 0;

      particles.forEach((p) => {
        if (p.alpha <= 0) return;
        active += 1;
        p.vx *= p.drag;
        p.vy = p.vy * p.drag + p.g;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vRot;
        p.alpha -= p.decay;

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });

      if (active > 0) {
        confettiRafRef.current = window.requestAnimationFrame(step);
      } else {
        ctx.clearRect(0, 0, rect.width, rect.height);
      }
    };

    confettiRafRef.current = window.requestAnimationFrame(step);
  }, []);

  const handleSubmitRsvp = async (e) => {
    e.preventDefault();
    if (!form.guestName.trim()) {
      setErrorText('Xin Quý khách vui lòng nhập Tên để gia đình đón tiếp chu đáo.');
      return;
    }

    setErrorText('');
    setSubmitting(true);

    try {
      const res = await sendRsvpToWebhook(form, side);
      setSubmittedPayload(res.payload);
      fireGoldConfetti();
    } catch {
      setErrorText('Kết nối tạm thời gián đoạn, xin Quý khách vui lòng thử lại.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyBankNumber = async (stk, ownerName) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(stk);
      } else {
        const area = document.createElement('textarea');
        area.value = stk;
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.focus();
        area.select();
        document.execCommand('copy');
        document.body.removeChild(area);
      }
      setToastMsg(`Đã sao chép STK ${stk} (${ownerName})`);
      window.setTimeout(() => setToastMsg(''), 2800);
    } catch {
      setToastMsg(`STK: ${stk}`);
      window.setTimeout(() => setToastMsg(''), 3000);
    }
  };

  const effectiveTabKey = giftBox.showOtherSide ? giftTab : defaultTabKey;
  const activeBank =
    weddingData.bankAccounts[effectiveTabKey] || weddingData.bankAccounts.trai;

  // Thứ tự tab nếu bật showOtherSide: luôn ưu tiên tab của nhà hiện tại đứng bên trái
  const orderedTabs =
    defaultTabKey === 'gai'
      ? [
          { key: 'gai', data: weddingData.bankAccounts.gai },
          { key: 'trai', data: weddingData.bankAccounts.trai },
        ]
      : [
          { key: 'trai', data: weddingData.bankAccounts.trai },
          { key: 'gai', data: weddingData.bankAccounts.gai },
        ];

  return (
    <>
      <section
        id="rsvp"
        ref={sectionRef}
        className="relative bg-gradient-to-b from-obsidian via-[#170408] to-obsidian text-cream pt-20 pb-28 px-4 sm:px-8 border-t border-gold/15"
      >
        <div className="max-w-xl mx-auto">
          {/* Khối Form RSVP */}
          <div className="rsvp-dark-reveal relative bg-obsidian-card/95 border border-gold/35 px-5 py-9 sm:px-10 sm:py-12 shadow-cinema overflow-hidden">
            <canvas
              ref={confettiCanvasRef}
              className="pointer-events-none absolute inset-0 z-20"
              aria-hidden="true"
            />

            <div className="text-center mb-8 space-y-2.5">
              <p className="text-[11px] tracking-[0.38em] uppercase text-gold font-medium">
                {rsvp.eyebrow}
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-medium text-cream">
                {rsvp.title}
              </h2>
              <p className="text-xs sm:text-[13.5px] text-cream/65 leading-relaxed max-w-md mx-auto">
                {rsvp.subtitle}
              </p>
            </div>

            {submittedPayload ? (
              <div className="relative z-10 py-6 text-center space-y-4">
                <div className="w-14 h-14 mx-auto rounded-full bg-gold/15 border border-gold/50 flex items-center justify-center text-gold-light">
                  <CheckCircle2 className="w-7 h-7 stroke-[1.6]" />
                </div>
                <h3 className="font-serif italic text-3xl text-gold-light">
                  Trân trọng cảm ơn Quý khách!
                </h3>
                <p className="text-sm text-cream/85 leading-relaxed max-w-md mx-auto">
                  Lời hồi âm của{' '}
                  <span className="text-gold-light font-medium">
                    {submittedPayload.guestName}
                  </span>{' '}
                  đã được gửi tới gia đình {sideData.sideLabel} cùng{' '}
                  <span className="font-medium">
                    {first.shortName} &amp; {second.shortName}
                  </span>
                  .
                </p>
                {submittedPayload.message && (
                  <blockquote className="font-serif italic text-base text-gold-light/90 bg-white/[0.03] border border-gold/25 px-4 py-3 max-w-md mx-auto">
                    “{submittedPayload.message}”
                  </blockquote>
                )}
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedPayload(null);
                      setForm({
                        guestName: '',
                        attendance: 'attending',
                        message: '',
                      });
                    }}
                    className="text-xs uppercase tracking-[0.2em] text-cream/60 underline underline-offset-4 hover:text-gold-light transition-colors"
                  >
                    Gửi lời chúc khác
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmitRsvp} className="relative z-10 space-y-5" noValidate>
                <div>
                  <label
                    htmlFor="guest-name"
                    className="block text-[11px] uppercase tracking-[0.2em] text-gold-light/80 mb-2"
                  >
                    Tên Quý khách <span className="text-gold">*</span>
                  </label>
                  <input
                    id="guest-name"
                    type="text"
                    required
                    value={form.guestName}
                    onChange={(e) => {
                      setForm((p) => ({ ...p, guestName: e.target.value }));
                      if (errorText) setErrorText('');
                    }}
                    placeholder="Nhập họ tên hoặc tên thân mật..."
                    className="w-full bg-obsidian border border-gold/35 px-4 py-3 text-sm text-cream placeholder:text-cream/35 focus:outline-none focus:border-gold transition-colors"
                  />
                </div>

                <div>
                  <span className="block text-[11px] uppercase tracking-[0.2em] text-gold-light/80 mb-2">
                    Trạng thái tham dự
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() =>
                        setForm((p) => ({ ...p, attendance: 'attending' }))
                      }
                      className={`px-4 py-3 border text-sm text-left flex items-center justify-between transition-all ${
                        form.attendance === 'attending'
                          ? 'bg-gold/20 border-gold text-gold-light font-medium'
                          : 'bg-obsidian border-gold/25 text-cream/70 hover:border-gold/50'
                      }`}
                    >
                      <span>Sẽ tham dự</span>
                      <Heart
                        className={`w-4 h-4 ${
                          form.attendance === 'attending'
                            ? 'fill-gold text-gold'
                            : 'text-gold/50'
                        }`}
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setForm((p) => ({
                          ...p,
                          attendance: 'declined',
                        }))
                      }
                      className={`px-4 py-3 border text-sm text-left transition-all ${
                        form.attendance === 'declined'
                          ? 'bg-white/10 border-cream/60 text-cream font-medium'
                          : 'bg-obsidian border-gold/25 text-cream/70 hover:border-cream/40'
                      }`}
                    >
                      Không thể đến
                    </button>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="guest-wishes"
                    className="block text-[11px] uppercase tracking-[0.2em] text-gold-light/80 mb-2"
                  >
                    Lời chúc gửi cặp đôi
                  </label>
                  <textarea
                    id="guest-wishes"
                    rows={3}
                    value={form.message}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, message: e.target.value }))
                    }
                    placeholder={`Viết lời chúc tốt đẹp gửi tới ${first.shortName} & ${second.shortName}...`}
                    className="w-full bg-obsidian border border-gold/35 px-4 py-3 text-sm text-cream placeholder:text-cream/35 focus:outline-none focus:border-gold transition-colors resize-none"
                  />

                  {rsvp.suggestedWishes?.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {rsvp.suggestedWishes.map((w, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setForm((p) => ({ ...p, message: w }))}
                          className="text-[11px] text-cream/65 bg-white/[0.04] border border-gold/20 px-2.5 py-1 hover:border-gold/60 hover:text-gold-light transition-colors text-left truncate max-w-full"
                        >
                          + {w}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {errorText && (
                  <p role="alert" className="text-xs text-[#FF8A8A]">
                    {errorText}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-champagne-shimmer w-full py-3.5 px-6 bg-gradient-to-r from-[#B68F25] via-gold to-[#DFBD56] text-obsidian font-semibold text-xs sm:text-sm uppercase tracking-[0.22em] shadow-goldGlow flex items-center justify-center gap-2.5 transition-all disabled:opacity-60 active:scale-[0.99]"
                >
                  <Send className="w-4 h-4 stroke-[2]" />
                  <span>{submitting ? 'Đang gửi...' : 'Gửi Xác Nhận & Lời Chúc'}</span>
                </button>
              </form>
            )}
          </div>

          {/* Khu vực Hộp Quà Mừng Cưới Tinh Tế */}
          <div className="rsvp-dark-reveal mt-12 text-center border border-gold/20 bg-obsidian-soft/75 py-8 px-5">
            <p className="font-serif italic text-2xl text-gold-light mb-1.5">
              Gửi Trao Tâm Ý
            </p>
            <p className="text-xs sm:text-[13px] text-cream/60 max-w-sm mx-auto leading-relaxed mb-6">
              Dành cho Quý khách ở xa muốn gửi quà mừng hạnh phúc tới {first.shortName} &amp; {second.shortName}.
            </p>
            <button
              type="button"
              onClick={() => setIsGiftModalOpen(true)}
              className="btn-champagne-shimmer inline-flex items-center gap-2.5 px-7 py-3 rounded-full border border-gold/65 bg-gold/10 text-gold-light text-xs uppercase tracking-[0.24em] font-medium hover:bg-gold hover:text-obsidian transition-all active:scale-95"
            >
              <Gift className="w-4 h-4 stroke-[1.75]" />
              <span>{giftBox.triggerButtonLabel}</span>
            </button>
          </div>

          {/* Chân trang Điện Ảnh */}
          <footer className="mt-16 text-center space-y-3">
            <p className="font-serif text-2xl sm:text-3xl text-gold-gradient tracking-wide">
              {first.shortName} &amp; {second.shortName}
            </p>
            <p className="text-[11px] tracking-[0.32em] uppercase text-cream/45">
              {weddingDate.displayDots} • {sideData.ceremonyTitle.toUpperCase()}
            </p>
          </footer>
        </div>
      </section>

      {/* Modal Kính Mờ (Glassmorphism) — Ẩn/Hiện tab bên còn lại linh hoạt theo flag showOtherSide */}
      {isGiftModalOpen && (
        <div
          data-lenis-prevent
          role="dialog"
          aria-modal="true"
          aria-label={giftBox.modalTitle}
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsGiftModalOpen(false);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
        >
          <div className="relative w-full max-w-md bg-obsidian-card/90 backdrop-blur-xl border border-gold/45 p-5 sm:p-7 shadow-cinema max-h-[90dvh] overflow-y-auto text-cream">
            <button
              type="button"
              onClick={() => setIsGiftModalOpen(false)}
              aria-label="Đóng hộp quà mừng cưới"
              className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full border border-gold/35 bg-white/5 flex items-center justify-center text-cream/80 hover:bg-gold hover:text-obsidian transition-colors"
            >
              <X className="w-4 h-4 stroke-[1.8]" />
            </button>

            <div className="text-center pr-4 mb-5">
              <p className="text-[10px] tracking-[0.3em] uppercase text-gold mb-1">
                WEDDING GIFT • {sideData.sideLabel.toUpperCase()}
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl text-cream">
                {giftBox.modalTitle}
              </h3>
              <p className="text-xs text-cream/65 leading-relaxed mt-1.5">
                {giftBox.modalNote}
              </p>
            </div>

            {/* Chỉ hiển thị thanh chuyển 2 Tab khi flag showOtherSide: true */}
            {giftBox.showOtherSide && (
              <div
                role="tablist"
                className="grid grid-cols-2 p-1 bg-obsidian border border-gold/30 mb-5"
              >
                {orderedTabs.map(({ key, data }) => {
                  const active = effectiveTabKey === key;
                  return (
                    <button
                      key={key}
                      role="tab"
                      type="button"
                      aria-selected={active}
                      onClick={() => setGiftTab(key)}
                      className={`py-2.5 text-xs uppercase tracking-[0.18em] font-medium transition-all ${
                        active
                          ? 'bg-gold text-obsidian shadow-sm'
                          : 'text-cream/70 hover:text-gold-light'
                      }`}
                    >
                      {data.tabLabel} ({data.ownerRole})
                    </button>
                  );
                })}
              </div>
            )}

            {/* Thông tin QR & Ngân hàng của bên tương ứng */}
            <div className="bg-obsidian/85 border border-gold/30 p-5 text-center space-y-4">
              <div className="mx-auto w-56 sm:w-64 p-2 bg-white rounded-md border border-gold/50 flex items-center justify-center">
                {!qrImgError && activeBank.qrUrl ? (
                  <img
                    src={activeBank.qrUrl}
                    alt={`Mã QR ${activeBank.tabLabel}`}
                    onError={() => setQrImgError(true)}
                    className="w-full h-auto object-contain rounded"
                  />
                ) : (
                  <div className="text-obsidian px-3 py-8 space-y-1">
                    <Gift className="w-8 h-8 mx-auto text-[#9A7B1C]" />
                    <p className="text-xs font-semibold">{activeBank.bankName}</p>
                    <p className="text-[11px] text-neutral-600">
                      Vui lòng sao chép STK bên dưới để chuyển khoản
                    </p>
                  </div>
                )}
              </div>

              <div className="space-y-1">
                <p className="text-xs text-cream/65">
                  {activeBank.bankName} ({activeBank.ownerRole})
                </p>
                <p className="font-serif text-xl text-gold-light font-semibold tracking-wide">
                  {activeBank.accountName}
                </p>
                <p className="font-mono text-lg font-semibold text-cream tracking-wider select-all">
                  {activeBank.accountNumber}
                </p>
                {activeBank.branch && (
                  <p className="text-[11px] text-cream/45">{activeBank.branch}</p>
                )}
              </div>

              <button
                type="button"
                onClick={() =>
                  handleCopyBankNumber(
                    activeBank.accountNumber,
                    activeBank.accountName
                  )
                }
                className="btn-champagne-shimmer w-full py-3 px-5 bg-gradient-to-r from-[#B68F25] via-gold to-[#DFBD56] text-obsidian font-semibold text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-2 active:scale-[0.99]"
              >
                <Copy className="w-3.5 h-3.5 stroke-[2]" />
                <span>Sao chép STK</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Xác Nhận Sao Chép STK */}
      <div
        aria-live="polite"
        className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-[70] max-w-[92vw] px-4 py-2.5 rounded-full bg-obsidian border border-gold text-gold-light shadow-goldGlow flex items-center gap-2 text-xs transition-all duration-300 ${
          toastMsg
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-3 pointer-events-none'
        }`}
      >
        <Check className="w-3.5 h-3.5 text-gold shrink-0 stroke-[2.2]" />
        <span className="truncate">{toastMsg}</span>
      </div>
    </>
  );
}
