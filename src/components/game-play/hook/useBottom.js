/* eslint-disable no-undef */
import { removeFav } from '@/services/deleteRequest';
import { getAllGames } from '@/services/getRequests';
import { addFav } from '@/services/postRequest';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

const useBottom = (gamePlayRef) => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const { gameId } = useParams();
  const router = useRouter();
  const isFav = router.state?.isFavorite;
  const [favSucess, setFavSucess] = useState(false);
  console.log('gameId', gameId);
  console.log('extraData', router.state);
  useEffect(() => {
    // Access the state object
  }, [router]);

  const getFavorite = async () => {
    try {
      const response = await getAllGames();
      console.log('response', response.data.categoryGames);
    const game = response.data.categoryGames.find(game => game.id === gameId);
    console.log('game', game);
    } catch (error) {
      console.log('error', error);
    }
  };
  useEffect(() => {
    getFavorite();
  }, []);

  const handleFavoriteGame = () => {
    handleFav({ gameId, isFav });
  };

  const toggleFullscreen = () => {
    if (!isFullscreen) {
      if (gamePlayRef.current.requestFullscreen) {
        gamePlayRef.current.requestFullscreen();
      } else if (gamePlayRef.current.mozRequestFullScreen) {
        gamePlayRef.current.mozRequestFullScreen(); // Firefox
      } else if (gamePlayRef.current.webkitRequestFullscreen) {
        gamePlayRef.current.webkitRequestFullscreen(); // Chrome, Safari, Opera
      } else if (gamePlayRef.current.msRequestFullscreen) {
        gamePlayRef.current.msRequestFullscreen(); // IE/Edge
      }
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      } else if (document.mozCancelFullScreen) {
        document.mozCancelFullScreen(); // Firefox
      } else if (document.webkitExitFullscreen) {
        document.webkitExitFullscreen(); // Chrome, Safari, Opera
      } else if (document.msExitFullscreen) {
        document.msExitFullscreen(); // IE/Edge
      }
      setIsFullscreen(false);
    }
  };
  useEffect(() => {
    const handleFullscreenChange = () => {
      if (
        document.fullscreenElement === null &&
        !document.mozFullScreenElement &&
        !document.webkitFullscreenElement &&
        !document.msFullscreenElement
      ) {
        setIsFullscreen(false);
      }
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
    document.addEventListener('mozfullscreenchange', handleFullscreenChange);
    document.addEventListener('msfullscreenchange', handleFullscreenChange);

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener(
        'webkitfullscreenchange',
        handleFullscreenChange
      );
      document.removeEventListener(
        'mozfullscreenchange',
        handleFullscreenChange
      );
      document.removeEventListener(
        'msfullscreenchange',
        handleFullscreenChange
      );
    };
  }, []);

  const handleFav = async ({ gameId, isFav }) => {
    if (isFav) {
      await removeFav({
        casinoGameId: gameId,
        userId: user?.userId,
      });
      setFavSucess(false);
    } else {
      try {
        try {
          await addFav({ casinoGameId: gameId, userId: user?.userId });
          setFavSucess(true);
        } catch (error) {
          console.log('error', error);
        }
      } catch (e) {
        console.log(e);
      }
    }
  };

  return {
    isFullscreen,
    toggleFullscreen,
    handleFavoriteGame,
    favSucess,
  };
};

export default useBottom;
