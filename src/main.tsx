import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import "./index.css";
import { router } from "./Routing/AppRouting/AppRouting";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
    {/* one toast container for the whole app */}
    <ToastContainer position="bottom-right" autoClose={3000} theme="light" />
  </StrictMode>,
);
