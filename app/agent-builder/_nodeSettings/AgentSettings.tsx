import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import React, { useState, useEffect } from "react";

import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

type AgentSettingsProps = {
  node: any;
  updateFormData: (data: any) => void;
};

type AgentFormData = {
  name: string;
  instruction: string;
  includeHistory: boolean;
  model: string;
  output: "text" | "json";
  schema: string;
};

function AgentSettings({ node, updateFormData }: AgentSettingsProps) {
  const [formData, setFormData] = useState<AgentFormData>({
    name: "",
    instruction: "",
    includeHistory: true,
    model: "gemini-flash-1.5", // default model value
    output: "text",
    schema: "",
  });

  // Load existing settings when node is selected
  useEffect(() => {
    if (node?.data?.settings) {
      setFormData((prev) => ({
        ...prev,
        ...node.data.settings,
      }));
    }
  }, [node]);

  const handleChange = (key: keyof AgentFormData, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const onSave = () => {
    updateFormData(formData);
    toast.success("Settings Saved!");
  };

  return (
    <div className="w-full">
      <h2 className="font-bold">Agent</h2>

      {/* Name */}
      <div className="mt-3 space-y-1">
        <Label>Name</Label>
        <Input
          value={formData.name}
          onChange={(e) => handleChange("name", e.target.value)}
          placeholder="Agent Name"
        />
      </div>

      {/* Instruction */}
      <div className="mt-3 space-y-1">
        <Label>Instruction</Label>
        <Textarea
          value={formData.instruction}
          onChange={(e) => handleChange("instruction", e.target.value)}
          placeholder="Instruction for the agent"
        />
      </div>

      {/* Include Chat History */}
      <div className="mt-3 flex justify-between items-center">
        <Label>Include Chat History</Label>
        <Switch
          checked={formData.includeHistory}
          onCheckedChange={(checked) =>
            handleChange("includeHistory", checked)
          }
        />
      </div>

      {/* Model Select */}
      <div className="mt-3 flex justify-between items-center">
        <Label>Model</Label>

        <Select
          value={formData.model}
          onValueChange={(v) => handleChange("model", v)}
        >
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Select model" />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="gemini-flash-1.5">Gemini Flash 1.5</SelectItem>
            <SelectItem value="gemini-pro-1.5">Gemini Pro 1.5</SelectItem>
            <SelectItem value="gemini-pro-2.0">Gemini Pro 2.0</SelectItem>
            <SelectItem value="gpt-4o">GPT-4o</SelectItem>
            <SelectItem value="gpt-4-turbo">GPT-4 Turbo</SelectItem>
            <SelectItem value="claude-3-5-sonnet">Claude 3.5 Sonnet</SelectItem>
            <SelectItem value="llama-3-70b">Llama 3 70b</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Output Format */}
      <div className="mt-3">
        <Label>Output Format</Label>

        <Tabs
          value={formData.output}
          onValueChange={(v) =>
            handleChange("output", v as AgentFormData["output"])
          }
        >
          <TabsList className="grid grid-cols-2 w-full">
            <TabsTrigger value="text">Text</TabsTrigger>
            <TabsTrigger value="json">JSON</TabsTrigger>
          </TabsList>

          <TabsContent value="text">
            <p className="text-sm text-gray-500">
              The agent will return plain text responses.
            </p>
          </TabsContent>

          <TabsContent value="json">
            <Label>Enter JSON Schema</Label>
            <Textarea
              value={formData.schema}
              onChange={(e) => handleChange("schema", e.target.value)}
              placeholder='{ "title": "string" }'
              className="mt-2"
            />
          </TabsContent>
        </Tabs>
      </div>

      {/* Save Button */}
      <Button className="w-full mt-5" onClick={onSave}>
        Save
      </Button>
    </div>
  );
}

export default AgentSettings;
