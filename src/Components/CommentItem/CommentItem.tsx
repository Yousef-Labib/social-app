import { useState } from "react";
import { toast } from "react-toastify";
import UserAvatar from "../UserAvatar/UserAvatar";
import type { Comment } from "../../Interfaces/api.interface";
import { deleteComment, updateComment } from "../../Services/comments.services";
import { getCurrentUser, getErrorMessage, timeAgo } from "../../Services/helpers";

interface CommentItemProps {
  postId: string;
  comment: Comment;
  postOwnerId?: string; // the owner of the post can delete any comment on it
  onChanged: () => void; // the parent reloads the comments after edit / delete
}

export default function CommentItem({ postId, comment, postOwnerId, onChanged }: CommentItemProps) {
  const currentUser = getCurrentUser();

  const [isEditing, setIsEditing] = useState(false);
  const [newContent, setNewContent] = useState(comment.content ?? "");

  const isCommentOwner = !!currentUser?._id && currentUser._id === comment.user?._id;
  const isPostOwner = !!currentUser?._id && currentUser._id === postOwnerId;

  async function handleSave() {
    if (!newContent.trim()) {
      toast.error("A comment can't be empty");
      return;
    }

    try {
      await updateComment(postId, comment._id, newContent.trim());
      toast.success("Comment updated");
      setIsEditing(false);
      onChanged();
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  }

  async function handleDelete() {
    if (!window.confirm("Delete this comment?")) return;

    try {
      await deleteComment(postId, comment._id);
      toast.success("Comment deleted");
      onChanged();
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  }

  return (
    <div className="flex gap-3">
      <UserAvatar user={comment.user} size={36} />

      <div className="min-w-0 flex-1">
        {isEditing ? (
          <div>
            <textarea
              value={newContent}
              onChange={(e) => setNewContent(e.target.value)}
              rows={2}
              aria-label="Edit comment"
              className="w-full resize-none rounded-xl bg-slate-100 px-3 py-2 text-sm outline-none focus:bg-white focus:ring-2 focus:ring-main/40"
            />
            <div className="mt-1 flex justify-end gap-2 text-xs font-semibold">
              <button
                onClick={() => {
                  setIsEditing(false);
                  setNewContent(comment.content ?? "");
                }}
                className="rounded-full px-3 py-1 text-slate-600 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="rounded-full bg-main px-3 py-1 text-white hover:bg-main-dark"
              >
                Save
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="inline-block max-w-full rounded-2xl bg-slate-100 px-4 py-2.5">
              <p className="text-sm font-bold text-slate-900">{comment.user?.name}</p>
              {comment.content && (
                <p className="text-sm leading-relaxed whitespace-pre-wrap text-slate-800">
                  {comment.content}
                </p>
              )}
            </div>

            {comment.image && (
              <img src={comment.image} alt="Comment" className="mt-2 max-h-56 rounded-xl" />
            )}

            <div className="mt-1 flex items-center gap-3 px-2 text-xs text-slate-500">
              <span>{timeAgo(comment.createdAt)}</span>
              {isCommentOwner && (
                <button onClick={() => setIsEditing(true)} className="font-semibold hover:text-main">
                  Edit
                </button>
              )}
              {(isCommentOwner || isPostOwner) && (
                <button onClick={handleDelete} className="font-semibold hover:text-red-600">
                  Delete
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
