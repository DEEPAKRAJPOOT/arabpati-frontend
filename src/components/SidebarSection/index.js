'use client';
import { toggleLogo } from '@/assets/svg';
import Image from 'next/image';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarTrigger,
} from '../ui/sidebar';
import NavContent from './components/nev-contwent';
import { ScrollArea } from '../ui/scroll-area';
import { useStateContext } from '@/store';
import { useState } from 'react';

export default function SidebarSection({ props }) {
  const { state } = useStateContext();
  const [isOpen, setIsOpen] = useState(false);
  const toggleSidebar = () => {
    setIsOpen((prev) => !prev);
  };
  return (
    <Sidebar
      collapsible="icon"
      {...props}
      className="bg-[hsl(var(--background))]"
      open={state.leftPanel}
    >
      <SidebarHeader className="shadow-xl hidden sm:block bg-[hsl(var(--header))] p-4">
        <SidebarTrigger
          className="ml-1 hover:bg-purple-900 group-data-[collapsible=icon]:ml-0"
          side="left"
          icon={
            <Image
              className="group-data-[collapsible=icon]:rotate-180 transition"
              src={toggleLogo}
              alt="logo"
              width={23}
              height={23}
            />
          }
          onClick={toggleSidebar}
        />
      </SidebarHeader>
      <ScrollArea>
        <SidebarContent className="py-2 px-4 group-data-[collapsible=icon]:px-2">
          <NavContent isSidebarOpen={isOpen} />
        </SidebarContent>
      </ScrollArea>
    </Sidebar>
  );
}
