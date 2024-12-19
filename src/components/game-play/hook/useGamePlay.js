import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { getGamePlay } from '@/services/getRequests';
const useGamePlay = () => {
  const [gamePlayUrl, setGamePlayUrl] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const { gameId } = useParams();

  const fetchGamePlay = async () => {
    try {
      setIsLoading(true);
      const payload = {
        gameId,
        // coinType: 'GC',
        isDemo: true
      };
      const response = await getGamePlay(payload);
      setGamePlayUrl(response?.data);
      // setGamePlayUrl();
    } catch (error) {
      setIsError(true);
      console.log(error, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!gameId) return;



    fetchGamePlay();
  }, [gameId]);

  return { gamePlayUrl, isLoading, isError };
};

export default useGamePlay;
