import { getVipService } from '@/services/getRequests';
import { useStateContext } from '@/store';
import { useEffect } from 'react';

const useProgress = () => {
  const {
    state: { user },
  } = useStateContext();
  const getVipRewards = async () => {
    try {
      const response = await getVipService();
      console.log(response);
    } catch (error) {
      console.log(error);
    }

    //    const response = await getVipService();
  };
  useEffect(() => {
    getVipRewards();
  }, []);
  return { user };
};

export default useProgress;
