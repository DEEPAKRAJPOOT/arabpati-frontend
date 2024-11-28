'use client';
import Card from '@/common/components/custom-card/component';
import React from 'react';
import useFavourite from '../hooks/useFavourite';
import { CASINO_TEMP_FAV_IMAGES } from '../constants';
import Image from 'next/image';
import { favouriteImg } from '@/assets/png';
import BetsTable from '@/common/components/bets-table/components';

const Favourites = () => {
  const { handleFav } = useFavourite();
  return (
    <div className="p-[3vw] bg-[hsl(var(--main-background))] pt-[0vw]">
      <div className="font-bold text-2xl h-20 flex  justify-between items-center bg-[rgb(var(--lb-blue-500))] my-6">
        <h1 className="font-bold text-2xl mx-8">Favourites</h1>
        <Image
          src={favouriteImg}
          alt="favourite Image"
          className="h-20 w-40 mx-8"
        />
      </div>
      {/* <div className="flex flex-wrap space-x-1">
        {CASINO_TEMP_FAV_IMAGES.map((url, index) =>
          <Card iconUrl={url} key={index} handleFavoriteGame={handleFav} />
        )}

      </div> */}
      <div className="overflow-hidden">
        <div className="flex w-full flex-wrap space-x-1">
          {CASINO_TEMP_FAV_IMAGES.map((url, index) => (
            <Card iconUrl={url} key={index} handleFavoriteGame={handleFav} />
          ))}
        </div>
      </div>
      <div className="mt-6">
        <BetsTable />
      </div>
    </div>
  );
};

export default Favourites;
