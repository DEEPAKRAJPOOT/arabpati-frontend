import { vipChest, vipIcon } from '@/assets/png';
import { coins, usd } from '@/assets/svg';
import Image from 'next/image';
import useProgress from '../../hook/useProgress';

const Progress = () => {
  const { user, data, loading } = useProgress();
  return (
    <div className="text-white p-4 rounded-lg w-full">
      <div className="bg-[rgb(var(--lb-purple-600))] px-3 rounded-lg mb-2">
        <div className="flex justify-between items-center mb-2 ">
          <span className="font-medium">
            Level {user?.userDetails?.VipTier?.level}
          </span>
          <Image src={vipChest} alt="vipchest" width={23} height={25} />
        </div>
        <div className="w-full">
          <div className="h-3  bg-[rgb(var(--lb-blue-200))] rounded-full">
            <div
              className="bg-blue-500 h-3 rounded-full transition-all"
              style={{ width: `${50}%` }}
            ></div>
          </div>
          <div className="text-sm text-right mb-4">50.00%</div>
        </div>
      </div>

      <h6 className="font-semibold mb-2">VIP Rewards</h6>
      {loading ? (
        <div class="flex items-center justify-center h-[15rem]">
          <div class="relative w-10 h-10">
            <div class="absolute inset-0 rounded-full border-2 border-gray-400 border-t-transparent animate-spin"></div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-2 text-center sm:grid-cols-2 w-[90%] mx-auto sm:w-full">
          {data.map((reward) => (
            <div
              key={reward?.id}
              className="p-3 rounded-lg gap-1 text-sm bg-gradient-to-r from-purple-800 via-purple-700 to-purple-600 shadow-lg font-semibold"
            >
              <div className="flex items-center gap-2">
                <Image
                  src={reward?.icon || vipIcon}
                  alt="vipicon"
                  height={60}
                  width={70}
                />
                <div>
                  <p className="text-xl text-white font-bold">{reward?.name}</p>
                  <div className="flex justify-between gap-3">
                    <p className="flex gap-1">
                      <Image src={coins} alt="gold" height={15} width={15} />
                      {reward?.bonusSc}
                    </p>
                    <p className="flex gap-1">
                      <Image src={usd} alt="usd" height={15} width={15} />
                      {reward?.bonusGc}
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-white text-black text-sm rounded-lg w-[90%] mx-auto">
                <p>{reward?.boost}% Weekly Boost</p>
                <p>{reward?.rakeback}% Rakeback</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Progress;
