'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

const useSidebar = () => {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [activeUrl, setActiveUrl] = useState('');
  const [openDropdown, setOpendropdown] = useState(false);
  const { t } = useTranslation();

  const handleClick = (value) => {
    setIsOpen(!isOpen);
    setActiveUrl(value);
    setOpendropdown(false);
  };

  const toggleDropdown = (id) => {
    if (id === openDropdown) {
      setOpendropdown(false);
      return;
    }
    setOpendropdown(id);
  };

  const handleRedirect = (url) => {
    router.push(url);
    setOpendropdown(false);
  };

  return {
    isOpen,
    handleClick,
    activeUrl,
    openDropdown,
    setOpendropdown,
    toggleDropdown,
    handleRedirect,
    t,
  };
};
export default useSidebar;
