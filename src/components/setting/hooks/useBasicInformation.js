import { useForm } from 'react-hook-form';
import { BASIC_INFO_FORM_CONTROLS } from '../constant';
import { updateUser } from '@/services/putReguest';
import { useStateContext } from '@/store';
import { useState } from 'react';
const BasicInformation = () => {
  const { control, handleSubmit } = useForm({
    mode: 'onBlur',
    defaultValues: {
      firstName: '',
      lastName: '',
      dateOfBirth: '',
      stateProvince: '',
    },
  });
  const {
    state: { user },
  } = useStateContext();
  const [showToast, setShowToast] = useState(false);
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('success');
  const [loading, setLoading] = useState(false);
  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await updateUser(data);
      setMessage('Profile Update Sucessfully');
      setShowToast(true);
      setStatus('success');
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
