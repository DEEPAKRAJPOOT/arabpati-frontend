import { getUserDetails } from '@/services/getRequests';
import React, { useEffect, useState } from 'react';

const useUserInfo = () => {
  const [isOpen, setIsOpen] = useState(true);
  const [userData, setUserData] = useState([]);
  const [userLoading, setUserLoading] = useState(false);
  const [userError, setUserError] = useState(null);
  const [userId, setUserId] = useState(1);

  const handleClose = () => {
    setIsOpen((prev) => !prev);
  };
  const handleClick = () => {

  };

  const getUser = async () => {
    setUserLoading(true);
    setUserError(null);
    try {
      const response = await getUserDetails({ userId: userId });
      console.log('🚀 ~ getUser ~ response:', response);
      setUserData(response?.data);
    } catch (err) {
      setUserError(err.message);
    } finally {
      setUserLoading(false);
    }
  };
  useEffect(() => {
    getUser();
  }, []);

  return {
    isOpen,
    handleClose,
    userData,
    userLoading,
    userError,
    handleClick
  };
};

export default useUserInfo;
