import { api } from "./api";
import type { ApiResponse } from "../Interfaces/api.interface";

export async function getProfile() {
  const res = await api.get<ApiResponse>("/users/profile-data");
  return res.data;
}

export async function uploadPhoto(file: File) {
  const formData = new FormData();
  formData.append("photo", file);
  const res = await api.put<ApiResponse>("/users/upload-photo", formData);
  return res.data;
}

export async function getUserPosts(userId: string) {
  const res = await api.get<ApiResponse>(`/users/${userId}/posts`);
  return res.data;
}
