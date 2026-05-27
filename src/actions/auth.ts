"use server";

import { redirect } from "next/navigation";
import { SignupSchema, LoginSchema, FormState } from "@/lib/validation";
import db from "@/lib/db";
import { hashPassword, comparePasswords } from "@/lib/auth";
import { createSession, deleteSession } from "@/lib/session";

export async function signup(state: FormState, formData: FormData) {
  const validatedFields = SignupSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { name, email, password } = validatedFields.data;
  const hashedPassword = await hashPassword(password);

  try {
    const stmt = db.prepare("INSERT INTO users (name, email, password) VALUES (?, ?, ?)");
    const info = stmt.run(name, email, hashedPassword);
    const userId = info.lastInsertRowid as number;

    await createSession(userId);
  } catch (error: any) {
    if (error.code === "SQLITE_CONSTRAINT_UNIQUE") {
      return {
        errors: { email: ["Email already exists."] },
      };
    }
    return {
      message: "An error occurred during signup.",
    };
  }

  redirect("/dashboard");
}

export async function login(state: FormState, formData: FormData) {
  const validatedFields = LoginSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { email, password } = validatedFields.data;

  // Use a dummy hash to prevent timing attacks
  const DUMMY_HASH = "$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy";

  try {
    const user = db.prepare("SELECT id, password FROM users WHERE email = ?").get(email) as
      | { id: number; password: string }
      | undefined;
    const hashToCheck = user ? user.password : DUMMY_HASH;
    const isValid = await comparePasswords(password, hashToCheck);

    if (!user || !isValid) {
      return {
        message: "Invalid email or password.",
      };
    }

    await createSession(user.id);
  } catch (error) {
    return {
      message: "An error occurred during login.",
    };
  }

  redirect("/dashboard");
}

export async function logout() {
  await deleteSession();
  redirect("/login");
}
