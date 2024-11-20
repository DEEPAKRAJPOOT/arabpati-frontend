import { useState } from 'react';
import { REEDEM_DROPDOWN_LIST } from '../constants';

const useReedem = () => {
    const [isOpen, setIsOpen] = useState(false);
    const cryptoCurency = REEDEM_DROPDOWN_LIST;
    const [selectedCrypto, setSelectedCrypto] = useState(cryptoCurency[0]);
    const handleClick=()=>{
        setIsOpen(prevState => !prevState);
    };
    const handleSelect = (crypto) => {
      setSelectedCrypto(crypto);
    };
  return {
    isOpen,
    handleClick,
    handleSelect,
    selectedCrypto,
    cryptoCurency
  };
};

export default useReedem;