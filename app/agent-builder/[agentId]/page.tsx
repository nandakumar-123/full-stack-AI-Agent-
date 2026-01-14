"use client";

import React, { useCallback, useContext, useEffect } from "react";
import Header from "../_components/Header";

import {
  ReactFlow,
  applyNodeChanges,
  applyEdgeChanges,
  addEdge,
  Background,
  MiniMap,
  Controls,
  Panel,
  useOnSelectionChange,
  Connection,
  Node,
} from "@xyflow/react";

import "@xyflow/react/dist/style.css";

import StartNode from "../_customNodes/StartNode";
import AgentNode from "../_customNodes/AgentNode";
import EndNode from "../_customNodes/EndNode";
import IfElseNode from "../_customNodes/ifElseNode";
import WhileNode from "../_customNodes/WhileNode";
import UserApprovalNode from "../_customNodes/UserApprovalNode";
import ApiNode from "../_customNodes/ApiNode";

import AgentToolPanel from "../_components/AgentToolPanel";
import SettingPanel from "../_components/SettingPanel";

import { WorkflowContext } from "@/context/WorkflowContext";
import { useConvex, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useParams } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Save } from "lucide-react";
import { toast } from "sonner";

export const nodeTypes = {
  StartNode,
  AgentNode,
  EndNode,
  IfElseNode,
  WhileNode,
  UserApprovalNode,
  ApiNode,
};

export default function AgentBuilder() {
  const workflow = useContext(WorkflowContext);

  if (!workflow) return null;

  const {
    nodes,
    setNodes,
    edges,
    setEdges,
    addedNode,
    setAddedNodes,
    setSelectedNode,
  } = workflow;

  const [agentDetail, setAgentDetail] = React.useState<any>(null);
  const convex = useConvex();
  const updateAgent = useMutation(api.agent.UpdateAgentDetails);
  const { agentId } = useParams();

  /* LOAD WORKFLOW */
  useEffect(() => {
    const load = async () => {
      if (!agentId) return;

      const result = await convex.query(api.agent.GetAgentById, {
        agentId: agentId as string,
      });

      if (!result) return;

      setAgentDetail(result);
      setNodes(result.nodes ?? []);
      setEdges(result.edges ?? []);
      setAddedNodes([]);
      setSelectedNode(null);
    };

    load();
  }, [agentId, convex]);

  /* ADD NODE */
  useEffect(() => {
    if (addedNode.length === 0) return;

    const newTool = addedNode[addedNode.length - 1];
    const lastNode = nodes[nodes.length - 1];
    const nextY = lastNode ? lastNode.position.y + 150 : 120;

    const newNode = {
      ...newTool,
      id: `${newTool.id}-${crypto.randomUUID()}`,
      position: { x: 260, y: nextY },
    };

    setNodes((prev) => [...prev, newNode]);
    setAddedNodes([]);
  }, [addedNode]);

  /* SAVE WORKFLOW */
  const SaveWorkflow = async () => {
    if (!agentDetail?._id) {
      toast.error("Agent ID missing");
      return;
    }

    try {
      await updateAgent({
        id: agentDetail._id,
        nodes,
        edges,
      });

      toast.success("Workflow Saved!");
    } catch (err) {
      toast.error("Failed to save workflow");
    }
  };

  /* SELECT NODE */
  const onNodeSelect = useCallback(
    ({ nodes }: { nodes: Node[] }) => {
      setSelectedNode(nodes?.[0] || null);
    },
    [setSelectedNode]
  );

  useOnSelectionChange({ onChange: onNodeSelect });

  /* DELETE NODE */
  const onNodeDoubleClick = (e: React.MouseEvent, node: Node) => {
    setNodes((prev) => prev.filter((n) => n.id !== node.id));
    setEdges((prev) =>
      prev.filter((ed) => ed.source !== node.id && ed.target !== node.id)
    );

    toast.error("Node Deleted");
  };

  return (
    <div className="w-full h-screen flex flex-col">
      <Header agentDetail={agentDetail} />

      <div className="flex-1 w-full relative">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          fitView
          onNodesChange={(changes) =>
            setNodes((prev) => applyNodeChanges(changes, prev))
          }
          onEdgesChange={(changes) =>
            setEdges((prev) => applyEdgeChanges(changes, prev))
          }
          onConnect={(params: Connection) => setEdges((prev) => addEdge(params, prev))}
          onNodeDoubleClick={onNodeDoubleClick}
        >
          <MiniMap />
          <Controls />
          <Background />

          <Panel position="top-left">
            <AgentToolPanel />
          </Panel>

          <Panel position="top-right">
            <SettingPanel nodes={nodes} setNodes={setNodes} />
          </Panel>

          <Panel position="bottom-center">
            <Button onClick={SaveWorkflow}>
              <Save className="mr-2" /> Save
            </Button>
          </Panel>
        </ReactFlow>
      </div>
    </div>
  );
}
