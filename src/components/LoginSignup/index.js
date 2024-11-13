
'use client';
import style from './style.module.scss';
import UserForm from './UserForm';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { useState } from 'react';
import { SIGNIN, SIGNUP } from './constant';
const LoginSignup = () => {
    const [open, setOpen] = useState(false);
    const handleOpenChange = (isOpen) => {
        setOpen(isOpen);
    };

    return <Dialog open={!open} onOpenChange={handleOpenChange} modal>
        <DialogContent onPointerDownOutside={(e) => e.preventDefault()} className="p-2 border-radius-0 gap-0 w-[680px] h-[450px]">
            <DialogTitle />
            <DialogHeader>
                <DialogDescription>
                    <div className={style.container}>
                        <Tabs defaultValue="account" className="w-[400px] ">
                            <TabsList className="bg-dark-blue w-full text-gray-400">
                                <TabsTrigger
                                    className="w-1/2 py-2 text-center font-semibold focus:outline-none aria-selected:text-white aria-selected:text-[22px] aria-selected:border-b-2 aria-selected:border-green-500"
                                    value="siguUp"
                                    style={{ color: '#fff' }}
                                >Sign Up</TabsTrigger>
                                <TabsTrigger
                                    className="w-1/2 py-2 text-center font-semibold focus:outline-none aria-selected:text-white aria-selected:text-[22px] aria-selected:border-b-2 aria-selected:border-green-500"
                                    value="signIn"
                                    style={{ color: '#fff' }}
                                >Sign In</TabsTrigger>
                            </TabsList>
                            <TabsContent value="siguUp" className="h-full mt-6"> <UserForm controls={SIGNIN} /></TabsContent>
                            <TabsContent value="signIn" className="h-full mt-6"> <UserForm controls={SIGNUP} isSignUp /></TabsContent>
                        </Tabs>
                        <div>
                            <img
                                src="https://luckybird.io/img/back.47e88397.png"
                                alt="img"
                                className="lg:h-[434] w-[460]"
                            />
                        </div>
                    </div>
                </DialogDescription>
            </DialogHeader>
        </DialogContent>
    </Dialog>;
};
export default LoginSignup;