import { Handle, Position } from "@xyflow/react";
import { Merge } from "lucide-react";
import { Input } from "@/components/ui/input";
import React from "react";

export default function IfElseNode({ data }: any) {
  return (
    <div className="bg-white rounded-2xl p-3 border shadow-sm w-[200px]">
      <div className="flex gap-2 items-center">
        <Merge
          className="p-2 rounded-lg h-8 w-8"
          style={{ backgroundColor: data?.bgColor }}
        />
        <h2 className="font-semibold">If / Else</h2>
      </div>

      {/* Display only – cannot edit here */}
      <div className="mt-3 flex flex-col gap-2">
        <Input
          disabled
          placeholder="If Condition"
          className="text-xs bg-white"
        />
        <Input
          disabled
          placeholder="Else Condition"
          className="text-xs bg-white"
        />
      </div>

      {/* Incoming */}
      <Handle type="target" position={Position.Left} />

      {/* Outgoing Handles */}
      <Handle type="source" id="if" position={Position.Right} />

      <Handle
        type="source"
        id="else"
        position={Position.Right}
        style={{ top: 110 }}
      />
    </div>
  );
}
