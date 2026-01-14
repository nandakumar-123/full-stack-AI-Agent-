"use client";

import React, { useEffect, useState, useRef } from "react";
import { useConvex } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useParams } from "next/navigation";
import Header from "../../_components/Header";

import {
  ReactFlow,
  Controls,
  MiniMap,
} from "@xyflow/react";

import "@xyflow/react/dist/style.css";

// Custom Nodes
import StartNode from "../../_customNodes/StartNode";
import AgentNode from "../../_customNodes/AgentNode";
import EndNode from "../../_customNodes/EndNode";
import IfElseNode from "../../_customNodes/ifElseNode";
import WhileNode from "../../_customNodes/WhileNode";
import UserApprovalNode from "../../_customNodes/UserApprovalNode";
import ApiNode from "../../_customNodes/ApiNode";

// Gemini API
// Gemini API

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Code } from "lucide-react";
import { generateCodeFromAgent } from "@/lib/codeGenerator";
import { toast } from "sonner";



const nodeTypes = {
  StartNode,
  AgentNode,
  EndNode,
  IfElseNode,
  WhileNode,
  UserApprovalNode,
  ApiNode,
};

export default function PreviewAgent() {
  const { agentId } = useParams();
  const convex = useConvex();

  const [agentDetail, setAgentDetail] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Chat states
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);

  const chatEndRef = useRef<any>(null);

  useEffect(() => {
    if (!agentId) return;

    async function load() {
      try {
        const result = await convex.query(api.agent.GetAgentById, {
          agentId: agentId as string,
        });
        setAgentDetail(result);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [agentId, convex]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, sending]);

  /** Gemini Chat Function (Server Proxy) */
  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    setSending(true);

    try {

      // Find the first Agent Node to get settings
      const agentNode = agentDetail.nodes.find((n: any) => n.type === 'AgentNode');
      const instruction = agentNode?.data?.settings?.instruction || "You are a helpful AI.";
      const modelName = agentNode?.data?.settings?.model || "gemini-1.5-flash";

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: input,
          systemInstruction: instruction,
          modelName: modelName
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "API Error");
      }

      const botMsg = { sender: "bot", text: data.result || "No response" };
      setMessages((prev) => [...prev, botMsg]);

    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "Error: Unable to connect to Gemini API. Check API Key." },
      ]);
      console.error(err);
    }

    setInput("");
    setSending(false);
  };

  // Code Export State
  const [showCode, setShowCode] = useState(false);
  const [generatedCode, setGeneratedCode] = useState("");

  const handleExport = () => {
    console.log("Export button clicked");
    console.log("Agent Detail:", agentDetail);
    const code = generateCodeFromAgent(agentDetail);
    console.log("Generated Code:", code);
    setGeneratedCode(code);
    setShowCode(true);
  };

  if (loading) return <div className="p-10">Loading Preview...</div>;
  if (!agentDetail) return <div className="p-10 text-red-500">Agent Not Found</div>;

  return (
    <div className="w-full">
      <Header previewHeader={true} agentDetail={agentDetail}>
        <Button variant="outline" size="sm" onClick={handleExport} className="gap-2">
          <Code className="h-4 w-4" /> Export Code
        </Button>
      </Header>

      <div className="grid grid-cols-4 h-[90vh]">

        {/* LEFT SIDE — AGENT PREVIEW */}
        <div className="col-span-3 border-r p-2">
          <ReactFlow
            nodes={agentDetail.nodes || []}
            edges={agentDetail.edges || []}
            nodeTypes={nodeTypes}
            fitView
            nodesDraggable={false}
            elementsSelectable={false}
            connectOnClick={false}
            zoomOnScroll={true}
            zoomOnPinch={true}
            panOnDrag={true}
          >
            <MiniMap />
            <Controls showInteractive={false} />
          </ReactFlow>
        </div>

        {/* RIGHT SIDE — CHAT */}
        <div className="col-span-1 p-4 flex flex-col bg-white">
          <h2 className="text-lg font-semibold mb-3">Preview Chat</h2>

          <div className="flex-1 overflow-y-auto border rounded-lg p-3 space-y-2 bg-gray-50">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`p-2 rounded-xl text-sm ${msg.sender === "user" ? "bg-blue-100 self-end" : "bg-gray-200"
                  }`}
              >
                {msg.text}
              </div>
            ))}

            {sending && (
              <div className="flex justify-center">
                <div className="animate-spin border-4 border-gray-400 border-t-transparent rounded-full h-6 w-6" />
              </div>
            )}

            <div ref={chatEndRef}></div>
          </div>

          {/* INPUT */}
          <div className="mt-3 flex gap-2">
            <input
              className="border rounded-lg px-3 py-2 w-full"
              placeholder="Ask anything..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button
              className="bg-black text-white px-4 py-2 rounded-lg"
              onClick={sendMessage}
              disabled={sending}
            >
              Send
            </button>
          </div>
        </div>
      </div>

      {/* CODE EXPORT DIALOG */}
      <Dialog open={showCode} onOpenChange={setShowCode}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Generated Workflow Code</DialogTitle>
            <DialogDescription>
              Copy and run this Python script to execute your agent workflow.
            </DialogDescription>
          </DialogHeader>
          <div className="bg-slate-950 text-slate-50 p-4 rounded-lg overflow-x-auto">
            <pre className="text-xs font-mono whitespace-pre-wrap">
              {generatedCode}
            </pre>
          </div>
          <div className="flex justify-end">
            <Button onClick={() => { navigator.clipboard.writeText(generatedCode); toast.success("Copied to clipboard!"); }}>
              Copy Code
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
