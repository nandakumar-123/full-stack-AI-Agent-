"use client";

import React, { useContext, useState } from "react";
import { Button } from "@/components/ui/button";
import { Loader2, Plus } from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";

import { v4 as uuidv4 } from "uuid";
import { useRouter } from "next/navigation";
import { UserDetailsContext } from "@/context/UserDetailContext";

export default function CreateAgentSection() {
  const [openDialog, setOpenDialog] = useState(false);
  const [agentName, setAgentName] = useState("");
  const [loader, setLoader] = useState(false);

  const CreateAgentMutation = useMutation(api.agent.CreateAgent);
  const { userDetail } = useContext(UserDetailsContext);
  const router = useRouter();

  const handleCreateAgent = async () => {
    if (!agentName.trim()) {
      alert("Please enter Agent Name");
      return;
    }

    if (!userDetail?._id) {
      alert("User not logged in");
      return;
    }

    try {
      setLoader(true);

      const agentId = uuidv4();

      await CreateAgentMutation({
        agentId,
        name: agentName,
        userId: userDetail._id,
      });

      setLoader(false);
      setOpenDialog(false);

      router.push("/agent-builder/" + agentId);
    } catch (error) {
      console.error("Error creating agent:", error);
      setLoader(false);
      alert("Failed to create agent. Try again.");
    }
  };

  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-700 px-6 py-12 text-center text-white shadow-xl sm:px-12 md:py-16 w-full">
      <div className="relative z-10 mx-auto w-full">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          Build Intelligent Agents
        </h2>
        <p className="mt-4 text-lg text-blue-100">
          Create custom AI workflows that connect your favorite tools.
          Start from scratch or pick a template.
        </p>

        <Dialog open={openDialog} onOpenChange={setOpenDialog}>
          <DialogTrigger asChild>
            <Button size="lg" className="mt-8 bg-white text-blue-600 hover:bg-blue-50 border-none">
              <Plus className="mr-2 h-5 w-5" /> Create New Agent
            </Button>
          </DialogTrigger>

          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Create a New Agent</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Input
                  placeholder="e.g., Customer Support Bot"
                  value={agentName}
                  onChange={(e) => setAgentName(e.target.value)}
                  className="text-lg"
                />
                <p className="text-xs text-muted-foreground">Give your agent a descriptive name.</p>
              </div>
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <Button disabled={loader} onClick={handleCreateAgent}>
                {loader ? <Loader2 className="animate-spin mr-2 h-4 w-4" /> : null}
                Create Agent
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
