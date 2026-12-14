import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Clock, FileText, ShieldCheck } from "lucide-react";
import { PageHeading } from "@/components/PageHeading";
import { SummaryCard } from "@/components/SummaryCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert } from "@/components/ui/alert";
import { useAuth } from "@/context/AuthContext";
import { fetchUserNotes } from "@/services/notesService";
import { formatTimestamp } from "@/lib/utils";

export function Dashboard() {
  const { user } = useAuth();
  const [notes, setNotes] = useState([]);
  const [loadingNotes, setLoadingNotes] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    async function loadOverview() {
      if (!user?.uid) return;
      setLoadingNotes(true);
      setError("");
      try {
        const items = await fetchUserNotes(user.uid);
        if (active) setNotes(items);
      } catch (err) {
        if (active) setError(err.message || "Failed to load notes summary.");
      } finally {
        if (active) setLoadingNotes(false);
      }
    }
    loadOverview();
    return () => {
      active = false;
    };
  }, [user?.uid]);

  const latestNote = notes[0] || null;

  return (
    <div>
      <PageHeading
        title="Workspace Dashboard"
        subtitle={`Welcome back, ${user?.email}. Your notes are synced privately to your institutional account.`}
        actions={
          <Link to="/notes">
            <Button>
              Manage Notes
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        }
      />

      {error && (
        <Alert variant="error" className="mb-6">
          {error}
        </Alert>
      )}

      <div className="grid gap-4 sm:grid-cols-3">
        <SummaryCard
          label="Total Notes"
          value={loadingNotes ? "..." : notes.length}
          helperText="Stored in your private Firestore collection"
          icon={FileText}
        />
        <SummaryCard
          label="Account Status"
          value="Verified"
          helperText={user?.email || ""}
          icon={ShieldCheck}
        />
        <SummaryCard
          label="Latest Update"
          value={
            loadingNotes
              ? "..."
              : latestNote
              ? formatTimestamp(latestNote.createdAt)
              : "No notes yet"
          }
          helperText={latestNote ? latestNote.title : "Create your first note"}
          icon={Clock}
        />
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Recent Notes Preview</CardTitle>
        </CardHeader>
        <CardContent>
          {loadingNotes ? (
            <p className="text-sm text-slate-500">Loading your notes...</p>
          ) : notes.length === 0 ? (
            <div className="flex flex-col items-start justify-between gap-4 rounded-lg border border-dashed border-slate-300 p-5 sm:flex-row sm:items-center">
              <div>
                <p className="text-sm font-medium text-slate-800">
                  You haven&apos;t created any notes yet.
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  Head to My Notes to record lecture takeaways or lab reminders.
                </p>
              </div>
              <Link to="/notes">
                <Button size="sm">Create First Note</Button>
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {notes.slice(0, 3).map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col justify-between gap-1 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {item.title}
                    </p>
                    <p className="line-clamp-1 text-xs text-slate-600">
                      {item.content}
                    </p>
                  </div>
                  <span className="shrink-0 text-xs text-slate-400">
                    {formatTimestamp(item.createdAt)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
