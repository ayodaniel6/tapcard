import { LoginForm } from "@/components/admin/LoginForm";

export default function LoginPage() {
  return (
    <div className="mx-auto mt-16 max-w-sm">
      <h1 className="text-3xl font-light tracking-tight">Sign in to write</h1>
      <p className="mt-2 text-sm text-muted">Only you can get in here.</p>
      <LoginForm />
    </div>
  );
}
