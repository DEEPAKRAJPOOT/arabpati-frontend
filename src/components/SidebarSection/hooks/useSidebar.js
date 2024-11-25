'use client';
import { useState } from 'react';

const useSidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeUrl, setActiveUrl] = useState('');
  const [openDropdown, setOpendropdown] = useState(false);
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
  };
};
export default useSidebar;
