'use client';
import style from './style.module.scss';
import { useIsMobile } from '@/hooks/use-mobile';
// import BetsTable from '@/common/components/bets-table/components';

// const data = [
//   {
//     prize: '1,000 SC',
//     Number: 1,
//   },
//   {
//     prize: '1500 SC',
//     Number: 5,
//   },
//   {
//     prize: '100 SC',
//     Number: 20,
//   },
//   {
//     prize: '50 SC',
//     Number: 50,
//   },
// ];
const Promotions = () => {
  const isMobile = useIsMobile();
  return (
    <div className={`${style.wrapCenter}  bg-[hsl(var(--main-background))]`}>
      <div className={style.bannerBox}>
        {isMobile ? (
          <img
            src="https://luckybird.io/img/new_banner7.0e38a284.png"
            alt="mobile-banner"
          />
        ) : (
          <img
            src="https://luckybird.io/img/promotions_banner7.9bb9c585.png"
            alt="promotion-banner"
          />
        )}
      </div>
      <div className={style.infoCard}>
        <div className="text-blue-250 text-13 font-bold">
          Black Friday Progressive Drops — BGaming
        </div>
        <ul className="text-blue-250 list-decimal pl-4">
          <li>Provider: BGaming</li>
          <li>Duration:1 - 30 November 2024</li>
          <li>Entry Fee:1.09 SC to participate</li>
          <li>Prize Pool: 40,000 SC + 25,000 SC (progressive prize pool)</li>
          <li>
            Minimum Bet Requirement:No minimum bet is required for participation
          </li>
          <li>
            Prizes:Prizes are credited instantly to winners' Arabpatiaccounts
          </li>
        </ul>
      </div>
      {/* <div className="w-full mb-1">
        <p className="text-16 md:text-18 font-bold text-white">
          Prize pool: 20,000 SC
        </p>
        <div className="flex gap-4 mt-4 mb-2">
          <div
            style={{ color: '#738cbc' }}
            className={`font-bold  text-10 md:text-12 text-center w-[50%] flex items-center justify-center ${style.cardTextLabelColor}`}
          >
            Prize
          </div>
          <div
            style={{ color: '#738cbc' }}
            className={`font-bold text-11 md:text-13 text-center w-[50%] flex items-center justify-center ${style.cardTextLabelColor}`}
          >
            Number of Prize
          </div>
        </div>
        {data.map((item) => {
          return (
            <div className="flex gap-4 mb-4" key={item.prize}>
              <div
                className={`h-11 !leading-11 rounded p-7 text-white font-bold text-11 md:text-13 text-center w-[50%] flex items-center justify-center ${style.cardColor}`}
              >
                {item.prize}
              </div>
              <div
                className={`h-11 !leading-11 rounded p-7 text-white font-bold text-11 md:text-13 text-center w-[50%] flex items-center justify-center ${style.cardColor}`}
              >
                {item.Number}
              </div>
            </div>
          );
        })}
        <div className="flex gap-4 mb-4">
          <div
            className={`h-11 !leading-11 rounded p-7  font-bold text-11 md:text-13 text-center w-[50%] flex items-center justify-center !text-blue-250 ${style.cardTextLabelColor} ${style.cardColor}`}
          >
            Total: 20,000 SC
          </div>
          <div
            className={`h-11 !leading-11 rounded p-7 font-bold text-11 md:text-13 text-center w-[50%] flex items-center justify-center !text-blue-250 ${style.cardTextLabelColor} ${style.cardColor}`}
          >
            Total: 1,176
          </div>
        </div>
        ;
      </div> */}

      {/* <div className="w-full mb-5">
        <p className="text-14 md:text-18 font-bold text-white">
          Fortune Gravity
        </p>
      </div> */}

      {/* <div className="w-full mb-5">
        <BetsTable />
      </div> */}
    </div>
  );
};
export default Promotions;
