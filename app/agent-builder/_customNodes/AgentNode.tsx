import { Handle, Position } from "@xyflow/react";
import { Webhook } from "lucide-react";
import React from "react";

export default function AgentNode({ data }: any) {
  return (
    <div className="bg-white rounded-2xl p-3 border shadow-sm w-[180px]">
      <div className="flex gap-2 items-center">
        <Webhook
          className="p-2 rounded-lg h-8 w-8"
          style={{ backgroundColor: data?.bgColor }}
        />

        <div className="flex flex-col">
          <h2 className="font-semibold">{data?.label}</h2>
          <p className="text-xs text-gray-500">Agent Node</p>
        </div>
      </div>

      {/* Connection Points */}
      <Handle type="source" position={Position.Right} />
      <Handle type="target" position={Position.Left} />
    </div>
  );
}
