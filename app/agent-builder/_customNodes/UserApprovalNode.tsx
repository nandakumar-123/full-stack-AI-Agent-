import { Handle, Position } from "@xyflow/react";
import { ThumbsUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import React from "react";

export default function UserApprovalNode({ data }: any) {
  return (
    <div className="bg-white rounded-2xl p-3 border shadow-sm w-[200px]">
      <div className="flex gap-2 items-center">
        <ThumbsUp
          className="p-2 rounded-lg h-8 w-8"
          style={{ backgroundColor: data?.bgColor }}
        />
        <h2 className="font-semibold">User Approval</h2>
      </div>

      {/* Buttons (disabled – visual only) */}
      <div className="mt-3 flex flex-col gap-2">
        <Button variant="outline" disabled>
          Approve
        </Button>
        <Button variant="outline" disabled>
          Reject
        </Button>
      </div>

      {/* Incoming */}
      <Handle type="target" position={Position.Left} />

      {/* Outgoing */}
      <Handle type="source" id="Approve" position={Position.Right} />

      <Handle
        type="source"
        id="Reject"
        position={Position.Right}
        style={{ top: 120 }}
      />
    </div>
  );
}
