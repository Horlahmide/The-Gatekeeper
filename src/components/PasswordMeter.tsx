"use client";

export default function PasswordMeter({ password }: { password: string }) {
  const getStrength = (pass: string) => {
    let score = 0;
    if (!pass) return { score: 0, label: "" };
    if (pass.length >= 8) score++;
    if (/[a-z]/.test(pass) && /[A-Z]/.test(pass)) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[^a-zA-Z0-9]/.test(pass)) score++;
    
    const labels = ["Weak", "Fair", "Good", "Strong"];
    return { score: (score / 4) * 100, label: labels[Math.max(0, score - 1)] };
  };

  const { score, label } = getStrength(password);
  
  const getColor = (s: number) => {
    if (s <= 25) return "#ef4444"; // red
    if (s <= 50) return "#f59e0b"; // amber
    if (s <= 75) return "#3b82f6"; // blue
    return "#10b981"; // green
  };

  return (
    <div className="strength-container">
      <div className="strength-meter">
        <div
          className="strength-bar"
          style={{
            width: `${score}%`,
            backgroundColor: getColor(score),
          }}
        ></div>
      </div>
      {password && (
        <span className="strength-text" style={{ color: getColor(score) }}>
          Password strength: {label}
        </span>
      )}
    </div>
  );
}
