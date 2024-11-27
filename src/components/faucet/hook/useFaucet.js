'use client';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

const useFaucet = () => {
    const [isOpen, setIsOpen] = useState(true);
    const {t} =useTranslation();

    const handleClose = () => {
        setIsOpen((prev) => !prev);
    };
    return {
        isOpen,
        handleClose,
        t
    };
};

export default useFaucet;