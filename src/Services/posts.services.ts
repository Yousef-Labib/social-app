import { api } from "./api";
import type { ApiResponse } from "../Interfaces/api.interface";

export async function getPosts(page: number, limit: number, signal?: AbortSignal) {
  const res = await api.get<ApiResponse>("/posts", { params: { page, limit }, signal });
  return res.data;
}

export async function getPostById(postId: string) {
  const res = await api.get<ApiResponse>(`/posts/${postId}`);
  return res.data;
}

// body + image are sent as FormData (not JSON) because of the image
export async function createPost(formData: FormData) {
  const res = await api.post<ApiResponse>("/posts", formData);
  return res.data;
}

export async function updatePost(postId: string, formData: FormData) {
  const res = await api.put<ApiResponse>(`/posts/${postId}`, formData);
  return res.data;
}

export async function deletePost(postId: string) {
  const res = await api.delete<ApiResponse>(`/posts/${postId}`);
  return res.data;
}

export async function toggleLike(postId: string) {
  const res = await api.put<ApiResponse>(`/posts/${postId}/like`);
  return res.data;
}
