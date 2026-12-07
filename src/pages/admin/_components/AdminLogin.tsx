import { useState } from "react";
import { Loader2, Lock, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLogin } from "@/hooks/use-auth";
import { ApiRequestError } from "@/lib/apiClient";

function messageFor(err: unknown): string {
  if (err instanceof ApiRequestError) {
    if (err.status === 401) return "Invalid email or password.";
    if (err.status === 429) return "Too many attempts. Please wait a few minutes and try again.";
    if (err.status === 503) return "Admin login isn't configured on the server yet.";
    return err.message;
  }
  return "Something went wrong. Please try again.";
}

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const login = useLogin();

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password || login.isPending) return;
    login.mutate({ email: email.trim(), password });
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 mb-4">
            <ShieldCheck className="w-7 h-7 text-primary" />
          </div>
          <h1 className="text-2xl font-bold text-foreground">Influexa Admin</h1>
          <p className="text-sm text-muted-foreground mt-1">Sign in to manage Influexa Entertainment</p>
        </div>

        <form
          onSubmit={onSubmit}
          className="bg-card border border-border rounded-2xl p-6 space-y-4 shadow-sm"
          noValidate
        >
          <div className="space-y-2">
            <Label htmlFor="admin-email">Email</Label>
            <Input
              id="admin-email"
              type="email"
              autoComplete="username"
              autoFocus
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@influexaentertainment.com"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="admin-password">Password</Label>
            <Input
              id="admin-password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {login.isError && (
            <p role="alert" className="text-sm text-destructive">
              {messageFor(login.error)}
            </p>
          )}

          <Button type="submit" className="w-full" disabled={!email || !password || login.isPending}>
            {login.isPending ? <Loader2 className="size-4 animate-spin" /> : <Lock className="size-4" />}
            {login.isPending ? "Signing in…" : "Sign In"}
          </Button>
        </form>

        <p className="text-center text-xs text-muted-foreground/70 mt-6">
          <a href="/" className="hover:text-foreground transition-colors">← Back to influexaentertainment.com</a>
        </p>
      </div>
    </div>
  );
}
