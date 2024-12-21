import { useIsMobile } from '@/hooks/use-mobile';
import { removeFav } from '@/services/deleteRequest';
import { getAllGames } from '@/services/getRequests';
import { addFav } from '@/services/postRequest';
import { useStateContext } from '@/store';
import { useParams, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';

const useProviderGames = () => {
  const [gameData, setGameData] = useState([]);
  const [gameLoading, setGameLoading] = useState(false);
  const [gameError, setGameError] = useState(null);
  const [pageNo, setPageNo] = useState(1);
  const [limit, setLimit] = useState(10);
  const [favSucess, setFavSucess] = useState(false);
  const [totalCount, setTotalCount] = useState(null);
  const isMobile = useIsMobile();
  const defaultLimit = isMobile ? 9 : 10;
  const params = useParams();

  const searchParams = useSearchParams();
  const id = searchParams.get('id');

  const {
    state: { user },
  } = useStateContext();

  const categoryId = id ? id : params?.id;
  const payload = { limit: limit, pageNo: pageNo, categoryId };

  const getGames = async () => {
    setGameLoading(true);
    setGameError(null);
    try {
      const response = await getAllGames(payload);
      setGameData(response?.data?.categoryGames?.rows);
      setTotalCount(response?.data?.categoryGames?.count);
    } catch (err) {
      setGameError(err.message);
    } finally {
      setGameLoading(false);
    }
  };

  useEffect(() => {
    getGames();
  }, [favSucess, pageNo, limit]);

  const handleFav = async ({ gameId, isFav }) => {
    if (isFav) {
      await removeFav({
        casinoGameId: gameId,
        userId: user?.userId,
      });
      setFavSucess(!favSucess);
    } else {
      try {
        try {
          await addFav({ casinoGameId: gameId, userId: user?.userId });
          setFavSucess(!favSucess);
        } catch (error) {
          console.log('error', error);
        }
      } catch (e) {
        console.log(e);
      }
    }
  };
  const handleFavoriteGame = (gameId, isFav) => {
    handleFav({ gameId, isFav });
  };

  useEffect(() => {
    setLimit(defaultLimit);
  }, [isMobile]);

  return {
    formateData: gameData,
    gameError,
    gameLoading,
    setPageNo,
    setLimit,
    handleFavoriteGame,
    pageNo,
    limit,
    totalCount,
    defaultLimit
  };
};

export default useProviderGames;
