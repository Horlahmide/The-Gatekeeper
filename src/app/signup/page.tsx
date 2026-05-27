import SignupForm from "@/components/SignupForm";
import Link from "next/link";

export default function SignupPage() {
  return (
    <div className="auth-card">
      <h1>Create Account</h1>
      <p className="subtitle">Join The Gatekeeper today</p>
      
      <SignupForm />
      
      <div className="form-footer">
        <p>
          Already have an account? <Link href="/login">Log In</Link>
        </p>
      </div>
    </div>
  );
}
