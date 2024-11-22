import { getProviderList } from '@/services/getRequests';
import { useEffect, useState } from 'react';

const useProvider = () => {
    const [providerData, setProviderData] = useState([]);
    const [providerLoading, setProviderLoading] = useState(false);
    const [providerError, setProviderError] = useState(null);

    const getProviderGames = async () => {
        setProviderLoading(true);
        setProviderError(null);
        try {
            const response = await getProviderList();
            console.log('response',response?.data.data.rows);

            setProviderData(response?.data?.data?.casinoGames.count);
        } catch (err) {
            setProviderError(err.message);
        } finally {
            setProviderLoading(false);
        }
    };


    useEffect(() => {
        getProviderGames();
    }, []);

    return {
        providerLoading,
        providerError,
        providerData
    };
};

export default useProvider;