import { getCategoryList } from '@/services/getRequests';
import { useEffect, useState } from 'react';

const useProvider = () => {
  const [providerData, setProviderData] = useState([]);
  const [providerLoading, setProviderLoading] = useState(false);
  const [providerError, setProviderError] = useState(null);

  const getProviderGamesList = async () => {
    setProviderLoading(true);
    setProviderError(null);
    try {
      const response = await getCategoryList();

      setProviderData(response?.data?.casinoGames.count);
    } catch (err) {
      setProviderError(err.message);
    } finally {
      setProviderLoading(false);
    }
  };

  useEffect(() => {
    getProviderGamesList();
  }, []);

  return {
    providerLoading,
    providerError,
    providerData,
  };
};

export default useProvider;
