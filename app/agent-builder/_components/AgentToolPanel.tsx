"use client";

import { WorkflowContext } from "@/context/WorkflowContext";
import {
  Merge,
  MousePointer,
  Repeat,
  Square,
  ThumbsUp,
  Webhook,
  PlayIcon,
} from "lucide-react";
import React, { useContext } from "react";

const AGENT_TOOLS = [
  {
    name: "Start",
    icon: PlayIcon,
    bgColor: "#FFF7CC",
    id: "start",
    type: "StartNode",
  },
  {
    name: "Agent",
    icon: MousePointer,
    bgColor: "#CDF7E3",
    id: "agent",
    type: "AgentNode",
  },
  {
    name: "End",
    icon: Square,
    bgColor: "#FFE3E3",
    id: "end",
    type: "EndNode",
  },
  {
    name: "If / Else",
    icon: Merge,
    bgColor: "#FFF3CD",
    id: "ifElse",
    type: "IfElseNode",
  },
  {
    name: "While",
    icon: Repeat,
    bgColor: "#E3F2FD",
    id: "WhileNode",
    type: "WhileNode",
  },
  {
    name: "User Approval",
    icon: ThumbsUp,
    bgColor: "#EADCF8",
    id: "approval",
    type: "UserApprovalNode",
  },
  {
    name: "API / Webhook",
    icon: Webhook,
    bgColor: "#D1F0FF",
    id: "api",
    type: "ApiNode",
  },
  {
    name: "Web Search",
    icon: MousePointer,
    bgColor: "#FFD1D1", // Red-ish
    id: "search",
    type: "AgentNode",
  },
  {
    name: "Database Query",
    icon: Square,
    bgColor: "#E0E0E0", // Gray
    id: "db",
    type: "ApiNode",
  },
  {
    name: "Send Email",
    icon: Webhook,
    bgColor: "#FFE4C2", // Orange
    id: "email",
    type: "ApiNode",
  },
  {
    name: "Slack Message",
    icon: Webhook,
    bgColor: "#36C5F0", // Slack Blue
    id: "slack",
    type: "ApiNode",
  },
  {
    name: "Discord Webhook",
    icon: Webhook,
    bgColor: "#5865F2", // Discord Blurple
    id: "discord",
    type: "ApiNode",
  },
  {
    name: "Google Sheets",
    icon: Square,
    bgColor: "#0F9D58", // Sheets Green
    id: "gsheets",
    type: "ApiNode",
  },
  {
    name: "Notion API",
    icon: Square,
    bgColor: "#F7F7F7", // White/Gray
    id: "notion",
    type: "ApiNode",
  },
  {
    name: "Github Issue",
    icon: Webhook,
    bgColor: "#181717", // Github Black
    id: "github",
    type: "ApiNode",
  },
  {
    name: "Jira Ticket",
    icon: Square,
    bgColor: "#0052CC", // Jira Blue
    id: "jira",
    type: "ApiNode",
  },
  {
    name: "Trello Card",
    icon: Square,
    bgColor: "#0079BF", // Trello Blue
    id: "trello",
    type: "ApiNode",
  },
  {
    name: "Stripe Payment",
    icon: Webhook,
    bgColor: "#635BFF", // Stripe Blurple
    id: "stripe",
    type: "ApiNode",
  },
  {
    name: "SMS (Twilio)",
    icon: Webhook,
    bgColor: "#F22F46", // Twilio Red
    id: "twilio",
    type: "ApiNode",
  },
  {
    name: "Voice Synthesis",
    icon: MousePointer,
    bgColor: "#FFC2E2", // Pink
    id: "voice",
    type: "AgentNode",
  },
  {
    name: "Image Gen (DALL-E)",
    icon: MousePointer,
    bgColor: "#FF8C00", // Dark Orange
    id: "dalle",
    type: "AgentNode",
  },
  {
    name: "PDF Reader",
    icon: Square,
    bgColor: "#FF0000", // Red
    id: "pdf",
    type: "ApiNode",
  },
  {
    name: "Code Interpreter",
    icon: MousePointer,
    bgColor: "#F0E68C", // Khaki
    id: "code",
    type: "AgentNode",
  },
  {
    name: "Data Scraper",
    icon: Webhook,
    bgColor: "#00CED1", // Dark Turquoise
    id: "scraper",
    type: "ApiNode",
  },
  {
    name: "Sentiment Analysis",
    icon: MousePointer,
    bgColor: "#9370DB", // Medium Purple
    id: "sentiment",
    type: "AgentNode",
  },
  {
    name: "Translation",
    icon: MousePointer,
    bgColor: "#87CEEB", // Sky Blue
    id: "translate",
    type: "AgentNode",
  },
  {
    name: "File Upload",
    icon: Square,
    bgColor: "#B0C4DE", // Light Steel Blue
    id: "upload",
    type: "ApiNode",
  },
  {
    name: "Wait / Delay",
    icon: Repeat,
    bgColor: "#D3D3D3", // Light Gray
    id: "delay",
    type: "WhileNode",
  },
  {
    name: "Calculator",
    icon: Square,
    bgColor: "#FFD700", // Gold
    id: "calc",
    type: "ApiNode",
  },
];

export default function AgentToolPanel() {
  const workflow = useContext(WorkflowContext);

  if (!workflow) return null;

  const { setAddedNodes } = workflow;

  const handleAddNode = (tool: any) => {
    const newNode = {
      id: `${tool.id}-${crypto.randomUUID()}`,
      type: tool.type,
      position: { x: 0, y: 100 },
      data: {
        label: tool.name,
        bgColor: tool.bgColor,
        id: tool.id,
        type: tool.type,
        settings: {},
      },
    };

    setAddedNodes((prev: any[]) => [...prev, newNode]);
  };

  return (
    <div className="bg-white p-5 rounded-2xl shadow w-[200px]">
      <h2 className="font-semibold mb-4 text-gray-700">AI Agent Tools</h2>

      {AGENT_TOOLS.map((tool, index) => (
        <div
          key={index}
          className="flex items-center gap-2 mb-3 cursor-pointer hover:bg-gray-100 p-2 rounded-xl transition"
          onClick={() => handleAddNode(tool)}
        >
          <tool.icon
            className="p-2 rounded-lg h-8 w-8"
            style={{ backgroundColor: tool.bgColor }}
          />
          <span className="text-sm font-medium text-gray-700">
            {tool.name}
          </span>
        </div>
      ))}
    </div>
  );
}
