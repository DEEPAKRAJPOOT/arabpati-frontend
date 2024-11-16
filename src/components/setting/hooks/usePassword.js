'use client';
import { useForm } from 'react-hook-form';
const usePassword = () => {
    const { control, handleSubmit } = useForm({
        mode: 'onBlur',
    });
    const onSubmit = async (data) => {
        console.log(data, 'data');

    };
    return { control, handleSubmit, onSubmit };
};
export default usePassword;