import { useState } from 'react';

const useChestAndCard = () => {
    const [isOpen, setIsOpen] = useState(true);
    const [active, setActive] = useState('chest');

    const handleClose = () => {
        setIsOpen((prev) => !prev);
    };
    return {
        isOpen,
        handleClose,
        active,
        setActive
    };
};

export default useChestAndCard;