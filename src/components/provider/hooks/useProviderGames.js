import { gamesByCategory } from '@/services/getRequests';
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

  return {
    formateData: gameData,
    gameError,
    gameLoading,
    setPageNo,
    setLimit,
  };
};

export default useProviderGames;
