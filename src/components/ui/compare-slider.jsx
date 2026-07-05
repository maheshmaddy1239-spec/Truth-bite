import React, { useState, useEffect, useRef, useCallback } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { IconDotsVertical } from '@tabler/icons-react';
import { cn } from '@/lib/utils';

export function CompareSlider({
  firstImage = '',
  secondImage = '',
  firstLabel = 'Marketing',
  secondLabel = 'Reality',
  className,
  initialSliderPercentage = 50,
  slideMode = 'hover',
  showHandlebar = true,
  autoplay = false,
  autoplayDuration = 4000,
}) {
  const [sliderXPercent, setSliderXPercent] = useState(initialSliderPercentage);
  const [isDragging, setIsDragging] = useState(false);
  const sliderRef = useRef(null);
  const autoplayRef = useRef(null);

  const startAutoplay = useCallback(() => {
    if (!autoplay) return;
    const startTime = Date.now();
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = (elapsed % (autoplayDuration * 2)) / autoplayDuration;
      const pct = progress <= 1 ? progress * 100 : (2 - progress) * 100;
      setSliderXPercent(pct);
      autoplayRef.current = setTimeout(animate, 16);
    };
    animate();
  }, [autoplay, autoplayDuration]);

  const stopAutoplay = useCallback(() => {
    if (autoplayRef.current) {
      clearTimeout(autoplayRef.current);
      autoplayRef.current = null;
    }
  }, []);

  useEffect(() => {
    startAutoplay();
    return () => stopAutoplay();
  }, [startAutoplay, stopAutoplay]);

  const handleMove = useCallback((clientX) => {
    if (!sliderRef.current) return;
    if (slideMode === 'hover' || (slideMode === 'drag' && isDragging)) {
      const rect = sliderRef.current.getBoundingClientRect();
      const x = clientX - rect.left;
      const percent = (x / rect.width) * 100;
      requestAnimationFrame(() => setSliderXPercent(Math.max(0, Math.min(100, percent))));
    }
  }, [slideMode, isDragging]);

  return (
    <div
      ref={sliderRef}
      className={cn('w-full h-full overflow-hidden relative', className)}
      style={{ cursor: slideMode === 'drag' ? 'grab' : 'col-resize' }}
      onMouseMove={(e) => handleMove(e.clientX)}
      onMouseEnter={() => stopAutoplay()}
      onMouseLeave={() => { if (slideMode === 'hover') setSliderXPercent(initialSliderPercentage); startAutoplay(); }}
      onMouseDown={() => slideMode === 'drag' && setIsDragging(true)}
      onMouseUp={() => setIsDragging(false)}
      onTouchStart={(e) => !autoplay && slideMode === 'drag' && setIsDragging(true)}
      onTouchEnd={() => setIsDragging(false)}
      onTouchMove={(e) => !autoplay && handleMove(e.touches[0].clientX)}
    >
      <AnimatePresence initial={false}>
        <motion.div className="h-full w-[2px] absolute top-0 m-auto z-30 bg-stamp" style={{ left: `${sliderXPercent}%`, zIndex: 40 }} transition={{ duration: 0 }}>
          {showHandlebar && (
            <div className="h-8 w-8 border-2 border-stamp top-1/2 -translate-y-1/2 bg-paper z-30 -right-4 absolute flex items-center justify-center">
              <IconDotsVertical className="h-4 w-4 text-ink" />
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      <div className="absolute top-4 left-4 z-40 font-mono text-xs uppercase tracking-[0.3em] text-paper bg-ink/70 px-2 py-1">{firstLabel}</div>
      <div className="absolute top-4 right-4 z-40 font-mono text-xs uppercase tracking-[0.3em] text-paper bg-stamp/90 px-2 py-1">{secondLabel}</div>

      <div className="overflow-hidden w-full h-full relative z-20 pointer-events-none">
        {firstImage ? (
          <motion.div
            className="absolute inset-0 z-20 w-full h-full select-none overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - sliderXPercent}% 0 0)` }}
            transition={{ duration: 0 }}
          >
            <img alt="first" src={firstImage} className="absolute inset-0 z-20 w-full h-full object-cover select-none" draggable={false} />
          </motion.div>
        ) : null}
      </div>
      {secondImage ? (
        <img className="absolute top-0 left-0 z-[19] w-full h-full object-cover select-none" alt="second" src={secondImage} draggable={false} />
      ) : null}
    </div>
  );
}
