'use client';
import { chevronLeft, chevronRight, gameIcon } from '@/assets/svg';
import Card from '@/common/components/custom-card/component';
import Image from 'next/image';
import useCasinoSection from '../../hooks/useCasinoSection';
// import { CASINO_TEMP_IMAGES } from '../../constants';

export default function CasinoSection({ categoryName, casinoGames }) {
  const { emblaRef, scrollNext, scrollPrev, handleFavoriteGame } =
    useCasinoSection();
  return (
    <div className="relative w-full  mx-auto mt-2">
      <div className="flex justify-between items-center">
        <h2 className="flex text-white justify-start items-center  bg-[rgb(var(--lb-blue-800))] p-3 md:px-3 rounded-[50] m-2 relative font-extrabold">
          <Image src={gameIcon} alt="category" className="mx-2" />
          {categoryName}
        </h2>
        <div className="flex items-center gap-x-1 md:gap-x-2">
          <div className="flex bg-[rgb(var(--lb-blue-800))] rounded-[50] text-center cursor-pointer">
            {/* Navigation Buttons */}
            <button
              onClick={scrollPrev}
              className="flex-center w-8 md:w-11 border border-[hsl(var(--lb-blue-400))] p-2 rounded-l-[50] opacity-30 hover:opacity-100 hover:text-white hover:bg-transparent cursor-default"
            >
              <Image src={chevronLeft} alt="left" />
            </button>

            <button
              onClick={scrollNext}
              className="flex-center w-8 md:w-11 border border-[hsl(var(--lb-blue-400))] p-2 border-l-0 hover:opacity-100 text-blue-200 opacity-30 hover:text-white hover:bg-transparent rounded-r-[50]"
            >
              <Image src={chevronRight}  alt="right" />
            </button>
          </div>
        </div>
      </div>

      {/* Embla Carousel Wrapper */}
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex space-x-2 w-[352px]">
          {casinoGames.length > 0 ? casinoGames?.map((game) => (
            <Card
              iconUrl={game?.thumbnailUrl}
              key={game?.id}
              handleFavoriteGame={handleFavoriteGame}
            />
          )) : <p className="text-green-400 text-sm text-center">No data to display</p>}
        </div>
      </div>
    </div>
  );
}
