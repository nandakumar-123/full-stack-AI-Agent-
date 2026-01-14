"use client";

import { createContext, Dispatch, SetStateAction } from "react";
import { Node, Edge } from "@xyflow/react";

export type WorkflowContextType = {
  nodes: Node[];
  setNodes: Dispatch<SetStateAction<Node[]>>;
  edges: Edge[];
  setEdges: Dispatch<SetStateAction<Edge[]>>;
  addedNode: any[];
  setAddedNodes: Dispatch<SetStateAction<any[]>>;
  selectedNode: Node | null;
  setSelectedNode: Dispatch<SetStateAction<Node | null>>;
};

export const WorkflowContext = createContext<WorkflowContextType | null>(null);
