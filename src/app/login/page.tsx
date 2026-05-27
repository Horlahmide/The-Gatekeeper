import LoginForm from "@/components/LoginForm";
import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="auth-card">
      <h1>Welcome Back</h1>
      <p className="subtitle">Please enter your details to sign in</p>
      
      <LoginForm />
      
      <div className="form-footer">
        <p>
          Don't have an account? <Link href="/signup">Sign Up</Link>
        </p>
      </div>
    </div>
  );
}
