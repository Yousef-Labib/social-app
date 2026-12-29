import { useEffect, useRef, useState } from "react";
import { CloseCircle, Gallery } from "iconsax-reactjs";
import { toast } from "react-toastify";
import UserAvatar from "../UserAvatar/UserAvatar";
import { createPost } from "../../Services/posts.services";
import { getCurrentUser, getErrorMessage } from "../../Services/helpers";

interface CreatePostProps {
  onCreated: () => void; // the parent reloads the posts after a new post is created
}

export default function CreatePost({ onCreated }: CreatePostProps) {
  const user = getCurrentUser();

  const [body, setBody] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // make a preview url for the chosen image, and clean it when it changes
  useEffect(() => {
    if (!image) {
      setPreview("");
      return;
    }
    const url = URL.createObjectURL(image);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [image]);

  function removeImage() {
    setImage(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!body.trim() && !image) {
      toast.error("Write something or add a photo to post");
      return;
    }

    const formData = new FormData();
    if (body.trim()) formData.append("body", body.trim());
    if (image) formData.append("image", image);

    setIsLoading(true);
    try {
      await createPost(formData);
      toast.success("Post published");
      setBody("");
      removeImage();
      onCreated();
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-slate-200 bg-white p-4">
      <div className="flex gap-3">
        <UserAvatar user={user} size={44} />
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder={`What's on your mind, ${user?.name?.split(" ")[0] ?? "there"}?`}
          rows={2}
          aria-label="Post text"
          className="flex-1 resize-none rounded-xl bg-slate-100 px-4 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-500 focus:bg-white focus:ring-2 focus:ring-main/40"
        />
      </div>

      {preview && (
        <div className="relative mt-3">
          <img src={preview} alt="Selected" className="max-h-80 w-full rounded-xl object-cover" />
          <button
            type="button"
            onClick={removeImage}
            aria-label="Remove photo"
            className="absolute top-2 right-2 rounded-full bg-white/90 p-1 text-slate-700 shadow hover:bg-white"
          >
            <CloseCircle size="24" variant="Bold" />
          </button>
        </div>
      )}

      <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3">
        <label className="flex cursor-pointer items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100">
          <Gallery size="20" className="text-emerald-600" />
          Photo
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files?.[0] ?? null)}
            className="sr-only"
          />
        </label>

        <button
          type="submit"
          disabled={isLoading}
          className="rounded-full bg-main px-6 py-2 text-sm font-semibold text-white transition hover:bg-main-dark disabled:opacity-60"
        >
          {isLoading ? "Posting..." : "Post"}
        </button>
      </div>
    </form>
  );
}
