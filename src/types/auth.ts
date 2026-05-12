export type AppRole = "LANDLORD" | "TENANT";

export type AuthTokenPayload = {
  userId: string;
  role: AppRole;
  email: string;
};
