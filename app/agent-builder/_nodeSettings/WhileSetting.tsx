import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";

type WhileSettingsProps = {
  node: any;
  updateFormData: (data: any) => void;
};

type WhileFormData = {
  whileCondition: string;
};

export default function WhileSetting({
  node,
  updateFormData,
}: WhileSettingsProps) {
  const [formData, setFormData] = useState<WhileFormData>({
    whileCondition: "",
  });

  /** Load data when node changes */
  useEffect(() => {
    if (node?.data?.settings) {
      setFormData({
        whileCondition: node.data.settings.whileCondition || "",
      });
    }
  }, [node]);

  /** Save */
  const onSave = () => {
    updateFormData(formData);
    toast.success("While Node Updated!");
  };

  return (
    <div>
      <h2 className="font-bold">While Loop</h2>
      <p className="text-gray-500 mt-1">
        Enter the loop condition for this step
      </p>

      <div className="mt-3 space-y-2">
        <Label>Condition</Label>
        <Input
          placeholder="count &lt; 10"
          value={formData.whileCondition}
          onChange={(e) =>
            setFormData({ whileCondition: e.target.value })
          }
        />
      </div>

      <Button className="w-full mt-5" onClick={onSave}>
        Save
      </Button>
    </div>
  );
}
