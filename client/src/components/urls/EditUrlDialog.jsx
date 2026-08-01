import { useState } from "react";
import { Pencil } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { useUrlStore } from "@/store/useUrlStore";

const EditUrlDialog = ({ url }) => {
  const [open, setOpen] = useState(false);
  const [originalUrl, setOriginalUrl] = useState(url.originalUrl);

  const updateUrl = useUrlStore((state) => state.updateUrl);
  const isUpdating = useUrlStore((state) => state.isUpdating);

  const handleUpdate = async () => {
    if (!originalUrl.trim()) return;

    const success = await updateUrl(url._id, {
      originalUrl: originalUrl.trim(),
    });

    if (success) {
      setOpen(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {/* Edit button */}
      <DialogTrigger
        className="inline-flex size-9 items-center justify-center rounded-md transition-colors hover:bg-accent hover:text-accent-foreground"
        title="Edit URL"
        aria-label="Edit URL"
      >
        <Pencil size={16} />
      </DialogTrigger>

      {/* Dialog */}
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit URL</DialogTitle>

          <DialogDescription>
            Change the destination of this short URL.
          </DialogDescription>
        </DialogHeader>

        <Input
          value={originalUrl}
          onChange={(e) => setOriginalUrl(e.target.value)}
          placeholder="https://example.com"
          disabled={isUpdating}
        />

        <DialogFooter>
          <Button
            onClick={handleUpdate}
            disabled={isUpdating || !originalUrl.trim()}
          >
            {isUpdating ? "Saving..." : "Save changes"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default EditUrlDialog;
