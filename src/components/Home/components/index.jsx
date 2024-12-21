'use client';
import React from 'react';
import Banner from './banner';
import CasinoSection from './CasinoSection';
import useCasinoSection from '../hooks/useCasinoSection';
import { isEmpty } from '@/lib/utils';
import HomeCustomCardSkeleton from '@/common/components/home-custom-card-skeleton';

function HomePage() {
  const { gameData, gameLoading, defaultLoadingCount } = useCasinoSection();
  return (
    <div className="flex w-full flex-none flex-col items-center p-[3vw] bg-[hsl(var(--main-background))]">
      <Banner />
      {gameLoading ? <>
        <HomeCustomCardSkeleton rows={defaultLoadingCount} />
        <HomeCustomCardSkeleton rows={defaultLoadingCount} />
        <HomeCustomCardSkeleton rows={defaultLoadingCount} />
      </>
        :
        gameData?.map(
          (game) =>
            !(isEmpty(game?.CasinoGames)) && (
              <CasinoSection
                key={game?.id}
                categoryId={game?.id}
                categoryName={game?.name?.EN}
                casinoGames={game?.CasinoGames}
                {...game}
              />
            )
        )}

    </div>
  );
}

export default HomePage;
