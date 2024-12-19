'use client';

import { getOtp } from '@/services/getRequests';
import { verifyOtp } from '@/services/putReguest';
import { useStateContext } from '@/store';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
const useEmail = () => {
  const { control, handleSubmit } = useForm({
    mode: 'onBlur',
    defaultValues: {
      userEmail: '',
      otp: '',
    },
  });
  const [emailSubmitted, setEmailSubmitted] = useState(false);
  const [emailVerified, setEmailVerified] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('success');
  const [isEmailLoading, setIsEmailLoading] = useState(false);
  const [isOtpLoading, setIsOtpLoading] = useState(false);
  const [email, setEmail] = useState('');
  const {
    state: { user },
  } = useStateContext();

  const handleSetEmail = () => {
    const mail = user?.email;
    if (mail) {
      setEmail(mail);
      setEmailVerified(true);
    }
  };
  useEffect(() => {
    handleSetEmail();
  }, [user]);

  const handleEmailSubmit = (data) => {
    onEmailSubmit(data);
  };
  const onEmailSubmit = async (data) => {
    setIsEmailLoading(true);
    try {
      const response = await getOtp(data);
      setEmailSubmitted(true);
      setShowToast(true);
      setMessage(response?.message || 'Otp send to your email');
      setStatus('success');
    } catch (error) {
      setShowToast(true);
      setMessage(error?.message);
      setStatus('error');
    } finally {
      setIsEmailLoading(false);
    }
  };
  const onOtpSubmit = async (data) => {
    setIsOtpLoading(true);
    try {
      const response = await verifyOtp(data);
      setEmailVerified(true);
      setShowToast(true);
      setMessage(response?.message || 'Email verified sucessfully');
      setStatus('success');
    } catch (error) {
      setShowToast(true);
      setMessage(error?.message);
      setStatus('error');
    } finally {
      setIsOtpLoading(false);
    }
  };

  return {
    control,
    handleSubmit,
    onEmailSubmit,
    onOtpSubmit,
    emailSubmitted,
    handleEmailSubmit,
    emailVerified,
    showToast,
    message,
    status,
    setShowToast,
    isOtpLoading,
    isEmailLoading,
    email,
  };
};
export default useEmail;
