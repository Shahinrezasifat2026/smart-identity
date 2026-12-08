"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import {
  checkLoginRateLimit,
  clearSessionCookie,
  hashPassword,
  recordFailedLoginAttempt,
  requireAdmin,
  resetLoginRateLimit,
  setSessionCookie,
  verifyPassword,
} from "@/lib/auth";
import { changePasswordSchema, loginSchema } from "@/lib/validations";

export interface AuthActionState {
  error?: string;
  success?: string;
}

export async function loginAction(
  _prevState: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const raw = {
    username: formData.get("username"),
    password: formData.get("password"),
  };

  const parsed = loginSchema.safeParse(raw);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message || "Invalid credentials" };
  }

  const hdrs = await headers();
  const ip = hdrs.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const rateKey = `${ip}:${parsed.data.username.toLowerCase()}`;

  const rate = checkLoginRateLimit(rateKey);
  if (!rate.allowed) {
    return {
      error: `Too many failed attempts. Try again in ${Math.ceil(
        rate.retryAfterSeconds / 60
      )} minute(s).`,
    };
  }

  const admin = await prisma.admin.findUnique({
    where: { username: parsed.data.username },
  });

  if (!admin) {
    recordFailedLoginAttempt(rateKey);
    return { error: "Invalid username or password." };
  }

  const valid = await verifyPassword(parsed.data.password, admin.passwordHash);
  if (!valid) {
    recordFailedLoginAttempt(rateKey);
    return { error: "Invalid username or password." };
  }

  resetLoginRateLimit(rateKey);
  await prisma.admin.update({
    where: { id: admin.id },
    data: { lastLoginAt: new Date() },
  });

  await setSessionCookie({ adminId: admin.id, username: admin.username });
  redirect("/admin/dashboard");
}

export async function logoutAction() {
  await clearSessionCookie();
  redirect("/admin/login");
}

export async function changePasswordAction(input: {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}): Promise<AuthActionState> {
  const adminSession = await requireAdmin();
  const parsed = changePasswordSchema.safeParse(input);

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message || "Invalid input" };
  }

  const admin = await prisma.admin.findUnique({
    where: { id: adminSession.id },
  });

  if (!admin) {
    return { error: "Administrator account not found." };
  }

  const matches = await verifyPassword(
    parsed.data.currentPassword,
    admin.passwordHash
  );
  if (!matches) {
    return { error: "Current password is incorrect." };
  }

  const newHash = await hashPassword(parsed.data.newPassword);
  await prisma.admin.update({
    where: { id: admin.id },
    data: { passwordHash: newHash },
  });

  return { success: "Password updated successfully." };
}
