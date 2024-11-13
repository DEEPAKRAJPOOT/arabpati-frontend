'use client';
// import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
// import { z } from 'zod';

import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import style from './style.module.scss';
import { ELEMENT } from '@/common/form-control';


const UserForm = ({ controls, isSignUp = false }) => {
    const form = useForm({
        mode: 'onBlur',
    });

    const onSubmit = (data) => {
        console.log(data);
    };

    return (
        <div className={style.container}>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 h-full flex flex-col">
                    {controls.map((item) => {
                        const COMPONENT = ELEMENT[item.type];
                        const isCheckbox = item.type === 'checkbox';
                        const error = form.formState.errors[item.name];

                        return (
                            <FormField
                                key={item.name}
                                control={form.control}
                                name={item.name}
                                render={({ field }) => (
                                    <FormItem>
                                        {!isCheckbox && <FormLabel>{item.label}</FormLabel>}
                                        <FormControl
                                            className={`${error ? 'border-red-500' : 'border-gray-300'
                                                } transition-colors duration-200`}
                                        >
                                            <COMPONENT placeholder={item.placeholder} {...field} />
                                        </FormControl>
                                        {isCheckbox && (
                                            <FormLabel className="font-size-10">{item.label}</FormLabel>
                                        )}
                                        {error && <FormMessage>{error.message}</FormMessage>}
                                    </FormItem>
                                )}
                            />
                        );
                    })}

                    {/* Submit Button */}
                    {/* <Button
                        size="lg"
                        className={`w-full mt-auto ${style.fullButton}`}
                        type="submit"
                    >
                        Submit
                    </Button> */}

                    <button type="submit" className="w-full bg-green-500 py-2 mt-4 text-white rounded">
                        {isSignUp ? 'Sign Up' : 'Sign In'}
                    </button>
                </form>
            </Form>
        </div>
    );
};

export default UserForm;
