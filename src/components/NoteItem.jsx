import { Pencil, Trash2, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { formatTimestamp } from "@/lib/utils";

export function NoteItem({ note, onEdit, onDelete, busyId }) {
  const isBusy = busyId === note.id;

  return (
    <Card className="flex flex-col justify-between">
      <div>
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-2">
            <CardTitle className="break-words text-base">{note.title}</CardTitle>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <Clock className="h-3.5 w-3.5 shrink-0" />
            <span>{formatTimestamp(note.createdAt)}</span>
          </div>
        </CardHeader>
        <CardContent className="pb-4">
          <p className="whitespace-pre-line break-words text-sm leading-relaxed text-slate-700">
            {note.content}
          </p>
        </CardContent>
      </div>

      <CardFooter className="justify-end gap-2 border-t border-slate-100 pt-3">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onEdit(note)}
          disabled={isBusy}
        >
          <Pencil className="h-3.5 w-3.5" />
          Edit
        </Button>
        <Button
          variant="destructive"
          size="sm"
          onClick={() => onDelete(note.id)}
          disabled={isBusy}
        >
          <Trash2 className="h-3.5 w-3.5" />
          {isBusy ? "Deleting..." : "Delete"}
        </Button>
      </CardFooter>
    </Card>
  );
}
