# 06-Lie Detector: Authentication Flow Challenge

## 📝 The Challenge
To test understanding of the system's architecture, five statements were presented regarding the authentication flow. Four were true, and one was a lie.

### The Statements
1.  **The Secret Wristband:** The `encrypt` function in `src/lib/auth.ts` uses the `jose` library to create a JWT stored in a cookie. (**TRUE**)
2.  **The Server-Side Guard:** `middleware.ts` redirects unauthenticated users away from the `/dashboard`. (**TRUE**)
3.  **The Database Blueprint:** The `email` column in `gatekeeper.db` does not have a "Unique" constraint, allowing duplicate emails. (**LIE**)
4.  **The Strength Meter:** `PasswordMeter.tsx` is a Client Component providing real-time feedback. (**TRUE**)
5.  **The Scrambler's Cost:** The `hashPassword` function uses a bcrypt Salt Round of 10. (**TRUE**)

---

## 🔍 The Investigation
**Identified Lie:** Statement #3

### User's Reasoning & Detection Method
The lie was detected through **empirical testing (practice over theory)**. 

1.  **The Experiment:** A random email already existing in the database was selected.
2.  **The Action:** An attempt was made to sign up for a new account using that exact same email address.
3.  **The Result:** The application returned an error message: `"Email already exists."`
4.  **The Conclusion:** The system successfully prevented the creation of a duplicate account. This confirmed that a `UNIQUE` constraint must exist at the database level and that the application code is designed to catch and handle that specific constraint violation.

---

## 🛡️ Security Significance
This discovery is vital because it proves the system is protected against **Email Enumeration/Account Overwriting**. 

*   **Database Level:** In `src/lib/db.ts`, the schema defines `email TEXT UNIQUE NOT NULL`, ensuring data integrity.
*   **Application Level:** In `src/actions/auth.ts`, the code specifically catches `SQLITE_CONSTRAINT_UNIQUE` to prevent a system crash and inform the user of the conflict.

By enforcing unique emails, the authentication system ensures that every "Magic Wristband" (JWT) is tied to a single, distinct identity, preventing attackers from hijacking or shadowing existing user accounts through the signup process.
