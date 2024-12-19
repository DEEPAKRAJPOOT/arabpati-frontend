import { useState, useEffect } from 'react';

const useGamePlay = (gameId) => {
  const [gamePlayUrl, setGamePlayUrl] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    if (!gameId) return;

    const fetchGamePlay = async () => {
      try {
        setIsLoading(true);
        // const payload = {
        //   gameId,
        // };
        // const response = await getGamePlay(payload);
        // setGamePlayUrl(response.data.data.gameLauchUrl);
        setGamePlayUrl();
      } catch (error) {
        console.log(error, 'error');
        setIsError(true);
      } finally {
        setIsLoading(false);
      }
    };

    fetchGamePlay();
  }, [gameId]);

  return { gamePlayUrl, isLoading, isError };
};

export default useGamePlay;
