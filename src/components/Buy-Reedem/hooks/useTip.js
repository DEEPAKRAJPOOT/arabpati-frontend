import { useState } from 'react';
import { TipCurrencyList } from '../constants';

const useTip = () => {
    const tipCurrencyList = TipCurrencyList;
    const [currency, setCurrency] = useState(tipCurrencyList[1]);
    const [checked, setChecked] = useState(false);
    const handleSelect = (item) => {
        setCurrency(item);
    };
    return { tipCurrencyList, currency, handleSelect, checked, setChecked };
};
export default useTip;