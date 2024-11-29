'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { REEDEM_DROPDOWN_LIST } from '../constants';
import { WithdrawPayment } from '@/services/postRequest';

const useReedem = () => {
  const [isOpen, setIsOpen] = useState(false);
  const cryptoCurency = REEDEM_DROPDOWN_LIST;
  const [selectedCrypto, setSelectedCrypto] = useState(cryptoCurency[0]);
  const [res, setRes] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showToast, setShowToast] = useState(false);

  const { control, handleSubmit } = useForm({
    mode: 'onBlur',
  });

  const handleClick = () => {
    setIsOpen((prevState) => !prevState);
  };

  const handleSelect = (crypto) => {
    setSelectedCrypto(crypto);
  };

  const onSubmit = async (formData) => {
    const amount = parseInt(formData.amount);
  
    setLoading(true);
    setError(null);
    const data ={
      amount,
      'currency' : 'RSC'
    };

    try {
      const response = await WithdrawPayment(data);
      setRes(response);
      
    } catch (apiError) {
      setError(apiError.message || 'Something went wrong!');
    } finally {
      setLoading(false);
    }
  };

  return {
    isOpen,
    handleClick,
    handleSelect,
    selectedCrypto,
    cryptoCurency,
    control,
    handleSubmit,
    onSubmit,
    loading,
    error,
    res,
    showToast,
    setShowToast

  };
};

export default useReedem;
