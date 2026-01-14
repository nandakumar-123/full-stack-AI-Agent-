"use client";

import React from "react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { UserButton } from "@clerk/nextjs";

export default function AppHeader() {
  return (
    <header className="flex justify-between items-center w-full p-4 border-b bg-white">
      <SidebarTrigger />
      <UserButton />
    </header>
  );
}
