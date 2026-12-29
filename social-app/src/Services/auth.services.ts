import { api } from "./api";
import type { ApiResponse, LoginData } from "../Interfaces/api.interface";

export async function loginUser(body: { email: string; password: string }) {
  const res = await api.post<ApiResponse<LoginData>>("/users/signin", body);
  return res.data;
}

export async function changePassword(body: { password: string; newPassword: string }) {
  const res = await api.patch<ApiResponse<{ token?: string }>>("/users/change-password", body);
  return res.data;
}
