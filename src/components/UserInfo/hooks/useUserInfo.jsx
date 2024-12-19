import { useStateContext } from '@/store';
import { useEffect, useState } from 'react';

const useUserInfo = () => {
  const [isOpen, setIsOpen] = useState(true);
  // const [userData, setUserData] = useState([]);
  const [userLoading, setUserLoading] = useState(false);
  const [userError, setUserError] = useState(null);
  const {state : {user}} =useStateContext();  

  const handleClose = () => {
    setIsOpen((prev) => !prev);
  };
  const handleClick = () => {

  };

  // const getUser = async () => {
  //   setUserLoading(true);
  //   setUserError(null);
  //   try {
  //     const response = await getUserDetails();
  //     // console.log('🚀 ~ getUser ~ response:', response);
  //     setUserData(response?.data);
  //   } catch (err) {
  //     setUserError(err.message);
  //   } finally {
  //     setUserLoading(false);
  //   }
  // };
  useEffect(() => {
    // if(getAccessToken())
    // getUser();
    setUserLoading(false);
    setUserError(null);
  }, []);

  return {
    isOpen,
    handleClose,
    userData: user,
    userLoading,
    userError,
    handleClick
  };
};

export default useUserInfo;
