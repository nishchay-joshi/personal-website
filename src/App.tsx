import { createBrowserRouter, Outlet, ScrollRestoration, useLocation } from "react-router";
import { RouterProvider } from "react-router/dom";
import Header from "./components/header/Header";
import { loadBlog } from "./data/blogs";
import Blogs from "./pages/Blogs";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import Portfolio from "./pages/Portfolio";

function Layout() {
  const { pathname } = useLocation();

  return (
    <>
      {pathname !== "/" && <Header />}
      <Outlet />
      <ScrollRestoration />
    </>
  );
}

const router = createBrowserRouter([
  {
    Component: Layout,
    HydrateFallback: () => null,
    children: [
      { path: "/", Component: Home },
      { path: "/portfolio", Component: Portfolio },
      { path: "/blogs", Component: Blogs },
      {
        path: "/blogs/:slug",
        loader: ({ params }) => loadBlog(params.slug!),
        lazy: { Component: async () => (await import("./pages/BlogPost")).default },
      },
      { path: "*", Component: NotFound },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
