import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function NoteForm({
  onSubmit,
  editingNote = null,
  onCancelEdit,
  submitting = false,
}) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [localError, setLocalError] = useState("");

  useEffect(() => {
    if (editingNote) {
      setTitle(editingNote.title || "");
      setContent(editingNote.content || "");
      setLocalError("");
    } else {
      setTitle("");
      setContent("");
      setLocalError("");
    }
  }, [editingNote]);

  async function handleFormSubmit(e) {
    e.preventDefault();
    setLocalError("");

    const trimmedTitle = title.trim();
    const trimmedContent = content.trim();

    if (!trimmedTitle || !trimmedContent) {
      setLocalError("Please enter both a note title and note details.");
      return;
    }

    try {
      await onSubmit({ title: trimmedTitle, content: trimmedContent });
      if (!editingNote) {
        setTitle("");
        setContent("");
      }
    } catch (err) {
      setLocalError(err.message || "Could not save note.");
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          {editingNote ? "Edit Personal Note" : "Create a New Note"}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleFormSubmit} className="space-y-4">
          {localError && (
            <p className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-800">
              {localError}
            </p>
          )}

          <div className="space-y-1.5">
            <Label htmlFor="note-title">Title</Label>
            <Input
              id="note-title"
              placeholder="e.g., CSE-2340 Lab Notes — Firestore Rules"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={160}
              disabled={submitting}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="note-content">Content</Label>
            <textarea
              id="note-content"
              rows={4}
              placeholder="Write your study note, lecture summary, or task reminder..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              maxLength={5000}
              disabled={submitting}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20 disabled:cursor-not-allowed disabled:bg-slate-100"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button type="submit" disabled={submitting}>
              {submitting
                ? "Saving..."
                : editingNote
                ? "Update Note"
                : "Add Note"}
            </Button>

            {editingNote && (
              <Button
                type="button"
                variant="outline"
                onClick={onCancelEdit}
                disabled={submitting}
              >
                Cancel
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
