import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";

type IfElseSettingsProps = {
  node: any;
  updateFormData: (data: any) => void;
};

type IfElseFormData = {
  ifCondition: string;
};

export default function IfElseSettings({
  node,
  updateFormData,
}: IfElseSettingsProps) {
  const [formData, setFormData] = useState<IfElseFormData>({
    ifCondition: "",
  });

  /** Load existing data when switching nodes */
  useEffect(() => {
    if (node?.data?.settings) {
      setFormData({
        ifCondition: node.data.settings.ifCondition || "",
      });
    }
  }, [node]);

  /** Save */
  const onSave = () => {
    updateFormData(formData);
    toast.success("IF/ELSE Updated!");
  };

  return (
    <div>
      <h2 className="font-bold">If / Else</h2>
      <p className="text-gray-500 mt-1">Create a branching condition</p>

      {/* IF Condition */}
      <div className="mt-3 space-y-2">
        <Label>If Condition</Label>
        <Input
          placeholder="e.g. userEmail == null"
          value={formData.ifCondition}
          onChange={(e) =>
            setFormData({ ifCondition: e.target.value })
          }
        />
      </div>

      {/* Save Button */}
      <Button className="w-full mt-5" onClick={onSave}>
        Save
      </Button>
    </div>
  );
}
