'use client';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from '@/components/ui/sidebar';
import { useStateContext } from '@/store';
import ChatNav from './chat-nav';
import ChatConversation from './chat-conversation';
import { ScrollArea } from '@/components/ui/scroll-area';
import ChatFooter from './chat-footer';

export default function ChatModule({ props }) {
  const { state } = useStateContext();

  return (
    <Sidebar
      collapsible="offcanvas"
      side="right"
      open={state.rightPanel}
      width="22rem"
      className="bg-[hsl(var(--background))]"
      {...props}
    >
      <SidebarHeader className="shadow-xl p-3">
        <ChatNav />
      </SidebarHeader>
      <SidebarContent>
        <ScrollArea>
          <ChatConversation />
        </ScrollArea>
      </SidebarContent>
      <SidebarFooter className="bg-[hsl(var(--header))]">
        <ChatFooter />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
