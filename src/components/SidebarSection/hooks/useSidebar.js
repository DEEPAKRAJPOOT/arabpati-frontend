'use client';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

const useSidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeUrl, setActiveUrl] = useState('');
  const [openDropdown, setOpendropdown] = useState(false);
  const { t } = useTranslation();
  const handleClick = (value) => {
    setIsOpen(!isOpen);
    setActiveUrl(value);
  };

  const toggleDropdown = (id) => {
    if (id === openDropdown) {
      setOpendropdown(false);
      return;
    }

    setOpendropdown(id);
  };

  return {
    isOpen,
    handleClick,
    activeUrl,
    openDropdown,
    setOpendropdown,
    toggleDropdown,
    t,
  };
};
export default useSidebar;
