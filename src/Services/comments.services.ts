import { api } from "./api";
import type { ApiResponse } from "../Interfaces/api.interface";

export async function getComments(postId: string, page: number, limit: number, signal?: AbortSignal) {
  const res = await api.get<ApiResponse>(`/posts/${postId}/comments`, {
    params: { page, limit },
    signal,
  });
  return res.data;
}

export async function createComment(postId: string, content: string) {
  const formData = new FormData();
  formData.append("content", content);
  const res = await api.post<ApiResponse>(`/posts/${postId}/comments`, formData);
  return res.data;
}

export async function updateComment(postId: string, commentId: string, content: string) {
  const formData = new FormData();
  formData.append("content", content);
  const res = await api.put<ApiResponse>(`/posts/${postId}/comments/${commentId}`, formData);
  return res.data;
}

export async function deleteComment(postId: string, commentId: string) {
  const res = await api.delete<ApiResponse>(`/posts/${postId}/comments/${commentId}`);
  return res.data;
}
