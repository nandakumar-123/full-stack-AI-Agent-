"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

import Image from "next/image";
import Link from "next/link";

import {
  LayoutDashboard,
  Headphones,
  Database,
  WalletCards,
  User,
  Gem,
} from "lucide-react";

import { useContext } from "react";
import { UserDetailsContext } from "@/context/UserDetailContext";
import { Button } from "@/components/ui/button";
import { usePathname } from "next/navigation";

const MENU_OPTIONS = [
  { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
  { title: "AI Agent", url: "/agent", icon: Headphones },
  { title: "Database", url: "/database", icon: Database },
  { title: "Wallet", url: "/wallet", icon: WalletCards },
  { title: "Profile", url: "/profile", icon: User },
];

export default function AppSidebar() {
  const { open } = useSidebar();
  const { userDetail } = useContext(UserDetailsContext);
  const path = usePathname();

  return (
    <Sidebar collapsible="icon">
      {/* Header */}
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <Image src="/logo.svg" alt="logo" width={35} height={35} />
          {open && <h2 className="font-extrabold text-2xl">Flowbitz</h2>}
        </div>
      </SidebarHeader>

      {/* Menu */}
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Application</SidebarGroupLabel>

          <SidebarGroupContent>
            <SidebarMenu>
              {MENU_OPTIONS.map((menu) => (
                <SidebarMenuItem key={menu.url}>
                  <SidebarMenuButton
                    isActive={path === menu.url}
                    size={open ? "lg" : "default"}
                  >
                    <Link
                      href={menu.url}
                      className="flex items-center w-full h-full"
                    >
                      <menu.icon className="mr-2 h-5 w-5" />
                      {open && menu.title}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* Footer */}
      <SidebarFooter className="mb-10">
        <div className="flex items-center gap-2">
          <Gem className="h-5 w-5" />
          {open && (
            <span className="font-semibold">
              Credits: <b>{userDetail?.token ?? 0}</b>
            </span>
          )}
        </div>

        {open && (
          <Button className="w-full mt-2" variant="outline">
            Upgrade to Unlimited
          </Button>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}
