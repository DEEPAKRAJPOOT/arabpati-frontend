'use client';
import useEmblaCarousel from 'embla-carousel-react';
import { useCallback } from 'react';

function useCasinoSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true, align: 'start',
  });

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const handleFavoriteGame = () => {

  };
  return {
    emblaRef,
    scrollNext,
    scrollPrev,
    handleFavoriteGame
  };
}

export default useCasinoSection;