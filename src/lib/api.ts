import { NextResponse } from "next/server";
import { getSession, hasRole } from "@/lib/auth";
import type { AppRole, AuthTokenPayload } from "@/types/auth";

export function apiError(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status });
}

export async function requireAuth(
  roles?: AppRole[]
): Promise<{ error?: NextResponse; session?: AuthTokenPayload }> {
  const session = await getSession();

  if (!session) {
    return { error: apiError("Unauthorized.", 401) };
  }

  if (roles?.length && !hasRole(session.role, roles)) {
    return { error: apiError("Forbidden.", 403) };
  }

  return { session };
}
