'use client';
import { getBannersService } from '../../../services/getRequests';
import React, { useCallback, useEffect, useState } from 'react';

function useBanner() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [api, setApi] = useState(null);
  const [bannerData, setBannerData] = useState([]);
  const [bannerLoading, setBannerLoading] = useState(false);
  const [bannerError, setBannerError] = useState(null);

  const getBanner = async () => {
    setBannerLoading(true);
    setBannerError(null);
    try {
      const response = await getBannersService();
      setBannerData(response?.data);
    } catch (err) {
      setBannerError(err.message);
    } finally {
      setBannerLoading(false);
    }
  };
  useEffect(() => {
    getBanner();
  }, []);

  const onSelect = useCallback(() => {
    if (api) {
      setSelectedIndex(api.selectedScrollSnap());
    }
  }, [api]);

  React.useEffect(() => {
    if (!api) return;
    api.on('select', onSelect);
    return () => api.off('select', onSelect);
  }, [api, onSelect]);
  return {
    selectedIndex,
    setApi,
    api,
    bannerData,
    bannerError,
    bannerLoading
  };
}

export default useBanner;
