'use client';
const { useState } = require('react');

const useSidebar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleClick = () => {
    setIsOpen(!isOpen);
  };

  return { isOpen, handleClick };
};
export default useSidebar;
