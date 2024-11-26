'use client';

const { getCmsPageDetail } = require('@/services/getRequests');
const { useState, useEffect } = require('react');

const useCmsDetails = () => {
  const [cmsDetails, setCmsDetails] = useState([]);
  const [cmsLoading, setCmsLoading] = useState(false);
  const [cmsError, setCmsError] = useState(null);

  const getCmsDetail = async () => {
    setCmsLoading(true);
    setCmsError(null);
    try {
      const payload = {
        slug: 'faq',
      };
      const response = await getCmsPageDetail(payload);
      setCmsDetails(response?.data?.data?.cmsDetails);
    } catch (err) {
      setCmsError(err.message);
    } finally {
      setCmsLoading(false);
    }
  };
  useEffect(() => {
    getCmsDetail();
  }, []);

  return {
    cmsDetails,
    cmsLoading,
    cmsError,
  };
};
export default useCmsDetails;
