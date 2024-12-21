// import { favourite } from '@/assets/svg';
import { useIsMobile } from '@/hooks/use-mobile';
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
  const [gameLoading, setGameLoading] = useState(true);
  const [gameError, setGameError] = useState(null);
  const [pageNo, setPageNo] = useState(1);
  const [limit, setLimit] = useState(10);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const isMobile = useIsMobile();
  // const [isFavPending, setFavPending] = useState(false);
  // const [favError, setFavError] = useState(null);

  const [favSucess, setFavSucess] = useState(false);
  const router = useRouter();
  const {
    state: { user, rightPanel },
  } = useStateContext();
  const defaultLoadingCount = isMobile ? 3 : rightPanel ? 8 : 6;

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
    // setFavSucess(false)
  }, [pageNo, limit, favSucess]);

  const handleFav = async ({ gameId, isFav }) => {

    // setFavPending(true);
    if (isFav) {
      const response = await removeFav({
        casinoGameId: gameId,
        userId: user?.userId,
      });
      setFavSucess(response?.data?.success);
    } else {
      // try {
      try {
        await addFav({
          casinoGameId: gameId,
          userId: user?.userId,
        });
        setFavSucess(true);
      } catch (error) {
        console.log('error', error);
      }
      // } catch (e) {
      // setFavPending(false);
      // setFavError(e.message);
      // }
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

  const handleFavoriteGame = (gameId, isFav) => {
    handleFav({ gameId, isFav });
  };
  const clickHandler = ({ categoryId }) => {
    router.push(`/category/${categoryId}`);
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
    defaultLoadingCount
    // isFavPending,
    // favError,
  };
}

export default useCasinoSection;
