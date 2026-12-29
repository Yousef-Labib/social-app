import { Outlet } from "react-router";
import { Figma1 } from "iconsax-reactjs";

// Layout for Login and Register: brand panel on the left, the form on the right
export default function AuthLayout() {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Brand panel (hidden on small screens) */}
      <aside className="hidden flex-col justify-between bg-main-dark p-12 text-white lg:flex">
        <div className="flex items-center gap-2">
          <Figma1 size="36" variant="Bold" color="#ffffff" />
          <span className="text-xl font-bold">Connect</span>
        </div>

        <div>
          <h1 className="max-w-md text-5xl leading-tight font-extrabold">
            Share what's happening with the people who matter.
          </h1>
          <p className="mt-5 max-w-md text-lg text-violet-200">
            Post updates, photos and comments, and keep up with everyone in one place.
          </p>
        </div>

        <p className="text-sm text-violet-300">© {new Date().getFullYear()} Connect</p>
      </aside>

      {/* Form side */}
      <main className="flex items-center justify-center bg-white px-6 py-10 sm:px-10">
        <div className="w-full max-w-md">
          {/* logo shown only on small screens */}
          <div className="mb-8 flex items-center gap-2 lg:hidden">
            <Figma1 size="32" variant="Bold" color="#7c3aed" />
            <span className="text-lg font-bold text-slate-900">Connect</span>
          </div>
          <Outlet />
        </div>
      </main>
    </div>
  );
}
