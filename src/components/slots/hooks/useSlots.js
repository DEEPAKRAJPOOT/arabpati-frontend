
import { gamesByCategory } from '@/services/getRequests';
import { useEffect, useState } from 'react';

const useSlots = () => {
    const [gameData, setGameData] = useState([]);
    const [gameLoading, setGameLoading] = useState(false);
    const [gameError, setGameError] = useState(null);
    const [pageNo, setPageNo] = useState(1);
    const [limit, setLimit] = useState(10);

    const getGames = async () => {
        setGameLoading(true);
        setGameError(null);
        try {
            const response = await gamesByCategory({limit:limit,pageNo:pageNo});
            setGameData(response?.data?.data?.casinoGames?.rows); 
        } catch (err) {
            setGameError(err.message);
        } finally {
            setGameLoading(false); 
        }
    };

    
    useEffect(() => {
        getGames();
    }, [pageNo,limit]);

    
    return {
        gameLoading,
        gameError,
        gameData,
        setPageNo,
        setLimit
    };
};

export default useSlots;
