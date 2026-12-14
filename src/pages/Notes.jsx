import { useEffect, useState } from "react";
import { PageHeading } from "@/components/PageHeading";
import { NoteForm } from "@/components/NoteForm";
import { NoteItem } from "@/components/NoteItem";
import { Alert } from "@/components/ui/alert";
import { useAuth } from "@/context/AuthContext";
import {
  createUserNote,
  deleteUserNote,
  fetchUserNotes,
  updateUserNote,
} from "@/services/notesService";

export function Notes() {
  const { user } = useAuth();
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [busyNoteId, setBusyNoteId] = useState(null);
  const [editingNote, setEditingNote] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");
  const [statusMsg, setStatusMsg] = useState("");

  async function loadNotes() {
    if (!user?.uid) return;
    setLoading(true);
    setErrorMsg("");
    try {
      const data = await fetchUserNotes(user.uid);
      setNotes(data);
    } catch (err) {
      setErrorMsg(err.message || "Could not load your notes.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadNotes();
  }, [user?.uid]);

  async function handleSaveNote(payload) {
    setErrorMsg("");
    setStatusMsg("");
    setSubmitting(true);
    try {
      if (editingNote) {
        await updateUserNote(editingNote.id, user.uid, payload);
        setEditingNote(null);
        setStatusMsg("Note updated.");
      } else {
        await createUserNote(user.uid, payload);
        setStatusMsg("Note added to your workspace.");
      }
      await loadNotes();
    } catch (err) {
      setErrorMsg(err.message || "Failed to save note.");
      throw err;
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDeleteNote(noteId) {
    setErrorMsg("");
    setStatusMsg("");
    setBusyNoteId(noteId);
    try {
      await deleteUserNote(noteId, user.uid);
      if (editingNote?.id === noteId) {
        setEditingNote(null);
      }
      setNotes((prev) => prev.filter((item) => item.id !== noteId));
      setStatusMsg("Note deleted.");
    } catch (err) {
      setErrorMsg(err.message || "Failed to delete note.");
    } finally {
      setBusyNoteId(null);
    }
  }

  return (
    <div>
      <PageHeading
        title="My Notes"
        subtitle="Create, edit, and organize personal notes linked strictly to your institutional account."
      />

      {errorMsg && (
        <Alert variant="error" className="mb-4">
          {errorMsg}
        </Alert>
      )}
      {statusMsg && (
        <Alert variant="success" className="mb-4">
          {statusMsg}
        </Alert>
      )}

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <NoteForm
            onSubmit={handleSaveNote}
            editingNote={editingNote}
            onCancelEdit={() => setEditingNote(null)}
            submitting={submitting}
          />
        </div>

        <div className="lg:col-span-7">
          {loading ? (
            <p className="text-sm text-slate-500">Loading your notes...</p>
          ) : notes.length === 0 ? (
            <Alert variant="info">
              No personal notes found yet. Use the form to add your first note.
            </Alert>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {notes.map((note) => (
                <NoteItem
                  key={note.id}
                  note={note}
                  onEdit={(item) => {
                    setEditingNote(item);
                    setStatusMsg("");
                  }}
                  onDelete={handleDeleteNote}
                  busyId={busyNoteId}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
