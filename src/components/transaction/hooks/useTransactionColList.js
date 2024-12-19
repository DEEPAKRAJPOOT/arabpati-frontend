'use client';

import {
  getAllCasinoTransaction,
  getAllTransaction,
} from '@/services/getRequests';
import { useCallback, useState } from 'react';

const useTransactionColList = () => {
  // const [purpose, setPurpose] = useState('');
  const [pageNo, setPageNo] = useState(1);
  const [limit, setLimit] = useState(10);
  const [data, setData] = useState([]);
  const [casinoData, setCasinoData] = useState([]);
  const [loading, setLoading] = useState(false);

  const getTransactionData = useCallback(
    async ({ purpose = 'purpose' }) => {
      const payload = { limit: limit, pageNo: pageNo, purpose: purpose };
      setLoading(true);
      try {
        const response = await getAllTransaction(payload);
        setData(response?.data?.data || []);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    },
    [limit, pageNo, loading]
  );

  const getCasinoTransactionData = useCallback(async () => {
    const payload = { limit: limit, pageNo: pageNo };
    setLoading(true);
    try {
      const response = await getAllCasinoTransaction(payload);
      setCasinoData(response?.data?.data || []);
      setLoading(false);
    } catch (error) {
      console.log(error.message);
    }
    // finally {
    //   setLoading(false);
    // }
  }, [pageNo, limit]);

  // const buyData = [
  //   {
  //     transactionDate: '26/11/2024',
  //     transactionAmount: 2000,
  //     beforeBalance: 223333,
  //     transactionType: 'deposit',
  //   },
  //   {
  //     transactionDate: '27/11/2024',
  //     transactionAmount: 2000,
  //     beforeBalance: 223333,
  //     transactionType: 'deposit',
  //   },
  // ];
  // useEffect(() => {
  //   getCasinoTransactionData();
  //   getTransactionData('purchase');
  // }, [getCasinoTransactionData]);

  return {
    loading,
    data,
    casinoData,
    limit,
    getTransactionData,
    getCasinoTransactionData,
    setPageNo,
    setLimit,
  };
};
export default useTransactionColList;
