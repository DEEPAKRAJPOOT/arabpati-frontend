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
import PaginationDots from '@/components/ui/pagination-dots';
import { banners } from '../../constants';
import useBanner from '../../hooks/useBanner';
import { useIsMobile } from '@/hooks/use-mobile';
import { isEmpty } from '@/lib/utils';

const Banner = () => {
  const { selectedIndex, setApi, api, bannerData,getItemClassName } = useBanner();
  const isMobile = useIsMobile();
  const bannerList = bannerData?.length > 0 ? bannerData : banners;

  return (
    <>
      {!isEmpty(bannerList) && (
        <Carousel className="relative w-full" setApi={setApi}>
          <CarouselContent className="mx-1 mt-2 flex">
            {bannerList.map((banner, index) => (
              <CarouselItem
                key={banner.id || index}
                className={`${getItemClassName(bannerList.length)} p-2 overflow-hidden`}
              >
                <Image
                  src={banner.imageUrl}
                  alt="banner"
                  className="object-fit w-full h-full max-h-[210] rounded-lg"
                />
              </CarouselItem>
            ))}
          </CarouselContent>
          {!isMobile  && (
            <>
              <CarouselPrevious  className="absolute -left-6 top-1/2 transform -translate-y-1/2 bg-transparent opacity-30 hover:opacity-100 hover:bg-transparent" />
              <CarouselNext className="absolute -right-6 top-1/2 transform -translate-y-1/2 bg-transparent opacity-30 hover:opacity-100 hover:bg-transparent" />
            </>
          )}
          <div className="absolute -mt-6 left-1/2 transform -translate-x-1/2 z-10">
            <PaginationDots
              selectedIndex={selectedIndex}
              slideCount={bannerList.length}
              onDotClick={(index) => api && api.scrollTo(index)}
            />
          </div>
        </Carousel>
      )}
    </>
  );
};

export default Banner;
