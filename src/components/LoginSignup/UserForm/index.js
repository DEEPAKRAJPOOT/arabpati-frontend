'use client';

import { ELEMENT } from '@/common/form-control';
import { Button } from '@/components/ui/button';
import { Controller } from 'react-hook-form';
import useUserAuth from '../hooks/useUserAuth';
const UserForm = ({ controls, isSignUp = false, setOpen }) => {

    const { control, handleSubmit, onSubmit, loading = false } = useUserAuth({ setOpen, isSignUp });

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-5 h-full flex flex-col pr-4"
        >
            {controls?.map((item) => {
                const Component = ELEMENT[item.type];
                const isCheckbox = item.type === 'checkbox';

                const { pattern, required } = item || {};

                return (
                    <Controller
                        key={item.name}
                        control={control}
                        name={item.name}
                        rules={{ pattern, required }}
                        render={({ field, fieldState }) => {
                            const error = fieldState?.error;
                            return (
                                <div>
                                    {!isCheckbox && (
                                        <label className="text-blue-100 tw-font-bold">{item.label}</label>
                                    )}
                                    <div className="flex items-center space-x-2 mt-2">
                                        <div
                                            className={`${error ? 'border-red-500' : 'border-gray-300'} transition-colors duration-200 ${!isCheckbox ? 'w-full' : 'w-8 h-8'}`}
                                        >
                                            {isCheckbox ? (
                                                <Component placeholder={item.placeholder} checked={field.value} onCheckedChange={field.onChange} {...field} className={`${error && 'border-red-500'}`} />
                                            ) : (
                                                <Component placeholder={item.placeholder} {...field} className={`${error && 'border-red-500'}`} />
                                            )}
                                        </div>
                                        {isCheckbox && (
                                            <label className="font-size-10 text-sm text-blue-300">{item.label}</label>
                                        )}
                                    </div>
                                    {error && <div className={`text-red-500 text-sm absolute transition-opacity duration-300 ease-in-out ${error ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
                                        }`}>{error?.message}</div>}
                                </div>
                            );
                        }}
                    />
                );

            })}

            <Button
                type="submit"
                className="w-full bg-green-500 py-2 mt-4 text-white rounded hover:bg-green-600"
                loading={loading}
                disabled={loading}
            >
                {isSignUp ? 'Sign Up' : 'Sign In'}
            </Button>

        </form>
    );
};

export default UserForm;
