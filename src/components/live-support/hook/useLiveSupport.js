'use client';

import { useState } from 'react';

const useLiveSupport = () => {
    const [isOpen, setIsOpen] = useState(true);

    const [currentTab, setCurrentTab] = useState('home');

    const handleClose = () => {
        setIsOpen((prev) => !prev);
    };
    const handleClick =(item)=>{
        setCurrentTab(item);
    };
    return {
        isOpen,
        handleClose,
        currentTab,
        handleClick

    };
};

export default useLiveSupport;