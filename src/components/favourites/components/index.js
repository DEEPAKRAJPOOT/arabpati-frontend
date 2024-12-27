'use client';
import Card from '@/common/components/custom-card/component';
import useFavourite from '../hooks/useFavourite';
// import { CASINO_TEMP_FAV_IMAGES } from '../constants';
import { favouriteImg, noDataFound } from '@/assets/png';
import Image from 'next/image';
// import BetsTable from '@/common/components/bets-table/components';
import CustomCardSkeleton from '@/common/components/custom-card-skeleton';
import PaginationSection from '@/common/components/pagination-section';
import { isEmpty } from '@/lib/utils';

const Favourites = () => {
  const { t, data, loading, handleFavoriteGame, limit, setLimit, totalCount } = useFavourite();
  const renderLoading = () => {
    return (
      <>
        <CustomCardSkeleton />
        {/* <CustomTableSkeleton /> */}
      </>
    );
  };
  return (
    <div className="bg-[hsl(var(--main-background))] pt-[0vw]">
      <div className=" h-20 flex  justify-between items-center bg-[hsl(var(--lb-purple-950))] my-6">
        <h1 className="font-bold text-xl mx-8">{t('Favourites')}</h1>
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
      <div className="px-[3vw]">
        {isEmpty(data) ? (
          <div className="text-gray-500 text-center  p-10 mx-auto flex  items-center justify-center h-[400px] m-6">
            <div>
              <Image
                src={noDataFound}
                alt="No data found"
                className="h-60 w-60 mx-8"

              />
              <div>No favourites yet, use the ❤️ to favourite games.</div>
            </div>
          </div>
        ) : (
          <div className="overflow-hidden mx-auto w-[96%] sm:w-[95%]">
            <div className="flex w-full flex-wrap gap-2 sm:gap-2">
              {data.map((games) => (
                <Card
                  iconUrl={
                    games?.CasinoGames?.thumbnailUrl?.Image ||
                    'https://fungamess.games/images/games/yjow4Z3A7NYOHK4r13VeWnEMX0FJ5LjP3bRUNjen.png'
                  }
                  key={games?.CasinoGames?.id}
                  handleFavoriteGame={() =>
                    handleFavoriteGame(
                      games?.CasinoGames?.id,
                      games?.CasinoGames?.isFavorite
                    )
                  }
                  isFavorite={games?.CasinoGames?.isFavorite}
                  casinoGameId={games?.CasinoGames?.casinoGameId}
                  id={games?.CasinoGames?.id}
                  {...games}
                />
              ))}
            </div>
            <PaginationSection
              limit={limit}
              totalCount={totalCount}
              setLimit={setLimit}
              loading={loading}
              renderLoading={renderLoading}
            />
          </div>
        )}
        <div className="my-6">{/* <BetsTable /> */}</div>
      </div>
    </div>
  );
};

export default Favourites;
