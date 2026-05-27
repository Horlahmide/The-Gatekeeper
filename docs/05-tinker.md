# 05-Tinker Task: Password Verification Experiment

## 🎯 Task Overview
The goal of this task was to intentionally weaken the security of the application by replacing the industry-standard `bcrypt` password comparison with a plain string equality check (`===`). This experiment demonstrates the functional and security importance of cryptographic hashing.

## 🛠️ The Change
In `src/lib/auth.ts`, the `comparePasswords` function was modified:

**Original (Secure):**
```typescript
export async function comparePasswords(password: string, hash: string) {
  return bcrypt.compare(password, hash);
}
```

**Modified (Insecure):**
```typescript
export async function comparePasswords(password: string, hash: string) {
  return password === hash;
}
```

---

## 🔮 Predictions (Pre-Experiment)

1.  **Functional:** Existing users will be unable to log in because their stored bcrypt hashes will not match the plaintext input.
2.  **Performance:** The login process will become significantly faster because the computational overhead of bcrypt (~100-150ms) is removed.
3.  **Security:** 
    *   **Data Exposure:** If the database is leaked, passwords are visible in plaintext.
    *   **Timing Attacks:** The lack of a "speed limit" makes it easier to distinguish between valid and invalid email addresses based on response time.

---

## 📝 Observations & Findings

### 1. Account Lockout
*   **Observation:** Users created before the change could no longer log in, even with the correct password.
*   **Analysis:** The plaintext input (e.g., `"myPassword123"`) was being compared directly to the bcrypt hash (e.g., `$2a$10$R9h/c...`). Since these strings are literally different, the equality check `===` failed as predicted.

### 2. Timing Discrepancies
*   **Observation:** Detecting a "fake" or non-existent user was nearly instantaneous, while attempting to log in with a "real" email (but wrong password) took slightly more time.
*   **Analysis:** Even without bcrypt, the system must perform a database lookup for real emails. This lookup creates a measurable timing difference that an attacker could use to "guess" which emails are registered in the system (Email Enumeration).

### 3. System Stability
*   **Observation:** The browser console and terminal logs showed no errors.
*   **Analysis:** The change was syntactically correct JavaScript. The failure was a **Logic Flaw**, not a crash-inducing bug, which makes these types of security vulnerabilities particularly dangerous as they don't trigger automated error alerts.

---

## 🏁 Conclusion
This experiment highlights that **Bcrypt is not just a "scrambler" but a "protector."** It provides:
1.  **Confidentiality:** Hiding the real password even from the database owners.
2.  **Rate Limiting:** Naturally slowing down brute-force attacks.
3.  **Timing Uniformity:** Making it harder to distinguish between different types of login failures.
