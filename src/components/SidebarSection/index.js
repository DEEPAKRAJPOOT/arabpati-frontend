import { toggleLogo } from '@/assets/svg';
import Image from 'next/image';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarTrigger,
} from '../ui/sidebar';
// import { NavProjects } from './navProjects';
import NavContent from './navContent';
import { ScrollArea } from '../ui/scroll-area';

// const data = {
//   user: {
//     name: 'shadcn',
//     email: 'm@example.com',
//     avatar: '/avatars/shadcn.jpg',
//   },
//   teams: [
//     {
//       name: 'Acme Inc',
//       // logo: toggleLogo,
//       plan: 'Enterprise',
//     },
//     {
//       name: 'Acme Corp.',
//       logo: toggleLogo,
//       plan: 'Startup',
//     },
//     {
//       name: 'Evil Corp.',
//       logo: toggleLogo,
//       plan: 'Free',
//     },
//   ],
//   navMain: [
//     {
//       title: 'Playground',
//       url: '#',
//       icon: toggleLogo,
//       isActive: true,
//       items: [
//         {
//           title: 'History',
//           url: '#',
//         },
//         {
//           title: 'Starred',
//           url: '#',
//         },
//         {
//           title: 'Settings',
//           url: '#',
//         },
//       ],
//     },
//     {
//       title: 'Models',
//       url: '#',
//       icon: toggleLogo,
//       items: [
//         {
//           title: 'Genesis',
//           url: '#',
//         },
//         {
//           title: 'Explorer',
//           url: '#',
//         },
//         {
//           title: 'Quantum',
//           url: '#',
//         },
//       ],
//     },
//     {
//       title: 'Documentation',
//       url: '#',
//       icon: toggleLogo,
//       items: [
//         {
//           title: 'Introduction',
//           url: '#',
//         },
//         {
//           title: 'Get Started',
//           url: '#',
//         },
//         {
//           title: 'Tutorials',
//           url: '#',
//         },
//         {
//           title: 'Changelog',
//           url: '#',
//         },
//       ],
//     },
//     {
//       title: 'Settings',
//       url: '#',
//       icon: toggleLogo,
//       items: [
//         {
//           title: 'General',
//           url: '#',
//         },
//         {
//           title: 'Team',
//           url: '#',
//         },
//         {
//           title: 'Billing',
//           url: '#',
//         },
//         {
//           title: 'Limits',
//           url: '#',
//         },
//       ],
//     },
//   ],
//   projects: [
//     {
//       name: 'Design Engineering',
//       url: '#',
//       icon: toggleLogo,
//     },
//     {
//       name: 'Sales & Marketing',
//       url: '#',
//       icon: toggleLogo,
//     },
//     {
//       name: 'Travel',
//       url: '#',
//       // icon: Map,
//     },
//   ],
// };
export default function SidebarSection({ props }) {
  return (
    <Sidebar
      collapsible="icon"
      {...props}
      className="bg-[hsl(var(--background))]"
    >
      <SidebarHeader className="shadow-xl">
        <SidebarTrigger
          className="ml-1 hover:bg-blue-900 group-data-[collapsible=icon]:ml-0"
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
        />
      </SidebarHeader>
      <ScrollArea>
        <SidebarContent className="py-2 px-4 group-data-[collapsible=icon]:px-2">
          {/* <NavMain items={data.navMain} /> */}
          {/* <NavProjects projects={data.projects} /> */}
          <NavContent />
        </SidebarContent>
      </ScrollArea>
      <SidebarFooter>{/* <NavUser user={data.user} /> */}</SidebarFooter>
      {/* <SidebarRail /> */}
    </Sidebar>
  );
}
