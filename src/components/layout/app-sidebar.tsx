import { Sidebar, SidebarHeader, SidebarContent } from '@/components/ui/sidebar';
import NavMenu from './nav-menu';

export default function AppSidebar() {
  return (
    <Sidebar>
      <SidebarHeader className="flex h-16 items-center justify-center p-4">
        <h1 className="text-xl font-bold text-foreground/90">
          LABL Admin Panel
        </h1>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <NavMenu />
      </SidebarContent>
    </Sidebar>
  );
}
