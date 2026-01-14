"use client";

import React from "react";
import { SidebarProvider } from "@/components/ui/sidebar";

import AppSidebar from "./_components/AppSidebar";
import AppHeader from "./_components/AppHeader";

export default function DashboardProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <div className="flex w-full">
        {/* Sidebar */}
        <AppSidebar />

        {/* Main Content */}
        <div className="flex flex-col flex-1">
          {/* Header */}
          <AppHeader />

          {/* Page Body */}
          <main className="p-4 w-full">{children}</main>
        </div>
      </div>
    </SidebarProvider>
  );
}
