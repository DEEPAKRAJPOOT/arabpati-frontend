'use client';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import React from 'react';
import useFaucet from '../hook/useFaucet';
import {
  cross,
  faucetIcon,
  // refresh
} from '@/assets/svg';
import Image from 'next/image';
import CoinToggler from '@/components/Header/components/CoinToggler';
// import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
// import { Controller } from 'react-hook-form';
import CustomToast from '@/common/components/custom-toaster';
import Timer from './timer';
import ReCAPTCHA from 'react-google-recaptcha';
// import CustomCardSkeleton from '@/common/components/custom-card-skeleton';

const Faucet = ({ isOpen, handleClick }) => {
  const {
    t,
    data,
    loading,
    // control,
    handleSubmit,
    onSubmit,
    message,
    showToast,
    status,
    setShowToast,
    active,
    setActive,
    // isFaucetClaimed,
    setCurrency,
    onChange,
    verified,
    error,
  } = useFaucet({handleClick});

  // if (loading) return <CustomCardSkeleton rows={1} />;
  return (
    <Dialog open={isOpen} onOpenChange={handleClick} className="border-none">
      <DialogContent className="max-w-lg  max-h-[420] mx-auto mb-6 rounded-lg bg-[hsl(var(--main-background))] shadow-lg border-none">
        <DialogHeader className="flex flex-row justify-between">
          <div className="flex justify-center items-center space-x-2">
            <Image src={faucetIcon} alt="sotre image" />
            <DialogTitle className="text-white">{t('faucet')}</DialogTitle>
          </div>
          <div className="flex">
            <Image
              src={cross}
              alt="close icon"
              onClick={handleClick}
              className="invert hover:bg-gray-500 rounded-xl"
            />
          </div>
        </DialogHeader>

        <div className="max-w-[304] mx-auto">
          <CoinToggler setCurrency={setCurrency} isPopupRequired={false} />
        </div>
        <p className=" text-red-500 text-center">{error}</p>

        {active ? (
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col justify-center gap-2"
          >
            <div className="mx-auto flex max-w-[304] gap-1 ">
              {/* <Controller
                control={control}
                name="captcha"
                // rules={{
                //   required: 'Captcha is required',
                // }}
                render={({ field, fieldState }) => (
                  <>
                    <Input
                      {...field}
                      type="text"
                      placeholder="Enter Captcha"
                      className="text-white rounded-md border-[rgb(var(--lb-blue-400))] border-2 bg-[rgb(var(--lb-blue-900))] p-4"
                    />
                    {fieldState.error && (
                      <span className="text-red-500 text-sm">
                        {fieldState.error.message}
                      </span>
                    )}
                  </>
                )}
              /> */}
              {/* <span className="text-white font-semibold bg-gray-800 px-4 py-1 rounded-md">
                AB6BH5
              </span>
              <Image src={refresh} alt="refresh" /> */}
            </div>
            {/* <iframe
              src="https://www.google.com/recaptcha/api2/anchor?ar=1&k=6Ld5mt8gAAAAAGW1HrA1JkE4vrsr7yT1yqAXJCmw&co=aHR0cHM6Ly9sdWNreWJpcmQuaW86NDQz&hl=en&v=pPK749sccDmVW_9DSeTMVvh2&theme=dark&size=normal&cb=llhhap9rx197"
              width="304"
              height="78"
              scrolling="no"
              className="mx-auto"
            ></iframe> */}
            <div className="flex justify-center items-center w-full max-w-[200px] sm:max-w-md mx-auto">
              <ReCAPTCHA
                sitekey="6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI"
                onChange={onChange}
              />
            </div>

            <Button
              loading={loading}
              disabled={loading || !verified}
              type="submit"
              className="w-full max-w-[250] sm:max-w-[304] bg-green-400 mx-auto hover:bg-green-300 cursor-pointer text-black"
            >
              Claim
            </Button>
          </form>
        ) : (
          <Timer
            initialTime={data?.timeRemainingForNextFaucet}
            setActive={setActive}
          />
        )}

        <p className="text-[rgb(var(--lb-blue-200))] text-center">
          Multi-accounts using the faucet will be frozen
        </p>
        <CustomToast
          message={message}
          showToast={showToast}
          status={status}
          setShowToast={setShowToast}
        />
      </DialogContent>
    </Dialog>
  );
};

export default Faucet;
