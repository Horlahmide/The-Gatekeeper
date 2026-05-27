import { getSession } from "@/lib/session";
import { redirect } from "next/navigation";
import LogoutButton from "@/components/LogoutButton";
import db from "@/lib/db";

export default async function DashboardPage() {
  const session = await getSession();

  if (!session) {
    redirect("/login");
  }

  const user = db.prepare("SELECT name FROM users WHERE id = ?").get(session.userId) as { name: string } | undefined;

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="auth-card dashboard-content">
      <h1>Dashboard</h1>
      <p className="subtitle">Welcome back to your secure area</p>
      
      <div className="user-badge">
        {user.name}
      </div>
      
      <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
        You are successfully logged in. Your session is secured with an HTTP-only cookie.
      </p>

      <LogoutButton />
    </div>
  );
}
