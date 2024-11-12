'use client';
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarRail } from '@/components/ui/sidebar';
import { useStateContext } from '@/store';

export default function ChatModule({ props }) {
  const { state } = useStateContext();

  return (
    <Sidebar collapsible="offcanvas" side="right" open={state.rightPanel} {...props}>
      <SidebarHeader>
        chat
        {/* <TeamSwitcher teams={data.teams} /> */}
      </SidebarHeader>
      <SidebarContent>
        <div className="flex-1 overflow-y-auto space-y-2">
          <div className="text-sm">[Lv20] MeganP6333: Congrats</div>
          <div className="text-sm">[Lv22] Brandzicho: gl</div>
          <div className="text-sm">[Lv15] pik1337: nice hit mate</div>
          <div className="text-sm">[Lv19] ziara: good luck</div>
        </div>

      </SidebarContent>
      <SidebarFooter>
        <div className="mt-4">
          <input
            type="text"
            className="w-full p-2 bg-gray-700 rounded-lg text-white placeholder-gray-400"
            placeholder="Type your message..."
          />
        </div>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}