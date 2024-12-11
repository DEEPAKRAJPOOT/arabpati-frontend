'use client';
import React, { useRef } from 'react';
// import useGamePlay from '../hook/useGamePlay';
import GamePlayBottom from './game-play-bottom';
// import { useParams } from 'next/navigation';

const GamePlay = () => {
  // const { gameId } = useParams();
  const gamePlayRef = useRef(null);
  // const { gamePlayUrl, isLoading, isError } = useGamePlay(gameId);
  return (
    <div className="bg-[hsl(var(--main-background))]" ref={gamePlayRef}>
      <div className="p-1">
        {/* {isLoading ? (
          <div>Loading...</div>
        ) : isError ? (
          <div className="error-msg">Error loading game</div>
        ) : (
          gamePlayUrl && ( */}
            <iframe
              // src={gamePlayUrl}
              title="game-play"
              className="border border-green-400 w-full h-full"
            />
          {/* )
        )} */}
      </div>
      <GamePlayBottom gamePlayRef={gamePlayRef} />
    </div>
  );
};

export default GamePlay;
