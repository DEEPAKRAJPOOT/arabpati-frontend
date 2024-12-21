import { removeFav } from '@/services/deleteRequest';
import { getAllGames } from '@/services/getRequests';
import { addFav } from '@/services/postRequest';
import { useStateContext } from '@/store';
import { useEffect, useState } from 'react';

const useCasino = ({
  providerId,
  categoryId,
  limit,
  setLimit
}) => {
  const [gameData, setGameData] = useState([]);
  const [gameLoading, setGameLoading] = useState(false);
  const [gameError, setGameError] = useState(null);
  const [pageNo, setPageNo] = useState(1);
  // const searchParams = useSearchParams();
  const [favSucess, setFavSucess] = useState(false);
  const [totalCount, setTotalCount] = useState(null);
  const [isLoadMore, setIsLoadMore] = useState(false);

  const {
    state: { user },
  } = useStateContext();

  const payload = {
    limit,
    pageNo,
    provider: providerId && providerId !== 'all' ? providerId : '',
    category: categoryId && categoryId !== 'all' ? categoryId : '',
  };

  const getGames = async () => {
    setGameLoading(true);
    setGameError(null);
    if (!isLoadMore) setGameData([]);
    try {
      const response = await getAllGames(payload);
      setGameData(response?.data?.categoryGames?.rows);

      setTotalCount(response?.data?.categoryGames?.count);
    } catch (err) {
      setGameError(err.message);
    } finally {
      setGameLoading(false);
      setIsLoadMore(false);
    }
  };

  const onLoadMore = (page) => {
    setLimit(page);
    setIsLoadMore(true);
  };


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
    getGames();
  }, [favSucess, pageNo, limit, providerId, categoryId]);


  return {
    formateData: gameData,
    gameError,
    gameLoading,
    setPageNo,
    handleFavoriteGame,
    totalCount,
    onLoadMore
  };
};

export default useCasino;
