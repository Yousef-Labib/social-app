import { Outlet } from "react-router";
import Navbar from "../../Components/Navbar/Navbar";

// Layout for the pages after login: top bar + page content
export default function Layout() {
  return (
    <div className="min-h-screen bg-canvas">
      <Navbar />
      {/* pt = height of the top bar, pb = height of the mobile bottom bar */}
      <main className="mx-auto flex w-full max-w-6xl justify-center px-4 pt-20 pb-24 md:pb-10">
        <Outlet />
      </main>
    </div>
  );
}
