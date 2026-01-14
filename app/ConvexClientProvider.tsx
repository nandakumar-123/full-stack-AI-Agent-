"use client";

import { ConvexProvider, ConvexReactClient } from "convex/react";
import { ReactNode } from "react";

const convexUrl = process.env.NEXT_PUBLIC_CONVEX_URL;
const convex = convexUrl ? new ConvexReactClient(convexUrl) : undefined;

export function ConvexClientProvider({ children }: { children: ReactNode }) {
    if (!convex) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center">
                <h1 className="text-2xl font-bold text-red-600 mb-2">Configuration Error</h1>
                <p className="text-lg">Missing <code>NEXT_PUBLIC_CONVEX_URL</code></p>
                <p className="text-sm text-gray-500 mt-2">
                    Make sure your <code>.env.local</code> file is set up correctly.
                    Run <code>npx convex dev</code> to generate it.
                </p>
            </div>
        );
    }
    return <ConvexProvider client={convex}>{children}</ConvexProvider>;
}