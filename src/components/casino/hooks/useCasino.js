import { gamesByCategory } from '@/services/getRequests';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';

const useCasino = () => {
  const [gameData, setGameData] = useState([]);
  const [gameLoading, setGameLoading] = useState(false);
  const [gameError, setGameError] = useState(null);
  const [pageNo, setPageNo] = useState(1);
  const [limit, setLimit] = useState(10);
  const params = useParams();
  const categoryName = params.category;
const payload = { limit: limit, pageNo: pageNo };

  const getGames = async () => {
    setGameLoading(true);
    setGameError(null);
    try {
      const response = await gamesByCategory(payload);
      setGameData(response?.data?.data?.casinoGames?.rows);
    } catch (err) {
      setGameError(err.message);
    } finally {
      setGameLoading(false);
    }
  };

  useEffect(() => {
    getGames();
  }, []);
  const formateData = gameData.filter((game) => game.name.EN === categoryName);

  return {
    formateData,
    gameError,
    gameLoading,
    setPageNo,
    setLimit
  };
};

export default useCasino;
