import { cross } from '@/assets/svg';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import Image from 'next/image';
import React from 'react';

const Notice = ({ isOpen, handleClick }) => {
    return (
        <Dialog open={isOpen} onOpenChange={handleClick} >
            <DialogContent className="max-w-lg  mx-auto mb-6 rounded-lg shadow-lg border-none">
                <DialogHeader className="flex flex-row justify-between">
                    <div className="flex justify-center items-center space-x-2">
                        <DialogTitle className="text-white text-[18px]">
                            Happy Halloween!
                        </DialogTitle>
                    </div>

                    <Image
                        src={cross}
                        alt="close icon"
                        onClick={handleClick}
                        className="invert hover:bg-gray-500 rounded-xl "
                    />
                </DialogHeader>
                <div
                    style={{
                        maxHeight: '24rem',
                        overflowY: 'auto',
                        scrollbarWidth: 'none',
                        msOverflowStyle: 'none',
                    }}
                >
                    {/* <Tab /> */}
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default Notice;
