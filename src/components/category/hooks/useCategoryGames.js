import { removeFav } from '@/services/deleteRequest';
import { gamesByCategory } from '@/services/getRequests';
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
  const params = useParams();

  const searchParams = useSearchParams();
  const id = searchParams.get('id');
  const {
    state: { user },
  } = useStateContext();
  console.log('id', id);

  const categoryId = id ? id : params?.id;
  const payload = { limit: limit, pageNo: pageNo, categoryId };

  const getGames = async () => {
    setGameLoading(true);
    setGameError(null);
    try {
      const response = await gamesByCategory(payload);
      // const formateData =
      //   response?.data?.casinoGames?.rows?.filter(
      //     (game) => game.name.EN === categoryName
      //   ) || [];
      const formattedData =
        response?.data?.casinoGames?.map((game) => game.CasinoGames) || [];
      setGameData(formattedData);
    } catch (err) {
      setGameError(err.message);
    } finally {
      setGameLoading(false);
    }
  };

  useEffect(() => {
    getGames();
  }, [favSucess]);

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
  };
};

export default useProviderGames;
