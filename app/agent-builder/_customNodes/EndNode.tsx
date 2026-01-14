import { Handle, Position } from "@xyflow/react";
import { Square } from "lucide-react";
import React from "react";

export default function EndNode({ data }: any) {
  return (
    <div className="bg-white rounded-2xl p-3 border shadow-sm w-[160px]">
      <div className="flex gap-2 items-center">
        <Square
          className="p-2 rounded-lg h-8 w-8"
          style={{ backgroundColor: data?.bgColor }}
        />

        <h2 className="font-semibold">End</h2>
      </div>

      {/* Only incoming connections */}
      <Handle type="target" position={Position.Left} />
    </div>
  );
}
