import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../Layouts/MainLayout/MainLayout";
import Home from "../Pages/Home/Home";
import NotFound from "../Pages/NotFound/NotFound";
import AuthLayout from "../Layouts/AuthLayout/AuthLayout";
import Login from "../Pages/Auth/login/Login";
import Register from "../Pages/Auth/register/Register";
import MainProtectedRoute from "../Components/Guard/mainProtectedRoute/MainProtectedRoute";
import AuthProtected from "../Components/Guard/authProtected/AuthProtected";
import PostDetails from "../Pages/postDetails/PostDetails";
import Profile from "../Pages/Profile/Profile";

export const routes = createBrowserRouter([
  {
    path: "",
    element: (
      <MainProtectedRoute>
        <MainLayout />
      </MainProtectedRoute>
    ),
    children: [
      { index: true, element: <Home /> },
      { path: "profile", element: <Profile /> },
      { path: "postDetails/:postId", element: <PostDetails /> },
      { index: "*", element: <NotFound /> },
    ],
  },
  {
    path: "auth",
    element: (
      <AuthProtected>
        <AuthLayout />
      </AuthProtected>
    ),
    children: [
      { path: "login", element: <Login /> },
      { path: "signup", element: <Register /> },
    ],
  },
]);
