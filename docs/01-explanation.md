# The Castle's Secret Security Guide 🏰🛡️

Hello! You've asked to see exactly how our Magical Castle stays safe. I'm going to explain the three most important "Magic Spells" we use, line by line, so you can see how everything connects!

---

## 1. The Secret Password Scrambler (Hashing) 🌪️
**File: `src/lib/auth.ts`**

We never save your real password. If we did, and a bad guy stole our list, he'd have everyone's keys! Instead, we "scramble" it.

### How we HIDE it:
```typescript
export async function hashPassword(password: string) {
  return bcrypt.hash(password, 10);
}
```
*   **`password: string`**: This is the password you typed (like `MySecret123`).
*   **`bcrypt.hash(..., 10)`**: This is the **Scrambling Machine**. The number `10` is how many times the machine spins. It turns `MySecret123` into a crazy mess like `$2a$10$X8j2...`.
*   **Connection**: When you click "Sign Up," the **Signup Robot** (`src/actions/auth.ts`) calls this spell before putting you in the filing cabinet.

### How we CHECK it:
```typescript
export async function comparePasswords(password: string, hash: string) {
  return bcrypt.compare(password, hash);
}
```
*   **`hash`**: This is the scrambled mess we saved earlier.
*   **`bcrypt.compare`**: This is a special machine. You can't "un-scramble" a password, but this machine can take what you *just* typed, scramble it the same way, and see if the two messes match!
*   **Connection**: When you "Log In," the **Login Robot** uses this to see if you really are who you say you are.

---

## 2. The Magic Wristband (Session Cookies) 🎟️
**File: `src/lib/session.ts`**

Once the Castle knows you're a friend, it gives you a **Magic Wristband** so you don't have to show your ID at every single door.

### Making the Wristband:
```typescript
export async function createSession(userId: number, name: string) {
  const expires = new Date(Date.now() + 2 * 60 * 60 * 1000); // 2 hours
  const session = await encrypt({ userId, name, expires });
```
*   **`expires`**: This sets a timer. After 2 hours, the wristband disappears!
*   **`encrypt(...)`**: This takes your Name and ID and puts them inside a tiny, locked box that only the Castle can open.

```typescript
  (await cookies()).set(SESSION_COOKIE_NAME, session, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    expires,
    sameSite: "lax",
    path: "/",
  });
```
*   **`cookies().set(...)`**: This puts the wristband in your browser's pocket.
*   **`httpOnly: true`**: This is super important! It means the wristband is **invisible** to any sneaky magnets or hackers. Only the browser can "see" it.
*   **`path: "/"`**: This means the wristband works in **every room** of the castle.

---

## 3. The Hallway Guard (Protected Routes) 👮‍♂️
**File: `src/middleware.ts`**

This is the Guard who stands in the hallway. He's very fast—he checks you **every time** you move to a new room!

### Checking the Wristband:
```typescript
export default async function middleware(req: NextRequest) {
  const cookie = (await cookies()).get("session")?.value;
  const session = cookie ? await decrypt(cookie).catch(() => null) : null;
```
*   **`cookies().get("session")`**: The Guard reaches into your browser's pocket to find the wristband.
*   **`decrypt(cookie)`**: The Guard has the only key to open the little locked box. If the box is empty or the key doesn't work, he knows the wristband is fake!

### Blocking the Door:
```typescript
  if (isProtectedRoute && !session) {
    return NextResponse.redirect(new URL("/login", req.nextUrl));
  }
```
*   **`isProtectedRoute`**: This is a list of secret rooms (like `/dashboard`).
*   **`!session`**: This means "No valid wristband found."
*   **`NextResponse.redirect(...)`**: If you try to enter a secret room without a wristband, the Guard grabs you and whisks you back to the **Login Page**.

---

## How it all connects in one big loop: 🔄

1.  **Sign Up**: The **Scrambler** hides your password, and the **Wristband Machine** puts a cookie in your pocket.
2.  **Moving Around**: Every time you click a link, the **Hallway Guard** checks your pocket for the wristband and opens the box to see if it's real.
3.  **Logging In**: If you come back the next day, the **Comparison Machine** checks your typed password against the scrambled mess in the cabinet. If they match, you get a fresh new wristband!

You're now a Master Castle Guard! 🚀✨
