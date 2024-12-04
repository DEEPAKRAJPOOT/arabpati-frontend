'use client';
import { useState, useEffect } from 'react';

const useTimer = (initialTimeInMilliseconds, setActive) => {
  const initialTime = Math.floor(initialTimeInMilliseconds / 1000);
  const [timeLeft, setTimeLeft] = useState(initialTime);
  useEffect(() => {
    if (timeLeft === 0 && setActive) {
      setActive(false);
    }
  }, [timeLeft, setActive]);

  useEffect(() => {
    const timerId = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 0) {
          clearInterval(timerId);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timerId);
  }, []);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return {
      minutes: String(mins).padStart(2, '0'),
      seconds: String(secs).padStart(2, '0'),
    };
  };

  return formatTime(timeLeft);
};

export default useTimer;
