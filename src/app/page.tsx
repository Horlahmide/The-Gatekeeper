import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="auth-card landing-hero">
      <h1>The Gatekeeper</h1>
      <p className="subtitle">Secure access to your personal dashboard.</p>
      
      <div className="landing-actions">
        <Link href="/login">
          <button>Log In</button>
        </Link>
        <Link href="/signup">
          <button className="btn-secondary">Create Account</button>
        </Link>
      </div>
    </div>
  );
}
