import { createBrowserRouter } from "react-router";
import HomePage from "../views/Home";
import AuthPage from "../views/Auth";

const router = createBrowserRouter([
  {
    path: "/",
    Component: HomePage
  },
  {
    path: "/sign-in",
    Component: AuthPage
  },
]);

export default router;