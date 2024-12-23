import { useState } from 'react';
import { RainCurrencyList } from '../constants';
import { useTranslation } from 'react-i18next';

const useRain = () => {
  const { t } = useTranslation();
  const rainCurrencyList = RainCurrencyList;
  const [currency, setCurrency] = useState(rainCurrencyList[1]);
  const [playerType, setPlayerType] = useState('All');
  const [message, setMessage] = useState('Good luck everyone!');

  const handleSelect = (item) => {
    setCurrency(item);
  };

  return {
    t,
    rainCurrencyList,
    setCurrency,
    setPlayerType,
    setMessage,
    currency,
    playerType,
    message,
    handleSelect,
  };
};

export default useRain;
