import { createBrowserRouter } from "react-router";
import Layout from "../../Pages/Layout/Layout";
import AuthLayout from "../../Pages/Layout/AuthLayout";
import ProtectedRoute from "../../Components/ProtectedRoute/ProtectedRoute";
import Login from "../../Pages/Login/Login";
import Register from "../../Pages/Register/Register";
import Posts from "../../Pages/Posts/Posts";
import PostDetails from "../../Pages/PostDetails/PostDetails";
import Profile from "../../Pages/Profile/Profile";
import ChangePassword from "../../Pages/ChangePassword/ChangePassword";
import NotFound from "../../Pages/NotFound/NotFound";

export const router = createBrowserRouter([
  // Login + Register: split screen without the top bar
  {
    element: <AuthLayout />,
    children: [
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
    ],
  },

  // The rest of the app: top bar + content
  {
    path: "/",
    element: <Layout />,
    children: [
      // pages that need login
      {
        element: <ProtectedRoute />,
        children: [
          { index: true, element: <Posts /> },
          { path: "posts/:postId", element: <PostDetails /> },
          { path: "profile", element: <Profile /> },
          { path: "change-password", element: <ChangePassword /> },
        ],
      },
      { path: "*", element: <NotFound /> },
    ],
  },
]);
