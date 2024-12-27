import { useForm } from 'react-hook-form';
import { BASIC_INFO_FORM_CONTROLS } from '../constant';
import { updateUser } from '@/services/putReguest';
import { useStateContext } from '@/store';
import { useState } from 'react';
import useGetUserDeatil from '@/common/hook/useGetUserDeatil';
const BasicInformation = () => {
  const {
    state: { user },
  } = useStateContext();
  const { control, handleSubmit,reset } = useForm({
    mode: 'onBlur',
    defaultValues: {
      firstName: user?.firstName || '',
      lastName: user?.lastName || '',
      dateOfBirth: user?.dateOfBirth || '',
      stateProvince: user?.stateProvince || '',
    },
  });
  const [showToast, setShowToast] = useState(false);
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('success');
  const [loading, setLoading] = useState(false);
  const { getUser } = useGetUserDeatil();
  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await updateUser(data);
      setMessage('Profile Update Sucessfully');
      setShowToast(true);
      setStatus('success');
      reset();
      getUser();
    } catch (error) {
      setMessage(error?.message || 'Somthing went wrong');
      setShowToast(true);
      setStatus('error');
    } finally {
      setLoading(false);
    }
  };
  return {
    control,
    handleSubmit,
    onSubmit,
    controls: BASIC_INFO_FORM_CONTROLS,
    userName: user?.username || '',
    showToast,
    setShowToast,
    message,
    status,
    loading,
  };
};
export default BasicInformation;
