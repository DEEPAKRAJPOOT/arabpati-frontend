/* eslint-disable no-undef */
import { removeFav } from '@/services/deleteRequest';
import { addFav } from '@/services/postRequest';
import { useStateContext } from '@/store';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';

const useBottom = (gamePlayRef, isFavourite) => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const { gameId } = useParams();
  const [favSucess, setFavSucess] = useState(isFavourite);
  const handleFavoriteGame = () => {
    handleFav({ gameId, isFav: favSucess });
  };
  useEffect(() => {
    setFavSucess(isFavourite);
  }, [isFavourite]);

  const {
    state: { user },
  } = useStateContext();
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
        casinoGameId: parseInt(gameId),
        userId: user?.userId,
      });
      setFavSucess(!favSucess);
    } else {
      try {
        try {
          await addFav({
            casinoGameId: parseInt(gameId),
            userId: user?.userId,
          });
          setFavSucess(!favSucess);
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
