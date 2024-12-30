'use client';
import useGetUserDeatil from '@/common/hook/useGetUserDeatil';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

function useHeader() {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [activeUrl, setActiveUrl] = useState('');

  const { getUser } = useGetUserDeatil();
  useEffect(() => {
    getUser(); 
  }, []);
  const handleClick = () => {
    setIsOpen((prevState) => !prevState);
  };

  const [clickedButton, setClickedButton] = useState('');
  const handleButtonClick = (buttonType) => {
    setClickedButton(buttonType);
    handleClick();
    setActiveUrl(buttonType);
  };

  return {
    isOpen,
    t,
    clickedButton,
    handleButtonClick,
    handleClick,
    // userLoading,
    activeUrl,
  };
}

export default useHeader;
