'use client';
import React from 'react';
import Banner from './banner';
import CasinoSection from './CasinoSection';
import useCasinoSection from '../hooks/useCasinoSection';

function HomePage() {
  const { gameData, gameLoading } = useCasinoSection();
  return (
    <div className="flex w-full flex-none flex-col items-center p-[3vw] bg-[hsl(var(--main-background))]">
      <Banner />
      {gameData.map((game) => (
        <CasinoSection
          key={game?.id}
          categoryName={game?.name?.EN}
          casinoGames={game?.CasinoGames}
        />
      ))}
    </div>
  );
}

export default HomePage;
