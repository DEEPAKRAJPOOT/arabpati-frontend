'use client';
import useGetUserDeatil from '@/common/hook/useGetUserDeatil';
import { useStateContext } from '@/store';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

function useHeader() {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);

  const { dispatch } = useStateContext();
  const { userData, userLoading, userError } = useGetUserDeatil();

  useEffect(() => {
    if (userData && !userLoading && !userError) {
      dispatch({ type: 'SET_USER', payload: userData });
      dispatch({type:'SET_USER_LOADING',payload:userLoading});
      dispatch({type:'SET_USER_ERROR',payload:userError});
    }
  }, [userData, userLoading, userError, dispatch]);

  const handleClick = () => {
    setIsOpen((prevState) => !prevState);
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
    handleClick,
  };
}

export default useHeader;
