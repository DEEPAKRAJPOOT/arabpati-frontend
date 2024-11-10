
export default function ChatModule() {
  return (
    <div className="w-full md:w-80 h-full bg-sidebarBlue p-4 flex flex-col rounded-lg shadow-lg">
    <div className="flex-1 overflow-y-auto space-y-2">
      <div className="text-sm">[Lv20] MeganP6333: Congrats</div>
      <div className="text-sm">[Lv22] Brandzicho: gl</div>
      <div className="text-sm">[Lv15] pik1337: nice hit mate</div>
      <div className="text-sm">[Lv19] ziara: good luck</div>
    </div>
    <div className="mt-4">
      <input
        type="text"
        className="w-full p-2 bg-gray-700 rounded-lg text-white placeholder-gray-400"
        placeholder="Type your message..."
      />
    </div>
  </div>
    
  );
}