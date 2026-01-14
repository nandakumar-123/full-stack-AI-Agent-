import type { Metadata } from "next";
import "./globals.css";
import { Outfit } from "next/font/google";

import { ClerkProvider } from "@clerk/nextjs";
import { ConvexClientProvider } from "./ConvexClientProvider";

import Provider from "./provider";
import { Toaster } from "@/components/ui/sonner";

export const metadata: Metadata = {
  title: "AI Agent Builder Platform",
  description: "Build AI agents using a visual drag-and-drop workflow system",
};

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider>
      <html lang="en" suppressHydrationWarning>
        <body className={`${outfit.className} bg-gray-50`}>
          <ConvexClientProvider>
            <Provider>
              <main className="min-h-screen w-full">
                {children}
              </main>
              <Toaster />
            </Provider>
          </ConvexClientProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
