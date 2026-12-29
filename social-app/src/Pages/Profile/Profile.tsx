import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { Camera, Lock1 } from "iconsax-reactjs";
import { toast } from "react-toastify";
import PostCard from "../../Components/PostCard/PostCard";
import PostSkeleton from "../../Components/PostSkeleton/PostSkeleton";
import UserAvatar from "../../Components/UserAvatar/UserAvatar";
import type { Post, User } from "../../Interfaces/api.interface";
import { getProfile, getUserPosts, uploadPhoto } from "../../Services/users.services";
import { getErrorMessage, pickItem, pickList, saveUser } from "../../Services/helpers";

export default function Profile() {
  const [user, setUser] = useState<User | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [photo, setPhoto] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // get the profile data
  async function fetchProfile() {
    try {
      const res = await getProfile();
      console.log(res); // check the real response here
      const profile = pickItem<User>(res.data, "user");
      setUser(profile);
      saveUser(profile); // keep the navbar up to date
      return profile;
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  }

  // runs once when the page opens: get the profile, then the posts of this user
  useEffect(() => {
    async function loadData() {
      const profile = await fetchProfile();
      if (!profile?._id) return;

      try {
        const res = await getUserPosts(profile._id);
        setPosts(pickList<Post>(res.data, "posts"));
      } catch (err) {
        toast.error(getErrorMessage(err));
      }
    }

    loadData();
  }, []);

  function cancelPhoto() {
    setPhoto(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  async function handleUpload() {
    if (!photo) return;

    setIsUploading(true);
    try {
      await uploadPhoto(photo);
      toast.success("Profile photo updated");
      cancelPhoto();
      await fetchProfile();
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setIsUploading(false);
    }
  }

  if (isLoading) {
    return (
      <div className="w-full max-w-2xl">
        <PostSkeleton />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-10 text-center">
        <p className="font-bold text-slate-900">We couldn't load your profile</p>
        <p className="mt-1 text-sm text-slate-500">Refresh the page to try again.</p>
      </div>
    );
  }

  return (
    <div className="flex w-full max-w-2xl flex-col gap-4">
      {/* Header card */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="h-32 bg-main-dark" />

        <div className="px-6 pb-6">
          <div className="-mt-12 flex items-end justify-between">
            <UserAvatar user={user} size={96} className="ring-4 ring-white" />

            <div className="flex items-center gap-2">
              <Link
                to="/change-password"
                className="flex items-center gap-2 rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                <Lock1 size="16" /> Change password
              </Link>
            </div>
          </div>

          <h1 className="mt-3 text-2xl font-extrabold text-slate-900">{user.name}</h1>
          {user.username && <p className="text-slate-500">@{user.username}</p>}
          {user.email && <p className="mt-1 text-sm text-slate-500">{user.email}</p>}

          {/* Change photo */}
          <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-4">
            <label className="flex cursor-pointer items-center gap-2 rounded-full bg-main-soft px-4 py-2 text-sm font-semibold text-main hover:bg-violet-100">
              <Camera size="18" />
              Choose new photo
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={(e) => setPhoto(e.target.files?.[0] ?? null)}
                className="sr-only"
              />
            </label>

            {photo && (
              <>
                <span className="max-w-[10rem] truncate text-sm text-slate-600">{photo.name}</span>
                <button
                  onClick={handleUpload}
                  disabled={isUploading}
                  className="rounded-full bg-main px-4 py-2 text-sm font-semibold text-white hover:bg-main-dark disabled:opacity-60"
                >
                  {isUploading ? "Saving..." : "Save photo"}
                </button>
                <button
                  onClick={cancelPhoto}
                  className="text-sm font-semibold text-slate-500 hover:text-slate-900"
                >
                  Cancel
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* My posts */}
      <h2 className="px-1 font-bold text-slate-900">Posts ({posts.length})</h2>

      {posts.length === 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <p className="font-bold text-slate-900">No posts yet</p>
          <p className="mt-1 text-sm text-slate-500">
            Posts you share will show up here.{" "}
            <Link to="/" className="font-semibold text-main hover:underline">
              Write your first post
            </Link>
          </p>
        </div>
      )}

      {posts.map((post) => (
        <PostCard
          key={post._id}
          post={post}
          onDeleted={(id) => setPosts((prev) => prev.filter((p) => p._id !== id))}
        />
      ))}
    </div>
  );
}
