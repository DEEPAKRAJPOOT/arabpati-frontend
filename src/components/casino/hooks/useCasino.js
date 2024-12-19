import { getAllGames } from '@/services/getRequests';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';

const useCasino = () => {
  const [gameData, setGameData] = useState([]);
  const [gameLoading, setGameLoading] = useState(false);
  const [gameError, setGameError] = useState(null);
  const [pageNo, setPageNo] = useState(1);
  const [limit, setLimit] = useState(10);
  const searchParams = useSearchParams();

  const id = searchParams.get('id');

  const payload = { limit: limit, pageNo: pageNo, category: id };

  const getGames = async () => {
    setGameLoading(true);
    setGameError(null);
    try {
      const response = await getAllGames(payload);
      console.log(response?.data, 'response----------');
      // const formateData = response?.data?.casinoGames?.rows?.filter((game) => game.name.EN === categoryName) || [];
      setGameData(response?.data?.categoryGames?.rows);
    } catch (err) {
      setGameError(err.message);
    } finally {
      setGameLoading(false);
    }
  };

  useEffect(() => {
    getGames();
  }, []);


  return {
    formateData: gameData,
    gameError,
    gameLoading,
    setPageNo,
    setLimit,
  };
};

export default useCasino;
