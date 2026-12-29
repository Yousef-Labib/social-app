import { Link } from "react-router";

export default function NotFound() {
  return (
    <div className="mt-16 w-full max-w-md rounded-2xl border border-slate-200 bg-white p-10 text-center">
      <p className="text-5xl font-extrabold text-main">404</p>
      <h1 className="mt-3 text-lg font-bold text-slate-900">This page doesn't exist</h1>
      <p className="mt-1 text-sm text-slate-500">The link may be broken, or the page was moved.</p>
      <Link
        to="/"
        className="mt-6 inline-block rounded-full bg-main px-6 py-2.5 text-sm font-semibold text-white hover:bg-main-dark"
      >
        Go to home
      </Link>
    </div>
  );
}
