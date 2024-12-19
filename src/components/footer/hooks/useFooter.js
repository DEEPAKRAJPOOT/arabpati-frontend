'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const useFooter = () => {
  const [isGamePlay, setIsGamePlay] = useState(false);

  const pathname = usePathname();

  useEffect(() => {
    if (pathname.includes('game-play')) {
      setIsGamePlay(true);
    } else {
      setIsGamePlay(false);
    }
  }, [pathname]);
  return { isGamePlay };
};

export default useFooter;
