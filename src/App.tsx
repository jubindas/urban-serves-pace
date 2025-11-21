import { createBrowserRouter, RouterProvider } from "react-router-dom";

import RootLayout from "./components/RootLayout";

import HomePage from "./pages/HomePage";

import WallPainting from "./pages/WallPainting";

import MaidService from "./pages/MaidService";

import HomeCleaning from "./pages/HomeCleaning";

import NotFound from "./components/NotFound";

import Login from "./pages/Login";

function App() {
  const router = createBrowserRouter([
    {
      path: "login",
      element: <Login />,
    },
    {
      path: "/",
      element: <RootLayout />,
      children: [
        {
          index: true,
          element: <HomePage />,
        },
        {
          path: "wall-painting",
          element: <WallPainting />,
        },
        {
          path: "maid-service",
          element: <MaidService />,
        },
        {
          path: "home-cleaning",
          element: <HomeCleaning />,
        },
        {
          path: "*",
          element: <NotFound />,
        },
      ],
    },
  ]);

  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
