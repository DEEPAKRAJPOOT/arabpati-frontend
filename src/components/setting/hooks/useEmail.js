'use client';

import { useForm } from 'react-hook-form';
const useEmail = () => {
    const { control, handleSubmit } = useForm({
        mode: 'onBlur',
    });
    const onSubmit = async (data) => {
        console.log(data);
    };
    return { control, handleSubmit, onSubmit };
};
export default useEmail;