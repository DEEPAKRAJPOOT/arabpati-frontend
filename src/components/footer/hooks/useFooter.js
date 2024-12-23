'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

const useFooter = () => {
  const [isGamePlay, setIsGamePlay] = useState(false);
  const { t } = useTranslation();
  const pathname = usePathname();

  useEffect(() => {
    if (pathname.includes('game-play')) {
      setIsGamePlay(true);
    } else {
      setIsGamePlay(false);
    }
  }, [pathname]);
  return { isGamePlay, t };
};

export default useFooter;
