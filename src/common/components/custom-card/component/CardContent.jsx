import Image from 'next/image';
import './CustomCardStyle.scss';
import { defaultGameImage } from '@/assets/png';
import { heart, heartLike, play } from '@/assets/svg';

export default function CardContent({
  iconUrl,
  onGameClick,
  handleFavoriteGame,
  casinoGameId,
  id,
  isFavorite,
  hideFavorite,
}) {
  return (
    <div className="game-card">

      <div className="game-card-body">
        <div className="game-img-wrap">
          <Image
            width={10000}
            height={10000}
            src={iconUrl ? iconUrl : defaultGameImage}
            alt="Game Img"
            key={id}
            className="blured-bg-img"
          />
          <div className="game-img-box">
            <Image
              width={10000}
              height={10000}
              src={iconUrl ? iconUrl : defaultGameImage}
              alt="Game Img"
              key={id}
            />
          </div>
        </div>
      </div>

      <div className="game-card-overlay">
        {!hideFavorite && (
          <button
            className="favorite-btn"
            onClick={() => handleFavoriteGame(casinoGameId || id)}
          >
            {isFavorite ? <Image src={heartLike} alt="Game Img" /> : <Image src={heart} alt="Game Img"
            />}
          </button>
        )}
        <button type="button" className="play-btn" onClick={onGameClick}>
          <Image src={play} width={30} alt="Game Img" />
        </button>
      </div>
    </div>
  );
}
