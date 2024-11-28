import { useState } from 'react';

const useTicket = () => {
    const [createTicket, setCreateTicket] = useState(false);
    
    const handleClick = () => {
        setCreateTicket(prev => (!prev));
    };
    const handleClose = () => {

    };
    return {
        createTicket,
        handleClick,
        handleClose
    };
};

export default useTicket;