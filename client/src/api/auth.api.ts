import { api } from "./client";
import type {
  AuthSession,
  LoginApiResponse,
  RegisterApiResponse,
  CheckAuthResponse,
  Role
} from "../types/auth.types";
import type { LoginPayload, RegisterPayload, RegisterRequestPayload } from "../schemas/auth.schema";

export const loginApi = async (
  payload: LoginPayload
): Promise<AuthSession> => {
  const res = await api.post<LoginApiResponse>("/api/auth/login", payload);

  const { user, token } = res.data.data;

  return {
    token,
    user: {
      id: user.id,
      email: user.email,
      firstName: user.first_name,
      lastName: user.last_name,
      avatar: user.avatar,
      role: user.role,
      institution: user.institution
    },
  };
};

export const registerApi = async (payload: RegisterRequestPayload): Promise<AuthSession> => {
  const res = await api.post<RegisterApiResponse>("/api/auth/register", payload);
  const { user, token } = res.data.data;

  return {
    token,
    user: {
      id: user.id,
      email: user.email,
      firstName: user.first_name,
      lastName: user.last_name,
      avatar: user.avatar,
      role: user.role.toUpperCase() as Role,
      institution: user.institution,
    }
  }
}

export const checkAuthApi = async (): Promise<AuthSession> => {
  const res = await api.get<CheckAuthResponse>('/api/auth/me')

  const { user, token } = res.data.data;
  return {
    token,
    user: {
      id: user.id,
      email: user.email,
      firstName: user.first_name,
      lastName: user.last_name,
      avatar: user.avatar,
      role: user.role.toUpperCase() as Role,
      institution: user.institution
    },
  };
}