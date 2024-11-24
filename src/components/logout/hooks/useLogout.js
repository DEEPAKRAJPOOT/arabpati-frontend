'use client';
import { removeLoginToken } from '@/services/storageUtils';

const useLogout = ({ handleClick }) => {
    const onClickLogout = () => {
        removeLoginToken();
        handleClick();
    };

    return { onClickLogout };
};
export default useLogout;