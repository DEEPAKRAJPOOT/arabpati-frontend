import { getVipService } from '@/services/getRequests';
import { useStateContext } from '@/store';
import { useEffect, useState } from 'react';

const useProgress = () => {
  const {
    state: { user },
  } = useStateContext();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const getVipRewards = async () => {
    setLoading(true);
    try {
      const response = await getVipService();
      setData(response?.data?.data?.vipTiers);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    getVipRewards();
  }, []);
  return { user, data, loading };
};

export default useProgress;
