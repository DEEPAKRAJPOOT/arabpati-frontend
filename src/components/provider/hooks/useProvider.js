import { getProviderList } from '@/services/getRequests';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';

const useProvider = () => {
  const [providerData, setProviderData] = useState([]);
  const [providerLoading, setProviderLoading] = useState(false);
  const [providerError, setProviderError] = useState(null);
  const params = useParams();
  const providerId = params.id;
  const getProviderGamesList = async () => {
    setProviderLoading(true);
    setProviderError(null);
    try {
      const response = await getProviderList();
      const provider = response?.data?.count.find(
        (game) => game.id === parseInt(providerId)
      );
      if (provider) {
        setProviderData(provider);
      }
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
