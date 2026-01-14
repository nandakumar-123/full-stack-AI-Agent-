import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";

type ApiSettingsProps = {
  node: any;
  updateFormData: (data: any) => void;
};

type ApiFormData = {
  name: string;
  method: "GET" | "POST";
  url: string;
  apiKey: string;
  includeApiKey: boolean;
  bodyParams: string;
};

export default function ApiSettings({ node, updateFormData }: ApiSettingsProps) {
  const [formData, setFormData] = useState<ApiFormData>({
    name: "",
    method: "GET",
    url: "",
    apiKey: "",
    includeApiKey: true,
    bodyParams: "",
  });

  /** Load node settings when node changes */
  useEffect(() => {
    if (node?.data?.settings) {
      setFormData((prev) => ({
        ...prev,
        ...node.data.settings,
      }));
    }
  }, [node]);

  /** Update field values */
  const handleChange = (key: keyof ApiFormData, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  /** Save API settings */
  const onSave = () => {
    updateFormData(formData);
    toast.success("API Settings Saved!");
  };

  return (
    <div>
      {/* Title */}
      <h2 className="font-bold">{node?.data?.label || "API Node"}</h2>
      <p className="text-gray-500 mt-1">Configure API request details</p>

      {/* Name */}
      <div className="mt-3 space-y-2">
        <Label>Name</Label>
        <Input
          placeholder="API Step Name"
          value={formData.name}
          onChange={(e) => handleChange("name", e.target.value)}
        />
      </div>

      {/* Method */}
      <div className="mt-3 space-y-2">
        <Label>Method</Label>
        <Input
          placeholder="GET or POST"
          value={formData.method}
          onChange={(e) =>
            handleChange("method", e.target.value.toUpperCase() as "GET" | "POST")
          }
        />
      </div>

      {/* URL */}
      <div className="mt-3 space-y-2">
        <Label>API URL</Label>
        <Input
          placeholder="https://api.example.com/data"
          value={formData.url}
          onChange={(e) => handleChange("url", e.target.value)}
        />
      </div>

      {/* API Key */}
      <div className="mt-3 space-y-2">
        <Label>API Key</Label>
        <Input
          placeholder="Enter API Key"
          value={formData.apiKey}
          onChange={(e) => handleChange("apiKey", e.target.value)}
        />
      </div>

      {/* Body Params */}
      <div className="mt-3 space-y-2">
        <Label>Body Params (JSON)</Label>
        <Textarea
          placeholder='{"param": "value"}'
          value={formData.bodyParams}
          onChange={(e) => handleChange("bodyParams", e.target.value)}
        />
      </div>

      {/* Save Button */}
      <Button className="w-full mt-5" onClick={onSave}>
        Save
      </Button>
    </div>
  );
}
