'use client';

import { getAllTransaction } from '@/services/getRequests';
import { useEffect } from 'react';

const useTransactionColList = () => {
  const getTransactionData = async () => {
    try {
      const response = await getAllTransaction();
      console.log('response>>', response);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getTransactionData();
  }, []);

  const buyData = [
    {
      transactionDate: '26/11/2024',
      transactionAmount: 2000,
      beforeBalance: 223333,
      transactionType: 'deposit',
    },
    {
      transactionDate: '27/11/2024',
      transactionAmount: 2000,
      beforeBalance: 223333,
      transactionType: 'deposit',
    },
  ];

  return { buyData };
};
export default useTransactionColList;
