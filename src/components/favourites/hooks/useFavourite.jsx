import { removeFav } from '@/services/deleteRequest';
import { getFavGameList } from '@/services/getRequests';
import { addFav } from '@/services/postRequest';
import { useStateContext } from '@/store';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

const useFavourite = () => {
  const { t } = useTranslation();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pageNo, setPageNo] = useState(1);
  const [limit, setLimit] = useState(10);
  const [favSucess, setFavSucess] = useState(false);
  const [totalCount, setTotalCount] = useState(false);
  const {
    state: { user },
  } = useStateContext();

  const fetchFavGameList = async () => {
    setLoading(true);
    setError(null);

    try {
      const payload = { limit, pageNo };
      const response = await getFavGameList(payload);

      setData(response?.data?.favoriteGames?.rows || []);
      setTotalCount(response?.data?.favoriteGames?.count);
    } catch (err) {
      setError(err.message || 'Something went wrong!');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFavGameList();
    setFavSucess(false);
  }, [limit, pageNo, favSucess]);

  const handleFav = async ({ gameId, isFav }) => {
    // setFavPending(true);
    if (isFav) {
      const response = await removeFav({
        casinoGameId: gameId,
        userId: user?.userId,
      });
      setFavSucess(response?.data?.success);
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
    t,
    data,
    loading,
    error,
    handleFavoriteGame,
    setPageNo,
    setLimit,
    limit,
    totalCount,
  };
};

export default useFavourite;
