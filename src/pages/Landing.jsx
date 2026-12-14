import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Lock, StickyNote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/context/AuthContext";

export function Landing() {
  const { isAuthorizedCampusUser } = useAuth();

  return (
    <div className="space-y-10">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
        <div className="max-w-2xl space-y-4">
          <span className="inline-flex items-center rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800 ring-1 ring-inset ring-teal-200">
            IIUC · CSE-2340 Campus Portal
          </span>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            A calm, private workspace for your campus notes.
          </h1>
          <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
            Sign in with your verified <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs font-semibold text-slate-800">.ac.bd</code> institutional email (such as{" "}
            <span className="font-medium text-slate-800">student@iiuc.ac.bd</span>) to create, edit, and organize personal study notes stored securely in Cloud Firestore.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {isAuthorizedCampusUser ? (
              <>
                <Link to="/dashboard">
                  <Button size="lg">
                    Open Dashboard
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link to="/notes">
                  <Button variant="outline" size="lg">
                    Go to My Notes
                  </Button>
                </Link>
              </>
            ) : (
              <>
                <Link to="/register">
                  <Button size="lg">
                    Create Campus Account
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link to="/login">
                  <Button variant="outline" size="lg">
                    Sign In
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader>
            <Lock className="h-5 w-5 text-teal-700" />
            <CardTitle className="pt-2">Institutional Access</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-slate-600">
            Restricted to verified <span className="font-medium text-slate-800">.ac.bd</span> email accounts with enforced route and Firestore protection.
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <StickyNote className="h-5 w-5 text-teal-700" />
            <CardTitle className="pt-2">Personal Cloud Notes</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-slate-600">
            Create, view, update, and delete your own notes anytime with persistent cloud storage tied to your account.
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CheckCircle2 className="h-5 w-5 text-teal-700" />
            <CardTitle className="pt-2">Built for Every Screen</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-slate-600">
            Responsive single-page navigation designed for quick checking on mobile phones as well as laptops.
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
