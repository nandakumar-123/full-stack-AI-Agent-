import { ChevronLeft, Code2, PlayIcon, X } from "lucide-react";
import React from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Agent } from "@/types/AgentType";

type HeaderProps = {
  agentDetail: Agent | null;
  previewHeader?: boolean;
  children?: React.ReactNode;
};

export default function Header({ agentDetail, previewHeader = false, children }: HeaderProps) {
  return (
    <div className="w-full p-4 flex items-center justify-between bg-white border-b">
      {/* Left Side */}
      <div className="flex gap-2 items-center">
        <Link href="/dashboard">
          <ChevronLeft className="w-7 h-7 cursor-pointer hover:text-primary transition" />
        </Link>

        <h2 className="text-xl font-semibold">
          {agentDetail?.name || "Untitled Agent"}
        </h2>
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-3">
        {children}

        {!previewHeader ? (
          <Link href={`/agent-builder/${agentDetail?.agentId}/preview`}>
            <Button>
              <PlayIcon className="mr-2 h-5 w-5" />
              Preview
            </Button>
          </Link>
        ) : (
          <Link href={`/agent-builder/${agentDetail?.agentId}`}>
            <Button variant="destructive">
              <X className="mr-2 h-5 w-5" />
              Close Preview
            </Button>
          </Link>
        )}

        <Button>Publish</Button>
      </div>
    </div>
  );
}
