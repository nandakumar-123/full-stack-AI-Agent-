import { Handle, Position } from "@xyflow/react";
import { Repeat } from "lucide-react";
import { Input } from "@/components/ui/input";
import React from "react";

export default function WhileNode({ data }: any) {
  return (
    <div className="bg-white rounded-2xl p-3 border shadow-sm w-[180px]">
      <div className="flex gap-2 items-center">
        <Repeat
          className="p-2 rounded-lg h-8 w-8"
          style={{ backgroundColor: data?.bgColor }}
        />
        <h2 className="font-semibold">While</h2>
      </div>

      {/* Display only */}
      <div className="mt-3 flex flex-col">
        <Input
          disabled
          placeholder="Loop Condition"
          className="text-xs bg-white"
        />
      </div>

      {/* Incoming */}
      <Handle type="target" position={Position.Left} />

      {/* Outgoing */}
      <Handle type="source" position={Position.Right} />
    </div>
  );
}
