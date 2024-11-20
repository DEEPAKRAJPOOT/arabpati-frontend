'use client';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

function useHeader() {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);

  const handleClick = () => {
    setIsOpen(prevState => !prevState);
  };

  const [clickedButton, setClickedButton] = useState('');
  const handleButtonClick = (buttonType) => {
    setClickedButton(buttonType);
    handleClick(); 
  };

  return {
    isOpen,
    t,
    clickedButton,
    handleButtonClick,
    handleClick
  };
}

export default useHeader;
