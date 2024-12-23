'use client';
import UserForm from './UserForm';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { useState } from 'react';
import { SIGNIN, SIGNUP } from './constant';
import { getAccessToken } from '@/services/storageUtils';
import { isEmpty } from '@/lib/utils';

const LoginSignup = () => {

    const isToken = getAccessToken();

    const [open, setOpen] = useState(isEmpty(isToken));

    const handleOpenChange = (isOpen) => {
        setOpen(isOpen);
    };

    return (
        <Dialog open={open} onOpenChange={handleOpenChange} modal className="w-full">
            <DialogContent
                onPointerDownOutside={(e) => e.preventDefault()}
                className="p-2 border-radius-0 gap-0 w-full sm:w-[500px] flex border-none display-none"
            >
                <DialogTitle />
                <DialogHeader className="w-full">
                    <div className="flex w-full">
                        <Tabs defaultValue="siguUp" className="w-full  p-2">
                            <TabsList className="bg-dark-blue w-full text-gray-400">
                                <TabsTrigger
                                    className="w-1/2 py-2 text-center font-semibold focus:outline-none aria-selected:text-white aria-selected:text-[22px] aria-selected:border-b-2 aria-selected:border-green-500"
                                    value="siguUp"
                                    style={{ color: '#fff' }}
                                >
                                    Sign Up
                                </TabsTrigger>
                                <TabsTrigger
                                    className="w-1/2 py-2 text-center font-semibold focus:outline-none aria-selected:text-white aria-selected:text-[22px] aria-selected:border-b-2 aria-selected:border-green-500"
                                    value="signIn"
                                    style={{ color: '#fff' }}
                                >
                                    Sign In
                                </TabsTrigger>
                            </TabsList>
                            <TabsContent value="siguUp" className="h-full mt-6 pl-4 pr-3">
                                <UserForm controls={SIGNIN} isSignUp={true} setOpen={setOpen} />
                            </TabsContent>
                            <TabsContent value="signIn" className="h-full mt-6 pl-4 pr-3">
                                <UserForm controls={SIGNUP} setOpen={setOpen} />
                            </TabsContent>
                        </Tabs>
                        {/* <div className="hidden sm:block relative">
                            <img
                                src="https://luckybird.io/img/back.47e88397.png"
                                alt="img"
                                className="lg:h-[434px] w-[460px] bg-cover bg-bottom"
                            />
                            <img src="https://luckybird.io/img/front.53304d20.png" alt="icon" className="absolute bottom-[-16px] right-[-28px] h-[194px]" />
                        </div> */}
                    </div>
                </DialogHeader>
            </DialogContent>
        </Dialog>
    );
};

export default LoginSignup;
