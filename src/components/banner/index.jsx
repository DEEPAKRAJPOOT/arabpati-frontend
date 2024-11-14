'use client';
import * as React from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from '@/components/ui/carousel';
import Image from 'next/image';
import { banner1, banner2, banner3 } from '@/assets/png';
import PaginationDots from '../ui/pagination-dots';

const banners = [
  {
    id: 1,
    image: banner1,
    alt: 'image-1',
  },
  {
    id: 2,
    image: banner2,
    alt: 'image-2',
  },
  {
    id: 3,
    image: banner3,
    alt: 'image-3',
  },
  {
    id: 4,
    image: banner1,
    alt: 'image-4',
  },
  {
    id: 5,
    image: banner2,
    alt: 'image-5',
  },
  {
    id: 6,
    image: banner3,
    alt: 'image-6',
  },
];

const Banner = () => {
   
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const [api, setApi] = React.useState(null);
  
  const onSelect = React.useCallback(() => {
    if (api) {
      setSelectedIndex(api.selectedScrollSnap());
    }
  }, [api]);
  
  React.useEffect(() => {
    if (!api) return;
    api.on('select', onSelect);
    return () => api.off('select', onSelect);
  }, [api, onSelect]);
  return (
    <Carousel className="relative w-full" setApi={setApi}>
      <CarouselContent className="mx-6 mt-2">
        {banners.map((banner) => (
          <CarouselItem
          key={banner.id}
          className="sm:basis-1/2 md:basis-1/3 p-2 overflow-hidden"
          >
            <Image
              src={banner.image}
              alt={banner.alt}
              className="object-cover w-full h-auto rounded-lg"
            />
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-slate-50" />

      <CarouselNext className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-slate-50" />

      <PaginationDots
        selectedIndex={selectedIndex}
        slideCount={banners.length}
        onDotClick={(index) => api && api.scrollTo(index)}
      />
    </Carousel>
  );
};

export default Banner;
