'use client';
import React, { useRef, useState, useEffect } from 'react';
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
import { createPortal } from 'react-dom';

const NavContent = ({ isSidebarOpen }) => {
  const { isOpen, handleClick } = useSidebar(); // Sidebar state
  const [openDropdown, setOpenDropdown] = useState(false);
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0 });

  // Ref for dropdown
  const dropdownRef = useRef(null);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpenDropdown(false); // Close dropdown
      }
    };

    const handleScroll = () => {
      setOpenDropdown(false); // Close dropdown on scroll
    };

    // Add event listeners for click outside and scroll
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('scroll', handleScroll);

    // Cleanup event listeners
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const adjustPosition = (top, left, height, dropdownHeight, dropdownRef) => {
    const windowHeight = window.innerHeight;
    const windowWidth = window.innerWidth;

    // Get the actual width of the dropdown from the ref
    const dropdownWidth = dropdownRef.current ? dropdownRef.current.offsetWidth : 300;

    // Adjust top if dropdown goes beyond the bottom of the screen
    if (top + dropdownHeight > windowHeight) {
      top -= dropdownHeight + height;
    }

    // Adjust left if dropdown goes beyond the right of the screen
    if (left + dropdownWidth > windowWidth) {
      left -= dropdownWidth + 10; // Position it left if it goes off-screen
    }

    return { top, left };
  };

  // Updated toggleDropdown with position adjustment
  const toggleDropdown = (id, triggerRef, dropdownRef) => {
    if (id === openDropdown) {
      setOpenDropdown(false);
      return;
    }

    if (!isSidebarOpen && triggerRef?.current) {
      const { top, left, height } = triggerRef.current.getBoundingClientRect();
      const dropdownHeight = 200; // Estimated dropdown height
      const { top: adjustedTop, left: adjustedLeft } = adjustPosition(
        top, left, height, dropdownHeight, dropdownRef
      );

      setDropdownPosition({
        top: adjustedTop + window.scrollY - 30,
        left: adjustedLeft + window.scrollX + 70,
      });
    }

    setOpenDropdown(id);
  };


  return (
    <>
      {sidebarData?.map(({ id, icon, title, type, options = [] }) => {
        if (type === 'dropdown') {
          const triggerRef = useRef(null); // Ref to calculate position

          return (
            <Collapsible
              key={id}
              open={openDropdown === id}
              onOpenChange={() => toggleDropdown(id, triggerRef, dropdownRef)}
              defaultOpen={false}
              className="group/collapsible bg-[hsl(var(--header))] rounded mt-3"
            >
              <SidebarGroup className="p-0">
                <SidebarGroupLabel
                  asChild
                  className="px-3 py-[23px] group-data-[collapsible=icon]:px-[8px]"
                >
                  <CollapsibleTrigger
                    ref={triggerRef}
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
              </SidebarGroup>

              {/* Render Dropdown Differently Based on Sidebar State */}
              {openDropdown === id &&
                (isSidebarOpen ? (
                  <CollapsibleContent
                    className="group-data-[collapsible=icon]:bg-[hsl(var(--header))] group-data-[collapsible=icon]:overflow-y-auto group-data-[collapsible=icon]:max-h-[60vh]"
                  >
                    {options?.map((opt) => (
                      <Link
                        // onClick={() => setOpenDropdown(false)}
                        href={`${opt?.url}`}
                        key={`${id}-${opt?.url}`}
                      >
                        <SidebarMenuButton className="flex px-3 py-[23px] hover:bg-blue-900">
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
                ) : (
                  createPortal(
                    <div
                      ref={dropdownRef}
                      className="absolute bg-[hsl(var(--header))] shadow-lg rounded-lg py-2 px-4 z-50 transition-transform duration-300"
                      style={{
                        top: dropdownPosition.top,
                        left: dropdownPosition.left,
                      }}
                    >
                      {options?.map((opt) => (
                        <Link
                          onClick={() => setOpenDropdown(false)}
                          href={`${opt?.url}`}
                          key={`${id}-${opt?.url}`}
                        >
                          <SidebarMenuButton className="flex px-3 py-[23px] hover:bg-blue-900">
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
                    </div>,
                    document.body // Render outside the sidebar container
                  )
                ))}
            </Collapsible>
          );
        }

        return (
          <div className="bg-[hsl(var(--header))] rounded mt-3" key={id}>
            {options?.map(({ url, icon, title, button = false }) => {
              if (button) {
                return (
                  <SidebarMenuItem key={`${id}-${url}`} className="list-none">
                    <SidebarMenuButton
                      onClick={handleClick}
                      className="px-3 py-[23px] hover:bg-blue-900 group-data-[collapsible=icon]:!w-[3rem] group-data-[collapsible=icon]:m-auto group-data-[collapsible=icon]:!h-[3rem] group-data-[collapsible=icon]:!px-[1rem]"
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
                  <SidebarMenuItem key={`${id}-${url}`} className="list-none">
                    <SidebarMenuButton className="px-3 py-[23px] hover:bg-blue-900 group-data-[collapsible=icon]:!w-[3rem] group-data-[collapsible=icon]:m-auto group-data-[collapsible=icon]:!h-[3rem] group-data-[collapsible=icon]:!px-[1rem]">
                      <Link href={url} className="flex">
                        <Image
                          className="mr-2"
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
