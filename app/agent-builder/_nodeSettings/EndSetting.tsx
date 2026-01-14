import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";

type EndSettingProps = {
  node: any;
  updateFormData: (data: any) => void;
};

type EndFormData = {
  schema: string;
};

export default function EndSetting({ node, updateFormData }: EndSettingProps) {
  const [formData, setFormData] = useState<EndFormData>({
    schema: "",
  });

  /** Load saved data when node changes */
  useEffect(() => {
    if (node?.data?.settings) {
      setFormData({
        schema: node.data.settings.schema || "",
      });
    }
  }, [node]);

  /** Save output schema */
  const onSave = () => {
    updateFormData(formData);
    toast.success("Workflow Output Updated!");
  };

  return (
    <div>
      <h2 className="font-bold">End</h2>
      <p className="text-gray-500 mt-1">
        Define the final output format of your workflow
      </p>

      <div className="mt-3 space-y-2">
        <Label>Output Schema (JSON)</Label>
        <Textarea
          placeholder='{ "summary": "string", "result": number }'
          value={formData.schema}
          onChange={(e) =>
            setFormData({
              schema: e.target.value,
            })
          }
        />
      </div>

      <Button className="w-full mt-5" onClick={onSave}>
        Save
      </Button>
    </div>
  );
}
