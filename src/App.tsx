import { createBrowserRouter, Outlet, ScrollRestoration } from "react-router";
import { RouterProvider } from "react-router/dom";
import Portfolio from "./pages/Portfolio";

function Layout() {
  return (
    <>
      <Outlet />
      <ScrollRestoration />
    </>
  );
}

const router = createBrowserRouter([
  {
    Component: Layout,
    children: [{ path: "/", Component: Portfolio }],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
