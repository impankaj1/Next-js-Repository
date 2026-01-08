'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import * as React from 'react';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarRail,
} from '@/components/ui/sidebar';
import { NavigationItem, navigationItems } from '@/data/NavigationItems';

interface NavigationSection {
  title: string;
  items: NavigationItem[];
}

interface AppSidebarProps extends React.ComponentProps<typeof Sidebar> {}

export function AppSidebar({ ...props }: AppSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  // Simplified selection using path segments:
  // - compute pathname segments once
  // - a sub-item is active when its segments are a prefix of pathname segments
  // - otherwise main is active when its root segment matches pathname root
  const pathSegments = React.useMemo(
    () => (pathname ? pathname.split('/').filter(Boolean) : []),
    [pathname]
  );

  const splitSegments = React.useCallback((u: string) => {
    return u ? u.split('/').filter(Boolean) : [];
  }, []);

  const startsWithSegments = React.useCallback(
    (full: string[], prefix: string[]) => {
      if (!prefix.length) return false;
      if (full.length < prefix.length) return false;
      for (let i = 0; i < prefix.length; i++) {
        if (full[i] !== prefix[i]) return false;
      }
      return true;
    },
    []
  );

  // more robust string-based matcher that normalizes trailing slashes
  const isUrlMatch = React.useCallback(
    (targetUrl: string) => {
      if (!pathname) return false;
      // normalize trailing slashes then test either exact match or "child" path
      const normalize = (u: string) => (u ? u.replace(/\/+$/g, '') : '');
      const p = normalize(pathname);
      const t = normalize(targetUrl);
      return p === t || p.startsWith(t + '/');
    },
    [pathname]
  );
  // Helper: compute the active main/sub items from navigation data.
  const computeActive = React.useCallback(
    (
      sections: NavigationSection[],
      currentPathname: string | null,
      segs: string[]
    ) => {
      let main = '';
      let sub = '';
      let foundSubMatch = false;

      for (const section of sections) {
        for (const item of section.items) {
          // check sub-items first (longer, more specific)
          if (item.items && item.items.length) {
            for (const s of item.items) {
              // Check for exact match first, then path prefix
              if (
                currentPathname === s.url ||
                (currentPathname && currentPathname.startsWith(s.url + '/'))
              ) {
                return { mainItem: item.title, subItem: s.title };
              }
            }
          }

          // Only match main item if no sub-item was found and it's an exact match
          if (!foundSubMatch && currentPathname === item.url) {
            main = item.title;
          }
        }
      }
      return { mainItem: main, subItem: sub };
    },
    []
  );

  // Public memoized active result used by render logic.
  const active = React.useMemo(() => {
    const items = navigationItems(pathname);
    return computeActive(items, pathname, pathSegments);
  }, [pathname, pathSegments, computeActive]);

  const { mainItem: activeMainItem, subItem: activeSubItem } = active;

  const handleTabSelection = React.useCallback(
    (url: string) => {
      router.push(url);
    },
    [router]
  );

  const handleSubItemSelection = React.useCallback(
    (title: string, parentTitle: string) => {
      // This is now just for UI interaction, actual selection is based on pathname
    },
    []
  );

  const getMenuButtonClassName = React.useCallback((isSelected: boolean) => {
    return isSelected
      ? 'rounded-lg py-5 bg-[#8DC73F] font-light hover:bg-[#dafdab] text-white transition-all duration-200 ease-in-out group-data-[collapsible=icon]:py-3 group-data-[collapsible=icon]:px-3'
      : 'text-[#696D61] py-5 rounded-full hover:bg-[#f5f5f5] transition-all duration-200 ease-in-out group-data-[collapsible=icon]:py-3 group-data-[collapsible=icon]:px-3';
  }, []);

  const renderNavigationItem = React.useCallback(
    (item: NavigationItem) => {
      const hasSubItems = item.items && item.items.length > 0;
      const isMainItemActive = activeMainItem === item.title;

      if (hasSubItems) {
        return (
          <Collapsible
            key={item.title}
            asChild
            defaultOpen={item.isActive || isMainItemActive}
          >
            <SidebarMenuItem>
              <CollapsibleTrigger asChild>
                <SidebarMenuButton
                  tooltip={item.title}
                  className={getMenuButtonClassName(isMainItemActive)}
                  onClick={() => handleTabSelection(item.url)}
                >
                  {item.icon && (
                    <Image
                      src={item.icon}
                      alt={`${item.title} icon`}
                      width={20}
                      height={20}
                      className='h-5 w-5 group-data-[collapsible=icon]:h-4 group-data-[collapsible=icon]:w-4'
                    />
                  )}
                  <span className='font-medium group-data-[collapsible=icon]:sr-only'>
                    {item.title}
                  </span>
                </SidebarMenuButton>
              </CollapsibleTrigger>
              <CollapsibleContent className='group-data-[collapsible=icon]:hidden'>
                <SidebarMenuSub className='ml-4 mt-2 space-y-1'>
                  {item.items!.map((subItem) => {
                    const isSubItemActive =
                      isMainItemActive &&
                      (activeSubItem === subItem.title ||
                        isUrlMatch(subItem.url));
                    return (
                      <SidebarMenuSubItem key={subItem.title}>
                        <SidebarMenuSubButton
                          asChild
                          className={getMenuButtonClassName(isSubItemActive)}
                        >
                          <Link
                            href={subItem.url}
                            onClick={() =>
                              handleSubItemSelection(subItem.title, item.title)
                            }
                            className='flex items-center w-full'
                          >
                            <span className='text-sm font-medium '>
                              {subItem.title}
                            </span>
                          </Link>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    );
                  })}
                </SidebarMenuSub>
              </CollapsibleContent>
            </SidebarMenuItem>
          </Collapsible>
        );
      }

      // Use helper so base routes like "/event" match nested paths ("/event/create", "/event/calendar", etc.)
      const itemSegs = splitSegments(item.url);
      const lastSegmentMatchItem = Boolean(
        itemSegs.length &&
          pathSegments.length &&
          itemSegs[itemSegs.length - 1] ===
            pathSegments[pathSegments.length - 1] &&
          itemSegs.length === pathSegments.length
      );

      // Only activate if it's an exact match, not a parent of a sub-route
      const isItemActive = item.url === pathname;

      return (
        <SidebarMenuItem key={item.title}>
          <SidebarMenuButton
            asChild
            tooltip={item.title}
            className={getMenuButtonClassName(isItemActive)}
          >
            <Link
              href={item.url}
              onClick={() => handleTabSelection(item.url)} // fixed: pass URL not title
              className='flex items-center w-full'
            >
              {item.icon && (
                <Image
                  src={item.icon}
                  alt={`${item.title} icon`}
                  width={20}
                  height={20}
                  className='h-5 w-5 group-data-[collapsible=icon]:h-4 group-data-[collapsible=icon]:w-4'
                />
              )}
              <span className='font-medium group-data-[collapsible=icon]:sr-only'>
                {item.title}
              </span>
            </Link>
          </SidebarMenuButton>
          {item.title === 'Messages' && (
            <SidebarMenuBadge className='bg-[#8DC73F] rounded-full text-white text-xs font-semibold px-2 py-1 shadow-sm group-data-[collapsible=icon]:hidden'>
              5
            </SidebarMenuBadge>
          )}
        </SidebarMenuItem>
      );
    },
    [
      activeMainItem,
      activeSubItem,
      pathname,
      getMenuButtonClassName,
      handleTabSelection,
      handleSubItemSelection,
      splitSegments,
      startsWithSegments,
      pathSegments,
    ]
  );

  return (
    <Sidebar
      className='border-r border-sidebar-border bg-gray-400 group-data-[collapsible=icon]:pl-0  mt-12  group-data-[collapsible=icon]:w-16 shadow-sm transition-all duration-300 ease-in-out'
      {...props}
    >
      <SidebarContent className=' py-6 bg-white mb-6 group-data-[collapsible=icon]:gap-4 group-data-[collapsible=icon]:px-2'>
        {navigationItems(pathname).map((section) => (
          <SidebarGroup key={section.title}>
            <SidebarGroupLabel className='text-xs font-medium text-[#696D61] uppercase tracking-wider mb-2'>
              {section.title}
            </SidebarGroupLabel>
            <SidebarMenu className='space-y-2 text-gray-700 group-data-[collapsible=icon]:space-y-1'>
              {section.items.map(renderNavigationItem)}
            </SidebarMenu>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarRail className='transition-colors duration-200 ease-in-out ' />
    </Sidebar>
  );
}
