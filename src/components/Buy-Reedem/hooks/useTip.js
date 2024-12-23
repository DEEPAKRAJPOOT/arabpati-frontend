import { useState } from 'react';
import { TipCurrencyList } from '../constants';
import { useTranslation } from 'react-i18next';

const useTip = () => {
  const { t } = useTranslation();
  const tipCurrencyList = TipCurrencyList;
  const [currency, setCurrency] = useState(tipCurrencyList[1]);
  const [checked, setChecked] = useState(false);
  const handleSelect = (item) => {
    setCurrency(item);
  };
  return { t, tipCurrencyList, currency, handleSelect, checked, setChecked };
};
export default useTip;
