import GamePlay from '@/components/game-play/components';
import React from 'react';

// const gameDetails = async ({ gameId }) => {
//   try {
//     const data = await getGamedetails({
//       gameId,
//       coinType: 'GC',
//       // isDemo:false
//     });
//     console.log(data, 'data-----------');
//     return data;
//   } catch (error) {
//     console.log('gameDetails -> error', error);
//     return error?.error || error;
//   }
// };

// async function page({ params }) {
//   const { gameId } = params; // Extract the gameId from params
//   const res = await gameDetails({ gameId });
//   if (res === 'GameNotFound') {
//     return <GameNotFound />;
//   }

//   return (
//     <GamePlay gameUrl={res?.data} />
//   );
// }
const Page = () => {
  return <GamePlay />;
};

export default Page;