import { Button } from '../ui/button';
import Logo from './Logo';

export default function Header() {
  return (
    <header className="flex items-center justify-between bg-blue-800 p-4">
      <Logo />
      <div className="flex space-x-4">
        <Button className="bg-green-400 w-[67px] h-[42px] leading-[42px] cursor-pointer text-center  text-black rounded-[30px]">Buy</Button>
        <Button className="bg-blue-950 w-[67px] h-[42px] leading-[42px] cursor-pointer text-center rounded-[30px]" >Redeem</Button>
      </div>
    </header>
  );
}
