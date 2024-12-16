import { removeFav } from '@/services/deleteRequest';
import { gamesByCategory } from '@/services/getRequests';
import { addFav } from '@/services/postRequest';
import { useStateContext } from '@/store';
import useEmblaCarousel from 'embla-carousel-react';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';

function useCasinoSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: false,
    align: 'start',
  });
  const [gameData, setGameData] = useState([]);
  const [gameLoading, setGameLoading] = useState(false);
  const [gameError, setGameError] = useState(null);
  const [pageNo, setPageNo] = useState(1);
  const [limit, setLimit] = useState(10);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const [isFavPending, setFavPending] = useState(false);
  const [favError, setFavError] = useState(null);
  const router = useRouter();
  const {
    state: { user },
  } = useStateContext();

  const getGames = async () => {
    setGameLoading(true);
    setGameError(null);
    try {
      const response = await gamesByCategory({ limit, pageNo });
      
      setGameData((prevData) => {
        const updatedData = [
          ...prevData,
          ...(response?.data?.casinoGames || []),
        ];
        if (emblaApi) {
          emblaApi.reInit();
        }
        return updatedData;
      });
    } catch (err) {
      setGameError(err.message);
    } finally {
      setGameLoading(false);
    }
  };

  useEffect(() => {
    getGames();
  }, [pageNo, limit]);

  const handleFav = async ({ gameId, isFav }) => {
    setFavPending(true);
    if (isFav) {
      await removeFav({ casinoGameId: gameId }).then(() => {
        setFavPending(false);
        // if (isFavSec) {
        //    const data = gamesData.filter(obj => obj.id !== gameId)
        //    setGamesData(data)
        // } else {
        //   setGamesData((prevGames) =>
        //      prevGames.map((game) =>
        //        game.id === gameId ? { ...game, isFavorite: !isFav } : game
        //      )
        //    )
        // }
      });
    } else {
      try {
        await addFav({ casinoGameId: gameId, userId: user?.userId }).then(
          () => {
            setFavPending(false);
            // setGamesData((prevGames) =>
            //   prevGames.map((game) =>
            //     game.id === gameId ? { ...game, isFavorite: !isFav } : game
            //   )
            // )
          }
        );
      } catch (e) {
        setFavPending(false);
        setFavError(e.message);
      }
    }
  };

  useEffect(() => {
    if (emblaApi) {
      const checkScrollButtons = () => {
        setCanScrollPrev(emblaApi.canScrollPrev());
        setCanScrollNext(emblaApi.canScrollNext());
      };

      emblaApi.on('select', checkScrollButtons);
      emblaApi.on('reInit', checkScrollButtons);
      checkScrollButtons();
    }
  }, [emblaApi, gameData]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const handleFavoriteGame = (gameId,isFav) => {
    handleFav({gameId,isFav});
  };
  const clickHandler = (categoryName) => {
    router.push(`/casino/${categoryName}`);
  };
  return {
    emblaRef,
    scrollNext,
    scrollPrev,
    handleFavoriteGame,
    gameData,
    gameLoading,
    gameError,
    setPageNo,
    setLimit,
    canScrollNext,
    canScrollPrev,
    clickHandler,
    isFavPending,
    favError,
  };
}

export default useCasinoSection;
