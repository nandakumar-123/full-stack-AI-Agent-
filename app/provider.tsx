"use client";

import { useUser } from "@clerk/nextjs";
import React, { useEffect, useState } from "react";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";

import { UserDetailsContext } from "@/context/UserDetailContext";
import { WorkflowContext } from "@/context/WorkflowContext";
import { ReactFlowProvider } from "@xyflow/react";

export default function Provider({ children }: { children: React.ReactNode }) {
  const { user, isLoaded } = useUser();
  const createUser = useMutation(api.user.CreateNewUser);

  // USER
  const [userDetail, setUserDetail] = useState<any>(null);

  // WORKFLOW
  const [nodes, setNodes] = useState<any[]>([]);
  const [edges, setEdges] = useState<any[]>([]);
  const [addedNode, setAddedNodes] = useState<any[]>([]);
  const [selectedNode, setSelectedNode] = useState<any | null>(null);

  // Load User from Convex
  useEffect(() => {
    if (!isLoaded || !user) return;

    async function loadUser() {
      try {
        const result = await createUser({
          name: user.fullName ?? "",
          email: user.primaryEmailAddress?.emailAddress ?? "",
          imageUrl: user.imageUrl ?? "",
        });

        setUserDetail(result);
      } catch (err) {
        console.error("CreateUser error", err);
      }
    }

    loadUser();
  }, [isLoaded, user, createUser]);

  // Avoid hydration mismatch (Clerk not ready)
  if (!isLoaded) return null;

  return (
    <UserDetailsContext.Provider value={{ userDetail, setUserDetail }}>
      <WorkflowContext.Provider
        value={{
          nodes,
          setNodes,
          edges,
          setEdges,
          addedNode,
          setAddedNodes,
          selectedNode,
          setSelectedNode,
        }}
      >
        <ReactFlowProvider>{children}</ReactFlowProvider>
      </WorkflowContext.Provider>
    </UserDetailsContext.Provider>
  );
}
