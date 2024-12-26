'use client';
import { getBonusService } from '@/services/getRequests';
import { useEffect, useState } from 'react';

const usePromotion = () => {
  const [activeTab, setActiveTab] = useState(null);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchBonus = async () => {
    setLoading(true);
    try {
      const response = await getBonusService();

      setData(response?.data?.bonus?.rows);
    } catch (error) {
      console.error('Failed to fetch bonus:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBonus();
  }, []);
  useEffect(() => {
    if (data.length > 0) {
      setActiveTab(data[0]?.id);
    }
  }, [data]);

  const TAB_CONTROLS = data.map((item) => ({
    label: item?.promotionTitle,
    value: item?.id,
  }));
  const bonusData = data.find((item) => item?.id === activeTab);
  return {
    TAB_CONTROLS,
    loading,
    activeTab,
    setActiveTab,
    bonusData,
  };
};

export default usePromotion;
