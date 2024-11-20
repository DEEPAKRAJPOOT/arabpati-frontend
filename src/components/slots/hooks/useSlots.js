import { gamesByCategory } from '@/services/getRequests';
import { useEffect } from 'react';

const useSlots = () => {
    const handleFavoriteGame = () => {

    };
    const getGames = async () => {
        try {
            const response = gamesByCategory();
            console.log(response, 'response');
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => { getGames(); }, []);

    return { handleFavoriteGame };
};
export default useSlots;