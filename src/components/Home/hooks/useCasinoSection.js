'use client';
import { gamesByCategory } from '@/services/getRequests';
import useEmblaCarousel from 'embla-carousel-react';
import { useCallback, useEffect, useState } from 'react';

function useCasinoSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true, align: 'start',
  });
  const [gameData, setGameData] = useState([]);
  const [gameLoading, setGameLoading] = useState(false);
  const [gameError, setGameError] = useState(null);
  const [pageNo, setPageNo] = useState(1);
  const [limit, setLimit] = useState(10);

  const getGames = async () => {
      setGameLoading(true);
      setGameError(null);
      try {
          const response = await gamesByCategory({limit:limit,pageNo:pageNo});
          setGameData(response?.data?.data?.casinoGames?.rows); 
      } catch (err) {
          setGameError(err.message);
      } finally {
          setGameLoading(false); 
      }
  };

  
  useEffect(() => {
      getGames();
  }, [pageNo,limit]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  
  const handleFavoriteGame = () => {

   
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
    setLimit
  };
}

export default useCasinoSection;