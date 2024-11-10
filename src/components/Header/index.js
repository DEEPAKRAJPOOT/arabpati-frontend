
export default function Header() {
  return (
    <header className="flex items-center justify-between bg-blue-800 p-4">
      <div className="text-white font-bold">LuckyBird</div>
      <div className="flex space-x-4">
        <button className="bg-green-500 px-4 py-2 rounded text-white">Buy</button>
        <button className="bg-gray-700 px-4 py-2 rounded text-white">Redeem</button>
      </div>
    </header>
  );
}
