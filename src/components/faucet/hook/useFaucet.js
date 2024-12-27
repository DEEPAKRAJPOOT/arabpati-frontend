'use client';
import useGetUserDeatil from '@/common/hook/useGetUserDeatil';
import { getFaucetService } from '../../../services/getRequests';
import { awailFaucet } from '@/services/postRequest';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

const useFaucet = ({ handleClick }) => {
  const { t } = useTranslation();
  const { control, handleSubmit } = useForm({
    mode: 'onBlur',
  });
  const [data, setData] = useState();
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [currency, setCurrency] = useState('GC');
  const [showToast, setShowToast] = useState(false);
  const [message, setMessage] = useState('GC');
  const [status, setStatus] = useState('success');
  const [active, setActive] = useState(false);
  const [isFaucetClaimed, setIsFaucetClaimed] = useState(false);
  const [verified, setVerified] = useState(false);
  const {getUser}= useGetUserDeatil();

  const getFaucet = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await getFaucetService({ currencyCode: currency });
      setData(response?.data);
      setActive(response?.data?.isAvailable);
    } catch (err) {
      // setMessage(err.message || 'Something went wrong!');
      // setStatus('error');
      // setShowToast(true);
      setActive(true);
      setError(err.message || 'Something went wrong!');
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    getFaucet();
  }, [currency]);

  const onSubmit = async () => {
    setLoading(true);
    setError(null);
    const data = {
      currencyCode: currency,
    };

    try {
      const response = await awailFaucet(data);
      setMessage(response?.data?.message || 'Claimed Successfully');
      setStatus('success');
      setShowToast(true);
      setIsFaucetClaimed(true);
      setTimeout(() => {
        handleClick();
      }, 3000);
      getUser();
    } catch (apiError) {
      setMessage(apiError.message || 'Something went wrong!');
      setStatus('error');
      setShowToast(true);
    } finally {
      setLoading(false);
    }
  };
  function onChange() {
    setVerified(!verified);
  }

  return {
    t,
    setCurrency,
    data,
    loading,
    error,
    control,
    handleSubmit,
    showToast,
    message,
    status,
    onSubmit,
    setShowToast,
    active,
    setActive,
    isFaucetClaimed,
    onChange,
    verified,
  };
};

export default useFaucet;
