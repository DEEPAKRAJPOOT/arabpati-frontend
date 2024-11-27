'use client';
import { useForm } from 'react-hook-form';
import { userSignUp, userLogin } from '@/services/postRequest';
import { addLoginToken } from '@/services/storageUtils';
import { useState } from 'react';

const useUserAuth = ({ setOpen = () => { }, isSignUp = false }) => {
    const [loading, setLoading] = useState(false);
    const { control, handleSubmit, setError } = useForm({
        mode: 'onBlur',
        defaultValues: {
            username: '',
            password: ''
        }
    });

    const onSubmit = async (value) => {
        const apiCall = isSignUp ? userSignUp : userLogin;
        setLoading(true);
        try {
            const response = await apiCall(value);
            const { data = {} } = response || {};
            console.log('data: ', data);
            const { data: userData = {} } = data || {};
            const {
                accessToken,
                user = {}
            } = userData || {};
            const token = accessToken || user?.token;
            addLoginToken(token);
            setOpen(false);
            setLoading(false);
        } catch (error) {
            setLoading(false);
            const { message = '', error: errorType = '' } = error || {};
            if (['UserAlreadyExists', 'UserNotExists'].includes(errorType)) {
                setError('username', {
                    type: 'manual',
                    message: message || 'An unknown error occurred',
                });
            } else if (['WrongPasswordError'].includes(errorType)) {
                setError('password', {
                    type: 'manual',
                    message: message || 'An unknown error occurred',
                });
            }


        }
    };
    return { control, handleSubmit, onSubmit, loading };
};
export default useUserAuth;