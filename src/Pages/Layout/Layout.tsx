import { Outlet } from "react-router";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Navbar from "../../Components/Navbar/Navbar";

export default function Layout() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-amber-400 justify-center items-center flex">
        <Outlet />
      </div>

      {/* one container for the whole app */}
      <ToastContainer position="bottom-right" autoClose={3000} theme="colored" />
    </>
  );
}