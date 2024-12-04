import { updateSelfExclusion } from '@/services/putReguest';

const { useState } = require('react');

const useResponsibleGambling = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [checkedValue, setCheckedValue] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const handleDate = (value) => {
    setSelectedDate(value);
  };
  const handleClick = () => {
    setIsOpen(!isOpen);
  };

  const handleRadio = (value) => {
    setCheckedValue(value);
    if (value !== 'date') {
      setSelectedDate(null);
    }
  };

  const handleRequestSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      selfExclusion: selectedDate ? selectedDate : null,
      isSelfExclusionPermanent: checkedValue === 'permanent' ? true : false,
    };
    try {
      await updateSelfExclusion(payload);
    } catch (error) {
      console.error(error?.error);
    }
  };

  return {
    isOpen,
    handleClick,
    checkedValue,
    handleRadio,
    handleDate,
    selectedDate,
    handleRequestSubmit,
  };
};
export default useResponsibleGambling;
