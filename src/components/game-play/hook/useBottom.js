/* eslint-disable no-undef */
import { useEffect, useState } from 'react';

const useBottom = (gamePlayRef) => {
  const [isRealPlay, setIsRealPlay] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const handleToggle = () => {
    setIsRealPlay((prev) => !prev);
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
      document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
      document.removeEventListener('mozfullscreenchange', handleFullscreenChange);
      document.removeEventListener('msfullscreenchange', handleFullscreenChange);
    };
  }, []);

  return {
    isRealPlay,
    handleToggle,
    isFullscreen,
    toggleFullscreen,
  };
};

export default useBottom;
