import { logout } from "@/actions/auth";

export default function LogoutButton() {
  return (
    <form action={logout}>
      <button type="submit" style={{ backgroundColor: "#ff4d4d" }}>
        Log Out
      </button>
    </form>
  );
}
