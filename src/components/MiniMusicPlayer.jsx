import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import { Pause, Play } from 'lucide-react';
import { weddingData } from '../config/weddingData';

/**
 * 2B. Mini Music Player ghim cố định ở GÓC DƯỚI BÊN TRÁI:
 * - Thiết kế kính mờ sang trọng: Hình đĩa nhạc xoay nhẹ + Tên bài hát + Nút Play/Pause
 * - Hỗ trợ tự động mở khóa nhạc trong lần chạm đầu tiên trên Zalo/Messenger WebView
 *   nếu Preloader chuyển tự động sau 2.5s mà khách chưa bấm tay.
 */
const MiniMusicPlayer = forwardRef(function MiniMusicPlayer({ visible }, ref) {
  const audioRef = useRef(null);
  const audioCtxRef = useRef(null);
  const synthIntervalRef = useRef(null);
  const userPausedRef = useRef(false);
  const waitingFirstTouchRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [usingFallbackSynth, setUsingFallbackSynth] = useState(false);

  const stopSynth = useCallback(() => {
    if (synthIntervalRef.current) {
      window.clearInterval(synthIntervalRef.current);
      synthIntervalRef.current = null;
    }
  }, []);

  // Hộp nhạc Ambient Piano/Harp dịu nhẹ dự phòng khi link MP3 bị tường lửa chặn
  const playAmbientSynth = useCallback(() => {
    if (!weddingData.music.enableSynthFallback) return false;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      const melody = [261.63, 329.63, 392.0, 493.88, 523.25, 493.88, 392.0, 329.63];
      let step = 0;
      stopSynth();

      const triggerNote = () => {
        if (!audioCtxRef.current || audioCtxRef.current.state !== 'running') return;
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(melody[step % melody.length], now);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.028, now + 0.09);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.1);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 2.2);
        step += 1;
      };

      triggerNote();
      synthIntervalRef.current = window.setInterval(triggerNote, 1500);
      setUsingFallbackSynth(true);
      setIsPlaying(true);
      return true;
    } catch {
      return false;
    }
  }, [stopSynth]);

  const startPlayback = useCallback(
    async (fromUserGesture = false) => {
      const audio = audioRef.current;
      if (!audio || userPausedRef.current) return;

      try {
        audio.volume = 0.55;
        await audio.play();
        stopSynth();
        setUsingFallbackSynth(false);
        setIsPlaying(true);
        waitingFirstTouchRef.current = false;
      } catch (err) {
        // Nếu lỗi do trình duyệt chặn Autoplay khi chưa có cử chỉ chạm -> đợi chạm đầu tiên
        if (!fromUserGesture && err?.name === 'NotAllowedError') {
          waitingFirstTouchRef.current = true;
        } else {
          playAmbientSynth();
        }
      }
    },
    [playAmbientSynth, stopSynth]
  );

  const pausePlayback = useCallback(() => {
    userPausedRef.current = true;
    waitingFirstTouchRef.current = false;
    if (audioRef.current && !audioRef.current.paused) {
      audioRef.current.pause();
    }
    stopSynth();
    setIsPlaying(false);
  }, [stopSynth]);

  const togglePlay = () => {
    if (isPlaying) {
      pausePlayback();
    } else {
      userPausedRef.current = false;
      if (usingFallbackSynth) {
        playAmbientSynth();
      } else {
        startPlayback(true);
      }
    }
  };

  useImperativeHandle(ref, () => ({
    playOnOpen: (fromGesture = false) => {
      userPausedRef.current = false;
      startPlayback(fromGesture);
    },
  }));

  // Mở khóa nhạc ngay khi khách chạm/cuộn lần đầu (dành cho trường hợp tự chuyển sau 2.5s trên iOS/Zalo)
  useEffect(() => {
    const unlockOnFirstTouch = () => {
      if (waitingFirstTouchRef.current && !userPausedRef.current) {
        startPlayback(true);
      }
    };

    window.addEventListener('pointerdown', unlockOnFirstTouch, { passive: true });
    window.addEventListener('touchstart', unlockOnFirstTouch, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', unlockOnFirstTouch);
      window.removeEventListener('touchstart', unlockOnFirstTouch);
    };
  }, [startPlayback]);

  useEffect(() => {
    return () => {
      stopSynth();
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, [stopSynth]);

  return (
    <>
      <audio
        ref={audioRef}
        src={weddingData.music.url}
        loop
        preload="auto"
        playsInline
      />

      <div
        className={`fixed bottom-4 left-3.5 sm:bottom-6 sm:left-6 z-40 transition-all duration-500 ${
          visible
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <div className="flex items-center gap-2.5 pl-1.5 pr-3 py-1.5 rounded-full bg-obsidian/80 backdrop-blur-md border border-gold/35 shadow-cinema max-w-[235px] sm:max-w-[280px]">
          {/* Hình Đĩa Nhạc Vinyl Xoay Nhẹ */}
          <div
            className={`relative w-9 h-9 rounded-full bg-[#151518] border border-gold/50 shrink-0 flex items-center justify-center overflow-hidden ${
              isPlaying ? 'animate-spin-vinyl' : ''
            }`}
          >
            <svg viewBox="0 0 40 40" className="absolute inset-0 w-full h-full">
              <circle
                cx="20"
                cy="20"
                r="16"
                fill="none"
                stroke="rgba(243, 229, 171, 0.14)"
                strokeWidth="0.7"
              />
              <circle
                cx="20"
                cy="20"
                r="12"
                fill="none"
                stroke="rgba(212, 175, 55, 0.22)"
                strokeWidth="0.7"
              />
              <path
                d="M8 12 A15 15 0 0 1 18 6"
                fill="none"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </svg>
            <span className="w-3.5 h-3.5 rounded-full bg-gradient-to-br from-gold-light via-gold to-gold-dark border border-obsidian flex items-center justify-center">
              <span className="w-1 h-1 rounded-full bg-obsidian" />
            </span>
          </div>

          {/* Tên bài hát */}
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-medium text-cream truncate leading-tight">
              {weddingData.music.title}
            </p>
            <p className="text-[9.5px] tracking-wider uppercase text-gold-light/70 truncate">
              {isPlaying ? 'Đang phát nhạc' : 'Chạm để phát'}
            </p>
          </div>

          {/* Nút Play / Pause */}
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Tạm dừng nhạc' : 'Phát nhạc'}
            className="w-7 h-7 rounded-full border border-gold/45 bg-gold/15 text-gold-light flex items-center justify-center shrink-0 hover:bg-gold hover:text-obsidian transition-colors active:scale-95"
          >
            {isPlaying ? (
              <Pause className="w-3.5 h-3.5 stroke-[2]" />
            ) : (
              <Play className="w-3.5 h-3.5 ml-0.5 stroke-[2]" />
            )}
          </button>
        </div>
      </div>
    </>
  );
}
);

export default MiniMusicPlayer;
