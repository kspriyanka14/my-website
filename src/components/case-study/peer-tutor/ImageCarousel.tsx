'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import type { CarouselImage } from '@/types';
import { cn } from '@/lib/utils';

interface ImageCarouselProps {
  images: CarouselImage[];
  autoAdvance?: boolean;
  intervalMs?: number;
  aspectRatio?: string;
}

const RESUME_DELAY = 8000;
const SWIPE_THRESHOLD = 50;

export default function ImageCarousel({
  images,
  autoAdvance = true,
  intervalMs = 4500,
  aspectRatio = '4/3',
}: ImageCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const totalImages = images.length;
  const hasMultiple = totalImages > 1;
  const isInView = useInView(containerRef, { margin: '-50px' });

  const goToNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % totalImages);
  };

  const goToPrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + totalImages) % totalImages);
  };

  const handleInteraction = () => {
    setIsPaused(true);

    if (resumeTimerRef.current) {
      clearTimeout(resumeTimerRef.current);
    }

    resumeTimerRef.current = setTimeout(() => {
      setIsPaused(false);
    }, RESUME_DELAY);
  };

  const handlePrev = () => {
    handleInteraction();
    goToPrev();
  };

  const handleNext = () => {
    handleInteraction();
    goToNext();
  };

  const goToSlide = (idx: number) => {
    handleInteraction();
    setDirection(idx > currentIndex ? 1 : -1);
    setCurrentIndex(idx);
  };

  // Touch/swipe handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > SWIPE_THRESHOLD) {
      if (diff > 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  // Auto-advance — only when visible in viewport
  useEffect(() => {
    if (!autoAdvance || !hasMultiple || isPaused || !isInView) return;

    const interval = setInterval(goToNext, intervalMs);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- React Compiler stabilizes goToNext
  }, [autoAdvance, hasMultiple, isPaused, isInView, intervalMs]);

  // Clean up resume timer on unmount
  useEffect(() => {
    return () => {
      if (resumeTimerRef.current) {
        clearTimeout(resumeTimerRef.current);
      }
    };
  }, []);

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!hasMultiple) return;

    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    }
  };

  const currentImage = images[currentIndex];

  if (!currentImage) return null;

  return (
    <div
      ref={containerRef}
      className="mx-auto w-full max-w-4xl"
      onMouseEnter={hasMultiple ? handleInteraction : undefined}
      onMouseLeave={hasMultiple ? () => setIsPaused(false) : undefined}
      onKeyDown={handleKeyDown}
      tabIndex={hasMultiple ? 0 : undefined}
      role="region"
      aria-roledescription="carousel"
      aria-label={`Image carousel, ${totalImages} images`}
    >
      {/* Image container */}
      <div
        className="relative overflow-hidden rounded-xl ring-1 ring-black/15 shadow-lg"
        onTouchStart={hasMultiple ? handleTouchStart : undefined}
        onTouchMove={hasMultiple ? handleTouchMove : undefined}
        onTouchEnd={hasMultiple ? handleTouchEnd : undefined}
      >
        {/* Aspect ratio wrapper */}
        <div className="relative w-full" style={{ aspectRatio }}>
          <AnimatePresence initial={false} custom={direction} mode="popLayout">
            <motion.div
              key={currentIndex}
              custom={direction}
              initial={{ x: direction > 0 ? 300 : -300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: direction > 0 ? -300 : 300, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="absolute inset-0"
            >
              <Image
                src={currentImage.src}
                alt={currentImage.alt}
                fill
                sizes="(max-width: 768px) 90vw, 700px"
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation row: arrows + dot indicators */}
      {hasMultiple && (
        <div
          className="mt-4 flex items-center justify-center gap-4"
          role="navigation"
          aria-label="Carousel navigation"
        >
          {/* Previous button */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous image"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-teal-gradient text-white transition-opacity hover:opacity-80 focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 sm:h-10 sm:w-10"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="sm:h-5 sm:w-5"
              aria-hidden="true"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          {/* Dot indicators */}
          <div className="flex items-center gap-1.5" role="tablist" aria-label="Slide indicators">
            {images.map((_, idx) => (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={idx === currentIndex}
                aria-label={`Go to slide ${idx + 1}`}
                onClick={() => goToSlide(idx)}
                className={cn(
                  'rounded-full transition-all duration-300',
                  idx === currentIndex
                    ? 'h-2 w-6 bg-teal-500'
                    : 'h-2 w-2 bg-gray-300 hover:bg-gray-400'
                )}
              />
            ))}
          </div>

          {/* Next button */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next image"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-teal-gradient text-white transition-opacity hover:opacity-80 focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 sm:h-10 sm:w-10"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="sm:h-5 sm:w-5"
              aria-hidden="true"
            >
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      )}

      {/* Screen reader live region */}
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        Showing image {currentIndex + 1} of {totalImages}
      </p>

      {/* Caption */}
      {currentImage.caption && (
        <p className="mt-2 px-1 text-sm text-gray-600 sm:text-base">{currentImage.caption}</p>
      )}
    </div>
  );
}
