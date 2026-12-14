import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/context/AuthContext";
import { isInstitutionalEmail } from "@/lib/validators";

export function Login() {
  const {
    user,
    loginWithEmail,
    loginWithGoogle,
    resendVerificationEmail,
    refreshVerificationStatus,
  } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState(
    location.state?.verificationNotice || ""
  );
  const [infoMsg, setInfoMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const destination = location.state?.from || "/dashboard";
  const needsVerification = Boolean(user && !user.emailVerified);

  async function handleEmailLogin(e) {
    e.preventDefault();
    setErrorMsg("");
    setInfoMsg("");

    if (!isInstitutionalEmail(email)) {
      setErrorMsg(
        "Please enter a valid institutional email ending in .ac.bd (e.g., student@iiuc.ac.bd)."
      );
      return;
    }

    setSubmitting(true);
    try {
      const result = await loginWithEmail(email, password);
      if (result.requiresVerification) {
        setErrorMsg(
          "Your email is not verified yet. Please check your inbox (and spam folder) and click the verification link."
        );
      } else {
        navigate(destination, { replace: true });
      }
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleGoogleLogin() {
    setErrorMsg("");
    setInfoMsg("");
    setSubmitting(true);
    try {
      const result = await loginWithGoogle();
      if (result.requiresVerification) {
        setErrorMsg(
          "A verification email was sent to your .ac.bd address. Please verify it before entering the workspace."
        );
      } else {
        navigate(destination, { replace: true });
      }
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleResendVerification() {
    setErrorMsg("");
    setInfoMsg("");
    setSubmitting(true);
    try {
      await resendVerificationEmail();
      setInfoMsg("Verification email resent. Please check your inbox.");
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleCheckVerified() {
    setErrorMsg("");
    setInfoMsg("");
    setSubmitting(true);
    try {
      const verified = await refreshVerificationStatus();
      if (verified) {
        navigate(destination, { replace: true });
      } else {
        setErrorMsg(
          "Email is still marked unverified. Click the link in your email first, then try again."
        );
      }
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-md">
      <Card>
        <CardHeader>
          <CardTitle>Institutional Sign In</CardTitle>
          <CardDescription>
            Sign in with your verified <span className="font-medium">.ac.bd</span> email address.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          {errorMsg && <Alert variant="error">{errorMsg}</Alert>}
          {infoMsg && <Alert variant="success">{infoMsg}</Alert>}

          {needsVerification && (
            <div className="space-y-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-950">
              <p className="font-medium">
                Pending verification for {user.email}
              </p>
              <div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={handleResendVerification}
                  disabled={submitting}
                >
                  Resend Email
                </Button>
                <Button
                  type="button"
                  size="sm"
                  onClick={handleCheckVerified}
                  disabled={submitting}
                >
                  I Have Verified
                </Button>
              </div>
            </div>
          )}

          <form onSubmit={handleEmailLogin} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="login-email">Institutional Email</Label>
              <Input
                id="login-email"
                type="email"
                placeholder="student@iiuc.ac.bd"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={submitting}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="login-password">Password</Label>
              <Input
                id="login-password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={submitting}
              />
            </div>

            <Button type="submit" className="w-full" disabled={submitting}>
              {submitting ? "Signing in..." : "Sign In"}
            </Button>
          </form>

          <div className="relative py-1">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-slate-200" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-2 text-slate-400">or</span>
            </div>
          </div>

          <Button
            type="button"
            variant="outline"
            className="w-full"
            onClick={handleGoogleLogin}
            disabled={submitting}
          >
            Continue with Campus Google Account
          </Button>
        </CardContent>

        <CardFooter className="justify-center border-t border-slate-100 pt-4 text-sm text-slate-600">
          Need an account?{" "}
          <Link
            to="/register"
            className="ml-1 font-medium text-teal-700 hover:underline"
          >
            Register here
          </Link>
        </CardFooter>
      </Card>
    </div>
  );
}
