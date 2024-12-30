'use client';
import { chevronLeft, chevronRight, gameIcon } from '@/assets/svg';
import Card from '@/common/components/custom-card/component';
import Image from 'next/image';
import useCasinoSection from '../../hooks/useCasinoSection';
// import { CASINO_TEMP_IMAGES } from '../../constants';

export default function CasinoSection({
  categoryId,
  categoryName,
  casinoGames,
}) {
  const {
    emblaRef,
    scrollNext,
    scrollPrev,
    handleFavoriteGame,
    canScrollNext,
    canScrollPrev,
    clickHandler,
  } = useCasinoSection();
  return (
    <div className="relative w-full  mx-auto mt-2">
      <div className="flex justify-between items-center">
        <h2 className="flex text-white justify-start items-center  bg-[rgb(var(--lb-blue-800))] p-3 md:px-3 rounded-[50] m-2 relative font-extrabold">
          <Image src={gameIcon} alt="category" className="mx-2" />
          {categoryName}
        </h2>
        <div className="flex items-center gap-x-1 md:gap-x-2">
          <button
            onClick={() => clickHandler({ categoryId })}
            className="text-white font-bold text-sm flex-center p-2 rounded-sm hover:bg-transparent bg-[rgb(var(--lb-blue-800))] "
          >
            Show All
          </button>
          <div className="flex bg-[rgb(var(--lb-blue-800))] rounded-[50] text-center cursor-pointer">
            <button
              onClick={scrollPrev}
              disabled={!canScrollPrev}
              className={`flex-center w-8 md:w-11 border border-[hsl(var(--lb-blue-400))] p-2 rounded-l-[50] opacity-30 hover:opacity-100 hover:text-white hover:bg-transparent cursor-default ${
                canScrollPrev
                  ? 'hover:opacity-100 hover:text-white'
                  : 'opacity-30 cursor-not-allowed'
              }`}
            >
              <Image src={chevronLeft} alt="left" />
            </button>

            <button
              onClick={scrollNext}
              disabled={!canScrollNext}
              className={`flex-center w-8 md:w-11 border border-[hsl(var(--lb-blue-400))] p-2 border-l-0 hover:opacity-100 text-blue-200 opacity-30 hover:text-white hover:bg-transparent rounded-r-[50] ${
                canScrollNext
                  ? 'hover:opacity-100 hover:text-white'
                  : 'opacity-30 cursor-not-allowed'
              }`}
            >
              <Image src={chevronRight} alt="right" />
            </button>
          </div>
        </div>
      </div>

      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex space-x-2 w-[352px]">
          {casinoGames?.map((game) => (
            <div
              key={game.id}
              className="min-w-[110px] md:min-w-[160px]"
              >
            <Card
              iconUrl={
                game?.thumbnailUrl?.image ||
                'https://fungamess.games/images/games/yjow4Z3A7NYOHK4r13VeWnEMX0FJ5LjP3bRUNjen.png'
              }
              key={game?.id}
              handleFavoriteGame={() =>
                handleFavoriteGame(game?.id, game?.isFavorite)
              }
              casinoGameId={game?.casinoGameId}
              isFavorite={game?.isFavorite}
              id={game?.id}
            />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
