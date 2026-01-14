import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";

type UserApprovalSettingsProps = {
  node: any;
  updateFormData: (data: any) => void;
};

type UserApprovalFormData = {
  name: string;
  message: string;
};

export default function UserApprovalSettings({
  node,
  updateFormData,
}: UserApprovalSettingsProps) {
  const [formData, setFormData] = useState<UserApprovalFormData>({
    name: "",
    message: "",
  });

  /** Load node settings on selection */
  useEffect(() => {
    if (node?.data?.settings) {
      setFormData({
        name: node.data.settings.name || "",
        message: node.data.settings.message || "",
      });
    }
  }, [node]);

  /** Save */
  const onSave = () => {
    updateFormData(formData);
    toast.success("User Approval Updated!");
  };

  return (
    <div>
      <h2 className="font-bold">User Approval</h2>
      <p className="text-gray-500 mt-1">
        Pause workflow and wait for human approval
      </p>

      {/* Name */}
      <div className="mt-3 space-y-2">
        <Label>Name</Label>
        <Input
          placeholder="Approval Step Name"
          value={formData.name}
          onChange={(e) =>
            setFormData((prev) => ({
              ...prev,
              name: e.target.value,
            }))
          }
        />
      </div>

      {/* Message */}
      <div className="mt-3 space-y-2">
        <Label>Message</Label>
        <Textarea
          placeholder="Message to show to the user"
          value={formData.message}
          onChange={(e) =>
            setFormData((prev) => ({
              ...prev,
              message: e.target.value,
            }))
          }
        />
      </div>

      <Button className="w-full mt-5" onClick={onSave}>
        Save
      </Button>
    </div>
  );
}
