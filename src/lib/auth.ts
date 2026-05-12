import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import type { NextResponse } from "next/server";
import type { AuthTokenPayload, AppRole } from "@/types/auth";

export const COOKIE_NAME = "propease_token";
const TOKEN_EXPIRY = "7d";

function getJwtSecret(): string {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET is not configured.");
  }
  return secret;
}

export function createToken(payload: AuthTokenPayload): string {
  return jwt.sign(payload, getJwtSecret(), { expiresIn: TOKEN_EXPIRY });
}

export function getAuthCookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  };
}

export function verifyToken(token: string): AuthTokenPayload | null {
  try {
    return jwt.verify(token, getJwtSecret()) as AuthTokenPayload;
  } catch {
    return null;
  }
}

export async function setAuthCookie(token: string): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, token, getAuthCookieOptions());
}

export function setAuthCookieOnResponse(response: NextResponse, token: string): void {
  response.cookies.set(COOKIE_NAME, token, getAuthCookieOptions());
}

export async function clearAuthCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}

export function clearAuthCookieOnResponse(response: NextResponse): void {
  response.cookies.delete(COOKIE_NAME);
}

export async function getSession(): Promise<AuthTokenPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) {
    return null;
  }
  return verifyToken(token);
}

export function hasRole(sessionRole: AppRole, roles: AppRole[]): boolean {
  return roles.includes(sessionRole);
}
