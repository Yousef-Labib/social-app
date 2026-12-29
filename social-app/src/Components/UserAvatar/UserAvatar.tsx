import type { User } from "../../Interfaces/api.interface";

interface UserAvatarProps {
  user?: User | null;
  size?: number; // in pixels
  className?: string;
}

// Shows the user photo, or the first letter of the name if there is no photo
export default function UserAvatar({ user, size = 40, className = "" }: UserAvatarProps) {
  const style = { width: size, height: size, fontSize: size * 0.4 };

  if (user?.photo) {
    return (
      <img
        src={user.photo}
        alt={user.name}
        style={style}
        className={`shrink-0 rounded-full bg-slate-200 object-cover ${className}`}
      />
    );
  }

  return (
    <div
      style={style}
      className={`flex shrink-0 items-center justify-center rounded-full bg-main-soft font-bold text-main ${className}`}
      aria-label={user?.name}
    >
      {user?.name?.charAt(0).toUpperCase() ?? "?"}
    </div>
  );
}
