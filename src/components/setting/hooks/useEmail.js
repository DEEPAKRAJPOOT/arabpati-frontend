'use client';

import { getOtp } from '@/services/getRequests';
import { verifyOtp } from '@/services/putReguest';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
const useEmail = () => {
    const { control, handleSubmit } = useForm({
        mode: 'onBlur',
    });
    const [emailSubmitted, setEmailSubmitted] = useState(false);
    const handleEmailSubmit = (data) => {
        onEmailSubmit(data);
        setEmailSubmitted(true);
    };
    const onEmailSubmit = async (data) => {
        try {
            const response = await getOtp(data);
            console.log(response);
        } 
        // catch (apiError) {
        //     setError(apiError.message || 'Something went wrong!');
        // } 
        finally {
            // setLoading(false);
        }
        // console.log(data);
    };
    const onOtpSubmit = async (data) => {

        try {
            const response = await verifyOtp(data);
            console.log(response);
            

        }
        //  catch (apiError) {
        //     // setError(apiError.message || 'Something went wrong!');
        // } 
        finally {
            // setLoading(false);
        }
        // console.log(data);
    };

    return { control, handleSubmit, onEmailSubmit, onOtpSubmit, emailSubmitted, handleEmailSubmit };
};
export default useEmail;