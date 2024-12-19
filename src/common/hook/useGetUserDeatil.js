'use client';
import { getUserDetails } from '@/services/getRequests';
import { getAccessToken } from '@/services/storageUtils';
import { useStateContext } from '@/store';
import { useEffect, useState } from 'react';

const useGetUserDeatil = () => {
  const [userData, setUserData] = useState([]);
  const [userLoading, setUserLoading] = useState(false);
  const [userError, setUserError] = useState(null);
  const { dispatch } = useStateContext();

  const getUser = async () => {
    setUserLoading(true);
    setUserError(null);
    try {
      const response = await getUserDetails();
      setUserData(response?.data);
    } catch (err) {
      setUserError(err.message);
    } finally {
      setUserLoading(false);
    }
  };
  useEffect(() => {
    if (getAccessToken())
      getUser();
  }, []);

  useEffect(() => {
    if (userData && !userLoading && !userError) {
      dispatch({ type: 'SET_USER', payload: userData });
      dispatch({ type: 'SET_USER_LOADING', payload: userLoading });
      dispatch({ type: 'SET_USER_ERROR', payload: userError });
    }
  }, [userData, userLoading, userError, dispatch]);

  return {
    userData,
    userLoading,
    userError,
    getUser
  };
};

export default useGetUserDeatil;
