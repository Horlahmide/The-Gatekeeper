# The Castle's Safety Rules (Security Principles) 🛡️📜

Even though our castle looks pretty, it is built with very strong "Safety Rules." Here are the 5 big rules we followed and where to find them in our code!

---

## 1. Never Store Plaintext Passwords 🌪️
**Definition:** Never save a real password. Always "scramble" it (Hash it) so that even if someone steals the list, they can't read it.

**The Code:**
In **`src/lib/auth.ts`**:
```typescript
return bcrypt.hash(password, 10);
```
And in **`src/actions/auth.ts`**:
```typescript
const hashedPassword = await hashPassword(password);
// ... later ...
const stmt = db.prepare("INSERT INTO users (name, email, password) VALUES (?, ?, ?)");
stmt.run(name, email, hashedPassword);
```
*   **Why?** We only put the `hashedPassword` (the scrambled mess) into our filing cabinet (Database). The real password is gone forever!

---

## 2. Server-Side Validation 📏
**Definition:** Don't trust what the user says at the front gate. Always double-check their info in the back room (the Server) where it's safe.

**The Code:**
In **`src/actions/auth.ts`**:
```typescript
const validatedFields = SignupSchema.safeParse(Object.fromEntries(formData.entries()));

if (!validatedFields.success) {
  return {
    errors: validatedFields.error.flatten().fieldErrors,
  };
}
```
*   **Why?** Even if a sneaky person tries to bypass the form on their computer, our "Signup Robot" on the server uses a measuring stick (`SignupSchema`) to check the data again before doing anything.

---

## 3. Defense in Depth 🏰🏰
**Definition:** Don't just have one lock; have many! If one lock breaks, the next one will stop the bad guy.

**The Code:**
**Lock #1 (The Guard):** In `src/middleware.ts`:
```typescript
if (isProtectedRoute && !session) {
  return NextResponse.redirect(new URL("/login", req.nextUrl));
}
```
**Lock #2 (The Room Check):** In `src/app/dashboard/page.tsx`:
```typescript
const session = await getSession();
if (!session) {
  redirect("/login");
}
```
*   **Why?** We check for a session in the Hallway (Middleware) **and** inside the Treasure Room (Dashboard Page). Two checks are better than one!

---

## 4. Least Privilege 🗝️
**Definition:** Only give people the information they *absolutely* need to do their job. Don't give out extra secrets for no reason.

**The Code:**
In **`src/lib/session.ts`**:
```typescript
const session = await encrypt({ userId, name, expires });
```
*   **Why?** When we make your "Magic Wristband" (Cookie), we only put your **ID** and your **Name** inside. We *never* put your password or your home address in there. The wristband only has enough info to say "Hello!" and nothing more.

---

## 5. Secure Defaults 🔒
**Definition:** Start with the "Safety Switch" turned ON. Make the code safe automatically without having to remember to do it later.

**The Code:**
In **`src/lib/session.ts`**:
```typescript
(await cookies()).set(SESSION_COOKIE_NAME, session, {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  // ...
});
```
*   **Why?**
    *   **`httpOnly: true`**: This is a secure default that stops any computer scripts from stealing your wristband.
    *   **`secure`**: This ensures the wristband is only sent over "Safe Roads" (HTTPS) when the castle is live.

---

### Summary for a Master Builder:
By following these 5 rules, we made sure our Castle is **Strong**, **Smart**, and **Private**. 🚀✨
