'use client';
import { useForm } from 'react-hook-form';
import { userSignUp, userLogin } from '@/services/postRequest';
const useUserAuth = ({ setOpen = () => { }, isSignUp = false }) => {
    const { control, handleSubmit } = useForm({
        mode: 'onBlur',
    });
    const onSubmit = async (data) => {
        setOpen(false);
        const apiCall = isSignUp ? userSignUp : userLogin;
        try {
            await apiCall(data);
        } catch (error) {
            console.error(error);
        }
    };
    return { control, handleSubmit, onSubmit };
};
export default useUserAuth;