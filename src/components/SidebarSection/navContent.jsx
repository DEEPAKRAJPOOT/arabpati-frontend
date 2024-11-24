'use client';
import React, { useState } from 'react';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '../ui/collapsible';
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenuButton,
  SidebarMenuItem,
} from '../ui/sidebar';
import Image from 'next/image';
import { chevronDown, chevronRight } from '@/assets/svg';
import Link from 'next/link';
import { sidebarData } from './constant';
import TaskList from '../TaskList/components';
import useSidebar from './hooks/useSidebar';

const NavContent = () => {
  const { isOpen, handleClick } = useSidebar();
  const [openDropdown, setOpendropdown] = useState(false);
  const toggleDropdown = (id) => {
    if (id === openDropdown) {
      setOpendropdown(false);
      return;
    }

    setOpendropdown(id);
  };
  return (
    <>
      {sidebarData?.map(({ id, icon, title, type, options = [] }) => {
        if (type === 'dropdown') {
          return (
            <Collapsible
              key={id}
              open={openDropdown === id}
              onOpenChange={() => {
                toggleDropdown(id);
              }}
              defaultOpen={false}
              className="group/collapsible bg-[hsl(var(--header))] rounded mt-3"
            >
              <SidebarGroup className="p-0">
                <SidebarGroupLabel
                  asChild
                  className="px-3 py-[23px] group-data-[collapsible=icon]:px-[8px]"
                >
                  <CollapsibleTrigger
                    aria-label={`Toggle ${title}`}
                    className="hover:bg-blue-900 group-data-[collapsible=icon]:opacity-100 group-data-[collapsible=icon]:mt-0 group-data-[collapsible=icon]:m-auto"
                  >
                    <Image
                      className="mr-2 group-data-[collapsible=icon]:mr-0"
                      src={icon}
                      alt="title"
                      width={18}
                      height={18}
                    />
                    <span className="text-white text-sm/[17px] group-data-[collapsible=icon]:hidden">
                      {title}
                    </span>

                    {/* dropdown icon for expanded view */}
                    <Image
                      className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-180 group-data-[collapsible=icon]:ml-0 group-data-[collapsible=icon]:hidden"
                      src={chevronDown}
                      alt="down-icon"
                      width={18}
                      height={18}
                    />
                    {/* dropdown icon for collapsed view */}
                    <Image
                      className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-180 group-data-[collapsible=icon]:ml-0 hidden group-data-[collapsible=icon]:block"
                      src={chevronRight}
                      alt="down-icon"
                      width={16}
                      height={16}
                    />
                  </CollapsibleTrigger>
                </SidebarGroupLabel>
                <CollapsibleContent className="group-data-[collapsible=icon]:fixed group-data-[collapsible=icon]:left-[5rem] group-data-[collapsible=icon]:top-[7rem] group-data-[collapsible=icon]:bg-[hsl(var(--header))] group-data-[collapsible=icon]:overflow-y-auto group-data-[collapsible=icon]:max-h-[60vh]">
                  {options?.map((opt) => (
                    <Link
                      onClick={() => {
                        toggleDropdown(id);
                      }}
                      href={`${opt?.url}`}
                      key={`${id}-${opt?.url}`}
                    >
                      <SidebarMenuButton className="flex px-3 py-[23px] hover:bg-blue-900 group-data-[collapsible=icon]:!p-[1.4rem] group-data-[collapsible=icon]:!w-[10rem]">
                        <Image
                          className="mr-2"
                          src={opt?.icon}
                          alt={opt?.title}
                          width={18}
                          height={18}
                        />
                        <span className="text-white text-sm/[17px] font-semibold">
                          {opt?.title}
                        </span>
                      </SidebarMenuButton>
                    </Link>
                  ))}
                </CollapsibleContent>
              </SidebarGroup>
            </Collapsible>
          );
        }

        return (
          <div className="bg-[hsl(var(--header))] rounded mt-3">
            {options?.map(({ url, icon, title, button = false }) => {
              if (button) {
                return (
                  <SidebarMenuItem key={`${id}-${url}`} className="list-none ">
                    <SidebarMenuButton
                      onClick={handleClick}
                      className=" px-3 py-[23px] hover:bg-blue-900 group-data-[collapsible=icon]:!w-[3rem] group-data-[collapsible=icon]:m-auto group-data-[collapsible=icon]:!h-[3rem] group-data-[collapsible=icon]:!px-[1rem]"
                    >
                      <Image src={icon} alt={title} width={18} height={18} />
                      <span className="text-white text-sm/[17px] font-semibold group-data-[collapsible=icon]:invisible">
                        {title}
                      </span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              } else {
                return (
                  <SidebarMenuItem key={`${id}-${url}`} className="list-none ">
                    <SidebarMenuButton className="px-3 py-[23px] hover:bg-blue-900 group-data-[collapsible=icon]:!w-[3rem] group-data-[collapsible=icon]:m-auto group-data-[collapsible=icon]:!h-[3rem] group-data-[collapsible=icon]:!px-[1rem]">
                      <Link href={url} className="flex">
                        <Image
                          className="mr-2 "
                          src={icon}
                          alt={title}
                          width={18}
                          height={18}
                        />
                        <span className="text-white text-sm/[17px] font-semibold group-data-[collapsible=icon]:invisible">
                          {title}
                        </span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              }
            })}
          </div>
        );
      })}
      {isOpen && <TaskList isOpen={isOpen} handleClick={handleClick} />}
    </>
  );
};

export default NavContent;
