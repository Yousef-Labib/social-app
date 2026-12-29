
import { createBrowserRouter } from "react-router";
import Layout from "../../Pages/Layout/Layout";
import Login from "../../Pages/Login/Login";
import Register from "../../Pages/Register/Register";
import Posts from "../../Pages/Posts/Posts";
import NotFound from "../../Pages/NotFound/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Posts /> },
      { path: "posts", element: <Posts /> },
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);