import { useState } from "react";
import { Link } from "react-router";
import { Edit2, Like1, Message, Trash } from "iconsax-reactjs";
import { toast } from "react-toastify";
import UserAvatar from "../UserAvatar/UserAvatar";
import type { Post } from "../../Interfaces/api.interface";
import {
  deletePost,
  getPostById,
  toggleLike,
  updatePost,
} from "../../Services/posts.services";
import { getCurrentUser, getErrorMessage, pickItem, timeAgo } from "../../Services/helpers";

interface PostCardProps {
  post: Post;
  isDetails?: boolean; // true when the card is shown inside the post details page
  onDeleted: (postId: string) => void;
}

export default function PostCard({ post: firstPost, isDetails = false, onDeleted }: PostCardProps) {
  const currentUser = getCurrentUser();

  const [post, setPost] = useState<Post>(firstPost);
  const [isEditing, setIsEditing] = useState(false);
  const [newBody, setNewBody] = useState(firstPost.body ?? "");

  // edit and delete buttons only for the owner of the post
  const isOwner = !!currentUser?._id && currentUser._id === post.user?._id;

  // get the latest version of this post from the API
  async function refreshPost() {
    const res = await getPostById(post._id);
    setPost(pickItem<Post>(res.data, "post"));
  }

  async function handleLike() {
    try {
      await toggleLike(post._id);
      await refreshPost();
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  }

  async function handleSave() {
    if (!newBody.trim()) {
      toast.error("A post can't be empty");
      return;
    }

    const formData = new FormData();
    formData.append("body", newBody.trim());

    try {
      await updatePost(post._id, formData);
      await refreshPost();
      setIsEditing(false);
      toast.success("Post updated");
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  }

  async function handleDelete() {
    if (!window.confirm("Delete this post? This can't be undone.")) return;

    try {
      await deletePost(post._id);
      toast.success("Post deleted");
      onDeleted(post._id);
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  }

  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
      {/* Header */}
      <header className="flex items-center justify-between p-4 pb-3">
        <div className="flex items-center gap-3">
          <UserAvatar user={post.user} size={44} />
          <div>
            <p className="text-sm font-bold text-slate-900">{post.user?.name}</p>
            <p className="text-xs text-slate-500">
              {post.user?.username && `@${post.user.username} • `}
              {timeAgo(post.createdAt)}
            </p>
          </div>
        </div>

        {isOwner && !isEditing && (
          <div className="flex gap-1">
            <button
              onClick={() => setIsEditing(true)}
              aria-label="Edit post"
              className="rounded-full p-2 text-slate-500 hover:bg-slate-100 hover:text-main"
            >
              <Edit2 size="18" />
            </button>
            <button
              onClick={handleDelete}
              aria-label="Delete post"
              className="rounded-full p-2 text-slate-500 hover:bg-red-50 hover:text-red-600"
            >
              <Trash size="18" />
            </button>
          </div>
        )}
      </header>

      {/* Text (or edit box) */}
      <div className="px-4 pb-3">
        {isEditing ? (
          <div>
            <textarea
              value={newBody}
              onChange={(e) => setNewBody(e.target.value)}
              rows={3}
              aria-label="Edit post text"
              className="w-full resize-none rounded-xl bg-slate-100 px-4 py-3 text-sm outline-none focus:bg-white focus:ring-2 focus:ring-main/40"
            />
            <div className="mt-2 flex justify-end gap-2">
              <button
                onClick={() => {
                  setIsEditing(false);
                  setNewBody(post.body ?? "");
                }}
                className="rounded-full px-4 py-1.5 text-sm font-semibold text-slate-600 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="rounded-full bg-main px-4 py-1.5 text-sm font-semibold text-white hover:bg-main-dark"
              >
                Save changes
              </button>
            </div>
          </div>
        ) : (
          post.body && (
            <p className="text-[15px] leading-relaxed whitespace-pre-wrap text-slate-800">
              {post.body}
            </p>
          )
        )}
      </div>

      {post.image && (
        <img src={post.image} alt="Post" className="max-h-[520px] w-full bg-slate-100 object-cover" />
      )}

      {/* Actions */}
      <footer className="flex items-center gap-1 border-t border-slate-100 p-2">
        <button
          onClick={handleLike}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50 hover:text-main"
        >
          <Like1 size="20" />
          Like{!!post.likesCount && ` (${post.likesCount})`}
        </button>

        {isDetails ? (
          <div className="flex flex-1 items-center justify-center gap-2 py-2 text-sm font-semibold text-slate-600">
            <Message size="20" />
            {post.commentsCount ?? 0} comments
          </div>
        ) : (
          <Link
            to={`/posts/${post._id}`}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50 hover:text-main"
          >
            <Message size="20" />
            Comment{!!post.commentsCount && ` (${post.commentsCount})`}
          </Link>
        )}
      </footer>
    </article>
  );
}
