import { Button } from '../ui/button';
import CoinToggler from './CoinToggler';
import Logo from './Logo';
import ProfileSection from './ProfileSection';

export default function Header({ t }) {
  return (
    <header className="flex items-center justify-between bg-[hsl(var(--header))] p-3 shadow-md sticky top-0">
      <Logo />
      <CoinToggler />
      <div className="flex space-x-4">
        <Button className="bg-green-400 w-[67px] h-[42px] leading-[42px] cursor-pointer text-center  text-black rounded-[30px]">Buy</Button>
        <Button className="bg-[#24386d] w-[67px] h-[42px] leading-[42px] cursor-pointer text-center rounded-[30px]" >Redeem</Button>
      </div>
      <div>
        <ProfileSection t={t} />
      </div>
    </header>
  );
}
