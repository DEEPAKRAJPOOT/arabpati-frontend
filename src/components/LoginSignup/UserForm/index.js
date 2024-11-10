'use client';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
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

const formSchema = z.object({
    username: z.string().min(2, {
        message: 'Username must be at least 2 characters.',
    }),
});
const UserForm = ({ controls }) => {
    const form = useForm({
        resolver: zodResolver(formSchema),
        mode: 'onBlur'
    });
    const onSubmit = () => {

    };
    return <div className={style.container}>
        <div>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    {controls.map((item) => {
                        const COMPONENT = ELEMENT[item.type];
                        return <FormField
                            key={item.name}
                            control={form.control}
                            name={item.name}
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>{item.label}</FormLabel>
                                    <FormControl>
                                        <COMPONENT placeholder={item.placeholder} {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />;
                    })}
                    <Button type="submit">Submit</Button>
                </form>
            </Form>
        </div>
    </div>;
};
export default UserForm;