import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./utils/i18n";

import BaseLayout from "./layouts/BaseLayout";
import AppLayout from "./layouts/AppLayout";

import AuthScreen from "./pages/auth/AuthScreen";
import Dashboard from "./pages/Dashboard";
import TimerSession from "./pages/TimerSession";
import PageNotFound from "./pages/PageNotFound";
import Profile from "./pages/Profile";
import EditProfile from "./pages/EditProfile";
import FriendsList from "./pages/FriendsList";
import Leaderboard from "./pages/Leaderboard";
import Achievements from "./pages/achievements/Achievements";

const route = createBrowserRouter([
  {
    element: <BaseLayout />,
    children: [
      { path: "/", element: <AuthScreen /> },
      { path: "/dashboard/session", element: <TimerSession /> },
      {
        element: <AppLayout />,
        children: [
          { path: "/dashboard", element: <Dashboard /> },
          { path: "/profile", element: <Profile /> },
          { path: "/profile/edit", element: <EditProfile /> },
          { path: "/friends", element: <FriendsList /> },
          { path: "/leaderboard", element: <Leaderboard /> },
          { path: "/achievements", element: <Achievements /> },
        ]
      },
      { path: "*", element: <PageNotFound /> }
    ]
  }
]);

function App() {
  return <RouterProvider router={route} />;
}

export default App;
