'use client';
import Tabs from '@/common/components/custom-tab';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import React from 'react';
import { options } from '../constants';
import useVip from '@/components/vip/hook/useVip';
import { cross, vip } from '@/assets/svg';
import Image from 'next/image';
import Progress from './progress';
import Rakeback from './rakeback';
import Bonus from './bonus';
const COMPONENT_MAPPING = {
    'progress': Progress,
    'bonus': Bonus,
    'rakeback': Rakeback,

};
const Vip = () => {
    const { active, handleClose = () => { }, isOpen, setActive, t } = useVip();
    const Components = COMPONENT_MAPPING?.[active];
    return (
        <Dialog open={isOpen} onOpenChange={handleClose} className="border-none">
            <DialogContent className="max-w-lg  mx-auto mb-6 rounded-lg bg-[hsl(var(--main-background))] shadow-lg border-none">
                <DialogHeader className="flex flex-row justify-between">
                    <div className="flex justify-center items-center space-x-2">
                        <Image src={vip} alt="sotre image" />
                        <DialogTitle className="text-white">{t('vip')}</DialogTitle>
                    </div>
                    <div className="flex">

                        <Image
                            src={cross}
                            alt="close icon"
                            onClick={handleClose}
                            className="invert hover:bg-gray-500 rounded-xl"
                        />
                    </div>
                </DialogHeader>
                <div style={{
                    maxHeight: '24rem',
                    overflowY: 'auto',
                    scrollbarWidth: 'none',
                    msOverflowStyle: 'none',
                }}>
                    <div className="flex justify-center items-center flex-col w-full">
                        <Tabs options={options} setActive={setActive} active={active} />
                    </div>
                    <Components/>
                </div>

            </DialogContent>
        </Dialog>
    );
};

export default Vip;