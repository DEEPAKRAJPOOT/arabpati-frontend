'use client';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

function useHeader() {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);

  const handleClick = () => {
    setIsOpen(prevState => !prevState);
  };

  return {
    isOpen,
    handleClick,
    t
  };
}

export default useHeader;
