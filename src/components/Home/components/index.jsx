import React from 'react';
import Banner from './banner';
import CasinoSection from './CasinoSection';

function HomePage() {
  return (
    <div className="flex w-full flex-none flex-col items-center p-[3vw] bg-[hsl(var(--main-background))]">
      <Banner />
      <CasinoSection categoryName={'Original Slots'} />
      <CasinoSection categoryName={'classic Slots'} />
    </div>
  );
}

export default HomePage;