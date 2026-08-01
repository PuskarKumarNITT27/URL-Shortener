import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

import { Trash2 } from "lucide-react";
import { useUrlStore } from "@/store/useUrlStore";

const DeleteUrlDialog = ({ url }) => {
  const deleteUrl = useUrlStore((state) => state.deleteUrl);
  const isDeleting = useUrlStore((state) => state.isDeleting);

  const handleDelete = async () => {
    await deleteUrl(url._id);
  };

  return (
    <AlertDialog>
      {/* Delete trigger */}
      <AlertDialogTrigger
        className="inline-flex size-9 items-center justify-center rounded-md transition-colors hover:bg-accent hover:text-accent-foreground"
        title="Delete URL"
        aria-label="Delete URL"
      >
        <Trash2 size={16} />
      </AlertDialogTrigger>

      {/* Confirmation dialog */}
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            Delete this URL?
          </AlertDialogTitle>

          <AlertDialogDescription>
            This action cannot be undone. The short URL will stop working.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel disabled={isDeleting}>
            Cancel
          </AlertDialogCancel>

          <AlertDialogAction
            onClick={handleDelete}
            disabled={isDeleting}
          >
            {isDeleting ? "Deleting..." : "Delete"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default DeleteUrlDialog;
