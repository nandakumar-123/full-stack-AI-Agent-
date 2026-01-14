"use client";

import React, { useContext } from "react";
import { WorkflowContext } from "@/context/WorkflowContext";

import AgentSettings from "../_nodeSettings/AgentSettings";
import EndSetting from "../_nodeSettings/EndSetting";
import IfElseSettings from "../_nodeSettings/ifElseSettings";
import WhileSetting from "../_nodeSettings/WhileSetting";
import UserApprovalSettings from "../_nodeSettings/UserApproval";
import ApiSettings from "../_nodeSettings/ApiSettings";

type SettingPanelProps = {
  nodes: any[];
  setNodes: (nodes: any[]) => void;
};

export default function SettingPanel({ nodes, setNodes }: SettingPanelProps) {
  const workflow = useContext(WorkflowContext);

  if (!workflow) return null;

  const { selectedNode } = workflow;

  const updateNodeData = (formData: any) => {
    if (!selectedNode) return;

    const updatedNode = {
      ...selectedNode,
      data: {
        ...selectedNode.data,
        label: formData.name || selectedNode.data.label,
        settings: formData,
      },
    };

    const updatedNodes = nodes.map((n) =>
      n.id === selectedNode.id ? updatedNode : n
    );

    setNodes(updatedNodes);
  };

  if (!selectedNode) return null;

  return (
    <div className="p-5 bg-white rounded-2xl w-full max-w-[350px] shadow">
      {selectedNode.type === "AgentNode" && (
        <AgentSettings node={selectedNode} updateFormData={updateNodeData} />
      )}

      {selectedNode.type === "EndNode" && (
        <EndSetting node={selectedNode} updateFormData={updateNodeData} />
      )}

      {selectedNode.type === "IfElseNode" && (
        <IfElseSettings node={selectedNode} updateFormData={updateNodeData} />
      )}

      {selectedNode.type === "WhileNode" && (
        <WhileSetting node={selectedNode} updateFormData={updateNodeData} />
      )}

      {selectedNode.type === "UserApprovalNode" && (
        <UserApprovalSettings
          node={selectedNode}
          updateFormData={updateNodeData}
        />
      )}

      {selectedNode.type === "ApiNode" && (
        <ApiSettings node={selectedNode} updateFormData={updateNodeData} />
      )}
    </div>
  );
}
