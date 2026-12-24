import { useEffect, useState } from "react";
import { Link } from "react-router";
import axios from "axios";
import { Lock1, Profile as ProfileIcon } from "iconsax-reactjs";
import { toast } from "react-toastify";
import CreatePost from "../../Components/CreatePost/CreatePost";
import PostCard from "../../Components/PostCard/PostCard";
import PostSkeleton from "../../Components/PostSkeleton/PostSkeleton";
import UserAvatar from "../../Components/UserAvatar/UserAvatar";
import type { Post } from "../../Interfaces/api.interface";
import { getPosts } from "../../Services/posts.services";
import { getCurrentUser, getErrorMessage, pickList } from "../../Services/helpers";

const LIMIT = 10; // posts per page

export default function Posts() {
  const user = getCurrentUser();

  const [posts, setPosts] = useState<Post[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [reloadKey, setReloadKey] = useState(0); // change it to reload from page 1

  // runs when the page opens, and every time page / reloadKey changes
  useEffect(() => {
    const controller = new AbortController();

    async function fetchPosts() {
      setIsLoading(true);
      try {
        const res = await getPosts(page, LIMIT, controller.signal);
        console.log(res); // check the real response here
        const newPosts = pickList<Post>(res.data, "posts");

        if (page === 1) {
          setPosts(newPosts);
        } else {
          // add the new posts under the old ones (without duplicates)
          setPosts((prev) => [
            ...prev,
            ...newPosts.filter((n) => !prev.some((p) => p._id === n._id)),
          ]);
        }
        setHasMore(newPosts.length === LIMIT);
      } catch (err) {
        if (axios.isCancel(err)) return;
        toast.error(getErrorMessage(err));
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    }

    fetchPosts();

    return () => controller.abort();
  }, [page, reloadKey]);

  function handlePostCreated() {
    setPage(1);
    setReloadKey((key) => key + 1);
  }

  function handlePostDeleted(postId: string) {
    setPosts((prev) => prev.filter((p) => p._id !== postId));
  }

  return (
    <div className="flex w-full gap-6">
      {/* Left side: my card (desktop only) */}
      <aside className="sticky top-20 hidden h-fit w-72 shrink-0 lg:block">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="h-16 bg-main-dark" />
          <div className="px-5 pb-5">
            <UserAvatar user={user} size={72} className="-mt-9 ring-4 ring-white" />
            <p className="mt-2 font-bold text-slate-900">{user?.name}</p>
            {user?.username && <p className="text-sm text-slate-500">@{user.username}</p>}
          </div>
          <nav className="border-t border-slate-100 p-2 text-sm font-semibold text-slate-700">
            <Link to="/profile" className="flex items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-slate-50">
              <ProfileIcon size="18" /> My profile
            </Link>
            <Link
              to="/change-password"
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-slate-50"
            >
              <Lock1 size="18" /> Change password
            </Link>
          </nav>
        </div>
      </aside>

      {/* Feed */}
      <section className="mx-auto flex w-full max-w-2xl flex-col gap-4">
        <CreatePost onCreated={handlePostCreated} />

        {posts.map((post) => (
          <PostCard key={post._id} post={post} onDeleted={handlePostDeleted} />
        ))}

        {isLoading && (
          <>
            <PostSkeleton />
            {posts.length === 0 && <PostSkeleton />}
          </>
        )}

        {!isLoading && posts.length === 0 && (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
            <p className="font-bold text-slate-900">No posts yet</p>
            <p className="mt-1 text-sm text-slate-500">Be the first to share something.</p>
          </div>
        )}

        {!isLoading && hasMore && posts.length > 0 && (
          <button
            onClick={() => setPage((p) => p + 1)}
            className="rounded-full border border-slate-300 bg-white py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Load more posts
          </button>
        )}

        {!isLoading && !hasMore && posts.length > 0 && (
          <p className="py-4 text-center text-sm text-slate-500">You're all caught up.</p>
        )}
      </section>
    </div>
  );
}
