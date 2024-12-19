import { removeFav } from '@/services/deleteRequest';
import { gamesByCategory } from '@/services/getRequests';
import { addFav } from '@/services/postRequest';
import { useStateContext } from '@/store';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';

const useProviderGames = () => {
  const [gameData, setGameData] = useState([]);
  const [gameLoading, setGameLoading] = useState(false);
  const [gameError, setGameError] = useState(null);
  const [pageNo, setPageNo] = useState(1);
  const [limit, setLimit] = useState(10);
  const params = useParams();
  const providerId = params.id;
  const {
    state: { user },
  } = useStateContext();

  const payload = { limit: limit, pageNo: pageNo, providerId };

  const getGames = async () => {
    setGameLoading(true);
    setGameError(null);
    try {
      const response = await gamesByCategory(payload);
      setGameData(response?.data?.casinoGames);
    } catch (err) {
      setGameError(err.message);
    } finally {
      setGameLoading(false);
    }
  };

  useEffect(() => {
    getGames();
  }, [providerId]);

  const handleFav = async ({ gameId, isFav }) => {
    // setFavPending(true);
    if (isFav) {
       await removeFav({
        casinoGameId: gameId,
        userId: user?.userId,
      });
      // setFavSucess(response?.data?.success);
    } else {
      try {
        try {
          await addFav({ casinoGameId: gameId, userId: user?.userId }).then(
            () => {
              // setFavPending(false);
              // setGameData((prevGames) =>
              //   prevGames.map((game) =>
              //     game.id === gameId ? { ...game, isFavorite: !isFav } : game
              //   )
              // )
            }
          );
        } catch (error) {
          console.log('error', error);
        }
      } catch (e) {
        console.log(e);
        // setFavPending(false);
        // setFavError(e.message);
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
