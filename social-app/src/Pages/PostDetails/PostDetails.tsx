import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import axios from "axios";
import { ArrowLeft2 } from "iconsax-reactjs";
import { toast } from "react-toastify";
import CommentItem from "../../Components/CommentItem/CommentItem";
import PostCard from "../../Components/PostCard/PostCard";
import PostSkeleton from "../../Components/PostSkeleton/PostSkeleton";
import UserAvatar from "../../Components/UserAvatar/UserAvatar";
import type { Comment, Post } from "../../Interfaces/api.interface";
import { createComment, getComments } from "../../Services/comments.services";
import { getPostById } from "../../Services/posts.services";
import { getCurrentUser, getErrorMessage, pickItem, pickList } from "../../Services/helpers";

const LIMIT = 10; // comments per page

export default function PostDetails() {
  const { postId } = useParams(); // the id from the url: /posts/:postId
  const navigate = useNavigate();
  const user = getCurrentUser();

  const [post, setPost] = useState<Post | null>(null);
  const [isLoadingPost, setIsLoadingPost] = useState(true);

  const [comments, setComments] = useState<Comment[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isLoadingComments, setIsLoadingComments] = useState(true);
  const [reloadKey, setReloadKey] = useState(0);

  const [newComment, setNewComment] = useState("");
  const [isSending, setIsSending] = useState(false);

  // 1) get the post
  useEffect(() => {
    if (!postId) return;

    async function fetchPost(id: string) {
      try {
        const res = await getPostById(id);
        console.log(res); // check the real response here
        setPost(pickItem<Post>(res.data, "post"));
      } catch (err) {
        toast.error(getErrorMessage(err));
      } finally {
        setIsLoadingPost(false);
      }
    }

    fetchPost(postId);
  }, [postId]);

  // 2) get the comments
  useEffect(() => {
    if (!postId) return;
    const controller = new AbortController();

    async function fetchComments(id: string) {
      setIsLoadingComments(true);
      try {
        const res = await getComments(id, page, LIMIT, controller.signal);
        console.log(res); // check the real response here
        const newComments = pickList<Comment>(res.data, "comments");

        if (page === 1) {
          setComments(newComments);
        } else {
          setComments((prev) => [
            ...prev,
            ...newComments.filter((n) => !prev.some((c) => c._id === n._id)),
          ]);
        }
        setHasMore(newComments.length === LIMIT);
      } catch (err) {
        if (axios.isCancel(err)) return;
        toast.error(getErrorMessage(err));
      } finally {
        if (!controller.signal.aborted) setIsLoadingComments(false);
      }
    }

    fetchComments(postId);

    return () => controller.abort();
  }, [postId, page, reloadKey]);

  function reloadComments() {
    setPage(1);
    setReloadKey((key) => key + 1);
  }

  async function handleAddComment(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!postId) return;

    if (!newComment.trim()) {
      toast.error("Write a comment first");
      return;
    }

    setIsSending(true);
    try {
      await createComment(postId, newComment.trim());
      toast.success("Comment posted");
      setNewComment("");
      reloadComments();
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setIsSending(false);
    }
  }

  if (isLoadingPost) {
    return (
      <div className="w-full max-w-2xl">
        <PostSkeleton />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-10 text-center">
        <p className="font-bold text-slate-900">This post isn't available</p>
        <p className="mt-1 text-sm text-slate-500">It may have been deleted.</p>
        <Link to="/" className="mt-4 inline-block text-sm font-semibold text-main hover:underline">
          Go to home
        </Link>
      </div>
    );
  }

  return (
    <div className="flex w-full max-w-2xl flex-col gap-4">
      <Link
        to="/"
        className="flex w-fit items-center gap-1 rounded-full py-1 pr-3 text-sm font-semibold text-slate-600 hover:text-main"
      >
        <ArrowLeft2 size="18" /> Back to home
      </Link>

      <PostCard post={post} isDetails onDeleted={() => navigate("/")} />

      {/* Comments */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4">
        <h2 className="mb-4 font-bold text-slate-900">Comments</h2>

        {/* Write a comment */}
        <form onSubmit={handleAddComment} className="mb-5 flex gap-3">
          <UserAvatar user={user} size={36} />
          <div className="flex-1">
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Write a comment..."
              rows={2}
              aria-label="Write a comment"
              className="w-full resize-none rounded-xl bg-slate-100 px-4 py-2.5 text-sm outline-none placeholder:text-slate-500 focus:bg-white focus:ring-2 focus:ring-main/40"
            />
            <div className="mt-2 flex justify-end">
              <button
                type="submit"
                disabled={isSending}
                className="rounded-full bg-main px-5 py-1.5 text-sm font-semibold text-white hover:bg-main-dark disabled:opacity-60"
              >
                {isSending ? "Posting..." : "Comment"}
              </button>
            </div>
          </div>
        </form>

        {/* List */}
        <div className="flex flex-col gap-4">
          {comments.map((comment) => (
            <CommentItem
              key={comment._id}
              postId={post._id}
              comment={comment}
              postOwnerId={post.user?._id}
              onChanged={reloadComments}
            />
          ))}
        </div>

        {isLoadingComments && <p className="py-2 text-sm text-slate-500">Loading comments...</p>}

        {!isLoadingComments && comments.length === 0 && (
          <p className="py-2 text-center text-sm text-slate-500">
            No comments yet. Start the conversation.
          </p>
        )}

        {!isLoadingComments && hasMore && comments.length > 0 && (
          <button
            onClick={() => setPage((p) => p + 1)}
            className="mt-4 text-sm font-semibold text-main hover:underline"
          >
            Load more comments
          </button>
        )}
      </section>
    </div>
  );
}
