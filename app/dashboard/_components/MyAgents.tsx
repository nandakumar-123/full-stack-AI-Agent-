"use client";

import React, { useContext, useEffect, useState } from "react";
import { UserDetailsContext } from "@/context/UserDetailContext";
import { useConvex, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";

import { Agent } from "@/types/AgentType";
import Link from "next/link";
import { GitBranchPlus, Eye, Trash } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

import moment from "moment";

export default function MyAgents() {
  const { userDetail } = useContext(UserDetailsContext);
  const [agentList, setAgentList] = useState<Agent[]>([]);
  const convex = useConvex();
  const deleteAgent = useMutation(api.agent.DeleteAgent);

  // 👇 to avoid hydration mismatch
  const [isClient, setIsClient] = useState(false);
  useEffect(() => {
    setIsClient(true);
  }, []);

  const fetchAgents = async () => {
    if (!userDetail?._id) return;

    try {
      const result = await convex.query(api.agent.GetUserAgents, {
        userId: userDetail._id,
      });

      setAgentList(result);
    } catch (error) {
      console.error("Error loading agents:", error);
    }
  };

  useEffect(() => {
    fetchAgents();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userDetail]);

  const handleDelete = async (agentId: string) => {
    if (!confirm("Are you sure you want to delete this agent?")) return;

    try {
      await deleteAgent({ agentId });
      toast.success("Agent deleted by Antigravity");
      fetchAgents(); // Refresh list
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete agent");
    }
  }

  return (
    <div className="w-full mt-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5">
        {agentList.map((agent) => (
          <div
            key={agent.agentId}
            className="p-4 border rounded-2xl shadow-sm flex flex-col justify-between bg-white hover:shadow-md transition"
          >
            <Link
              href={`/agent-builder/${agent.agentId}`}
              className="block group mb-3 p-2 rounded-xl transition hover:bg-gray-50"
            >
              <GitBranchPlus className="bg-yellow-100 p-2 rounded-md h-9 w-9" />
              <h2 className="mt-3 font-semibold group-hover:text-primary transition">
                {agent.name}
              </h2>

              <p className="text-xs text-gray-400 mt-1">
                Last Updated:{" "}
                {isClient
                  ? moment(agent._creationTime).fromNow()
                  : ""}
              </p>
            </Link>

            <div className="flex justify-between items-center pt-2 border-t mt-2">
              <Button
                variant="ghost"
                size="icon"
                className="text-red-500 hover:text-red-600 hover:bg-red-50"
                onClick={() => handleDelete(agent.agentId)}
              >
                <Trash className="h-4 w-4" />
              </Button>
              <Link href={`/agent-builder/${agent.agentId}/preview`}>
                <Button variant="outline" size="sm">
                  <Eye className="h-4 w-4 mr-2" /> Preview
                </Button>
              </Link>
            </div>
          </div>
        ))}

        {agentList.length === 0 && (
          <div className="col-span-full text-center text-gray-500 py-10">
            No agents found. Create your first AI Agent!
          </div>
        )}
      </div>
    </div>
  );
}
