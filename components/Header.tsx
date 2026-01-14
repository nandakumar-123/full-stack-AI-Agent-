import Link from "next/link";
import { UserButton } from "@clerk/nextjs";
import { Sparkles, Bot } from "lucide-react";

interface HeaderProps {
  previewHeader?: boolean;
  agentDetail?: any;
  children?: React.ReactNode;
}

export default function Header({ previewHeader, agentDetail, children }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl mr-6">
          <Bot className="h-6 w-6 text-primary" />
          <span>AgentBuilder</span>
        </Link>

        {/* Hide Nav in Preview Mode */}
        {!previewHeader && (
          <nav className="flex items-center gap-6 text-sm font-medium">
            <Link href="/dashboard" className="transition-colors hover:text-foreground/80 text-foreground/60">
              My Agents
            </Link>
            <Link href="/templates" className="transition-colors hover:text-foreground/80 text-foreground/60">
              Templates
            </Link>
            <Link href="/docs" className="transition-colors hover:text-foreground/80 text-foreground/60">
              Documentation
            </Link>
          </nav>
        )}

        <div className="ml-auto flex items-center space-x-4">
          {children}
          <UserButton afterSignOutUrl="/" />
        </div>
      </div>
    </header>
  );
}
