import { removeFav } from '@/services/deleteRequest';
import { getAllGames } from '@/services/getRequests';
import { addFav } from '@/services/postRequest';
import { useStateContext } from '@/store';
import { useEffect, useState } from 'react';

const useCasino = ({ providerId, categoryId }) => {
  const [gameData, setGameData] = useState([]);
  const [gameLoading, setGameLoading] = useState(false);
  const [gameError, setGameError] = useState(null);
  const [pageNo, setPageNo] = useState(1);
  const [limit, setLimit] = useState(10);
  // const searchParams = useSearchParams();
  const [favSucess, setFavSucess] = useState(false);
  const [totalCount, setTotalCount] = useState(null);
  const {
    state: { user },
  } = useStateContext();

  const payload = {
    limit,
    pageNo,
    provider: providerId ? providerId : '',
    category: categoryId ? categoryId : '',
  };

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
  }, [favSucess, pageNo, limit, providerId, categoryId]);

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

  return {
    formateData: gameData,
    gameError,
    gameLoading,
    setPageNo,
    setLimit,
    handleFavoriteGame,
    limit,
    totalCount,
  };
};

export default useCasino;
