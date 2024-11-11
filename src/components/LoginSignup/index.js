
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
                        <Tabs defaultValue="account" className="w-[400px]">
                            <TabsList>
                                <TabsTrigger value="siguUp">Sign Up</TabsTrigger>
                                <TabsTrigger value="signIn">Sign In</TabsTrigger>
                            </TabsList>
                            <TabsContent value="siguUp" className="h-full"> <UserForm controls={SIGNIN} /></TabsContent>
                            <TabsContent value="signIn"> <UserForm controls={SIGNUP} /></TabsContent>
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