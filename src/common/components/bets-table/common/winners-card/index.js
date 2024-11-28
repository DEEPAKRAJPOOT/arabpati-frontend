import React from 'react';
import { rank1, rank2, rank3 } from '@/assets/png';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Image from 'next/image';
import { facebook, twitter, usd } from '@/assets/svg';
import styles from './style.module.scss';
import useBetsTable from '../../hooks/useBetsTable';

const WinnersCard = ({ data = {} }) => {
  const { profile, user = 'User', rank, playId, multiplier, result } = data;
  const { t } = useBetsTable();

  const rankImages = {
    1: rank1,
    2: rank2,
    3: rank3,
  };
  const profileBorderStyle = {
    1: 'border-yellow-400',
    2: 'border-sky-400',
    3: 'border-amber-400',
  };
  const renderRankTag = () => rankImages[rank] || rank3;

  return (
    <div className="bg-[#102f5c60]  w-[32%]  rounded">
      <div className={`px-4 py-2 md:flex gap-2 ${styles.bgWinnerCard}`}>
        <div className="flex flex-col items-start p-1">
          <div
            className={`rounded-full border-[3px] ${profileBorderStyle[rank] || 'border-amber-400'} relative m-auto`}
          >
            <Avatar>
              <AvatarImage
                src={profile?.src}
                width={12}
                height={12}
                alt={user}
              />
              <AvatarFallback>{user}</AvatarFallback>
            </Avatar>
            <Image
              className="absolute bottom-[-18px] left-[-20px] max-w-[80px]"
              src={renderRankTag(rank)}
              alt={`rank-${rank}`}
            />
          </div>
          <div className="w-full">
            <div className="text-white text-xs mt-4 text-center">{user}</div>
          </div>
        </div>
        <div className="w-full">
          <div className="flex justify-between items-center w-full">
            <div>
              <p className="text-xs text-[rgb(var(--lb-blue-250))] font-medium">
                {t('Play ID:')}
              </p>
              <p className="text-[13px] underline text-white ">{playId}</p>
            </div>
            <div className="flex gap-2">
              <button className="bg-[rgb(var(--lb-blue-900))] hover:bg-[rgb(var(--lb-blue-900))] p-[1px]">
                <Image
                  src={facebook}
                  alt="fb-icon"
                  width={18}
                  height={18}
                  className="opacity-70"
                />
              </button>
              <button className="bg-[rgb(var(--lb-blue-900))] hover:bg-[rgb(var(--lb-blue-900))] p-[1px]">
                <Image
                  src={twitter}
                  alt="twitter-icon"
                  width={18}
                  height={18}
                  className="opacity-70"
                />
              </button>
            </div>
          </div>
          <div className="md:flex justify-evenly gap-1 mt-2 bg-[rgb(var(--lb-blue-900))] p-2 rounded">
            <div className="flex flex-col items-center">
              <p className="text-[14px] text-[rgb(var(--lb-blue-250))] font-medium">
                {t('Multiplier')}
              </p>
              <p className="text-[12px] text-center text-white ">
                {multiplier}
              </p>
            </div>
            <div className="flex flex-col items-center">
              <p className="text-[14px] text-[rgb(var(--lb-blue-250))] font-medium">
                {t('Result')}
              </p>
              <div className="text-[12px] text-center text-white flex ">
                <Image src={usd} width={13} height={13} alt="gc-icon" />
                {result}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WinnersCard;
