
export default function ChatModule() {
  return (
    <div className={`bg-[#1a1a2e] w-80 p-4 text-white flex flex-col`}>
      <div className="flex-1 overflow-y-auto">
        {/* Chat messages */}
        <div className="message mb-2">User: Hello!</div>
      </div>
      <input
        type="text"
        placeholder="Type your message..."
        className="mt-2 p-2 rounded bg-[#2a2d3e] text-white"
      />
    </div>
  );
}