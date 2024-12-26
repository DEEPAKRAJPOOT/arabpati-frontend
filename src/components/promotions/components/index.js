'use client';
import { promotions } from '@/assets/svg';
import CustomSelect from '@/common/components/custom-select';
import PanelTabs from '@/common/components/panel-table';
import Image from 'next/image';
import usePromotion from '../hooks/usePromotion';
import style from './style.module.scss';
import { useIsMobile } from '@/hooks/use-mobile';
import { Skeleton } from '@/components/ui/skeleton';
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

  const { TAB_CONTROLS, activeTab, setActiveTab, bonusData, loading } =
    usePromotion();

  const renderLoading = () => {
    return (
      <div className="gap-2 xl:flex ">
        <div className="max-w-[180px] w-full h-[40px] block xl:hidden">
          <Skeleton className="w-full h-full  p-3  bg-[rgb(var(--lb-blue-300))] m-3" />
        </div>
        <div className="max-w-[180px] w-full h-[250px] hidden xl:block ">
          <Skeleton className="w-full h-full  p-3  bg-[rgb(var(--lb-blue-300))] m-3" />
        </div>
        <div className="w-full">
          <Skeleton className="w-full h-[400] p-3  bg-[rgb(var(--lb-blue-300))] m-3" />
          {/* <Skeleton className="w-full h-[200] p-3  bg-[rgb(var(--lb-blue-300))] m-3 " /> */}
        </div>
      </div>
    );
  };
  return (
    <div className={`${style.wrapCenter}  bg-[hsl(var(--main-background))]`}>
      <section>
        <div className="flex justify-between mb-4">
          <div className="text-white box-border font-montserrat text-[20px] font-extrabold flex gap-2">
            <Image src={promotions} alt="faq-icon" width={20} height={20} />{' '}
            <span>Promotion</span>
          </div>
        </div>
        {loading ? (
          renderLoading()
        ) : (
          <>
            <div className="block xl:hidden mb-2">
              <CustomSelect
                options={TAB_CONTROLS}
                selectedValue={activeTab}
                onValueChange={setActiveTab}
              />
            </div>
            <div className="flex gap-5 xl:grid-flow-col items-start ">
              <div className="hidden xl:block sticky top-[5rem]">
                <PanelTabs
                  activeTab={activeTab}
                  setActiveTab={setActiveTab}
                  tabControls={TAB_CONTROLS}
                />
              </div>
              <div className="bg-[rgb(var(--lb-blue-900))] p-6 xl:tw-p-6  rounded overflow-hidden w-full">
                <div className={style.bannerBox}>
                  <img
                    src={
                      bonusData?.imageUrl || isMobile
                        ? 'https://luckybird.io/img/new_banner7.0e38a284.png'
                        : 'https://luckybird.io/img/promotions_banner7.9bb9c585.png'
                    }
                    alt="promotion-banner"
                    className="w-full h-full max-h-[200px] object-fill"
                  />
                </div>
                <div className={style.infoCard}>
                  <div className="text-blue-250 text-lg font-bold">
                    {bonusData?.description}
                  </div>

                  <div
                    dangerouslySetInnerHTML={{
                      __html: bonusData?.termsConditions,
                    }}
                  />
                </div>
              </div>
            </div>
          </>
        )}
      </section>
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
