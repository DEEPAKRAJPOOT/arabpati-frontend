export default function Sidebar() {
  return (
    <aside className="w-64 bg-sidebarBlue h-screen p-4 hidden md:block">
      <ul className="space-y-6 text-sm">
        <li className="flex items-center space-x-2 hover:text-highlightGreen">
          <span>My Info</span>
        </li>
        <li className="flex items-center space-x-2 hover:text-highlightGreen">
          <span>Settings</span>
        </li>
        <li className="flex items-center space-x-2 hover:text-highlightGreen">
          <span>Notice</span>
        </li>
        <li className="flex items-center space-x-2 hover:text-highlightGreen">
          <span>VIP</span>
        </li>
        <li className="flex items-center space-x-2 hover:text-highlightGreen">
          <span>Share</span>
        </li>
        <li className="flex items-center space-x-2 hover:text-highlightGreen">
          <span>Log Out</span>
        </li>
      </ul>
    </aside>
  );
}
