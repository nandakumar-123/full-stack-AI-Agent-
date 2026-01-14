import { Handle, Position } from "@xyflow/react";
import { PlayIcon } from "lucide-react";
import React from "react";

export default function StartNode({ data }: any) {
  return (
    <div className="bg-white rounded-2xl p-3 border shadow-sm w-[160px]">
      <div className="flex gap-2 items-center">
        <PlayIcon
          className="p-2 rounded-lg h-8 w-8"
          style={{ backgroundColor: data?.bgColor || "#FFF7CC" }}
        />
        <h2 className="font-semibold">Start</h2>
      </div>

      {/* Only Source Handle (Start → next node) */}
      <Handle type="source" position={Position.Right} />
    </div>
  );
}
