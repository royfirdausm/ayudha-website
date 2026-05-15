import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { Equipment } from "./pages/Equipment";
import { Portfolio } from "./pages/Portfolio";
import { Career } from "./pages/Career";
import { Partnership } from "./pages/Partnership";
import { Contact } from "./pages/Contact";
import { Blog } from "./pages/Blog";
import { BlogDetail } from "./pages/BlogDetail";
import { AyudhaAI } from "./pages/AyudhaAI";
import { Login } from "./pages/Login";
import { AdminLogin } from "./pages/AdminLogin";
import { AdminDashboard } from "./pages/AdminDashboard";
import { AdminHome } from "./pages/admin/AdminHome";
import { AdminEquipment } from "./pages/admin/AdminEquipment";
import { AdminBlog } from "./pages/admin/AdminBlog";
import { AdminCareers } from "./pages/admin/AdminCareers";
import { MigrateData } from "./pages/admin/MigrateData";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      {
        index: true,
        Component: Home
      },
      {
        path: "equipment",
        Component: Equipment
      },
      {
        path: "portfolio",
        Component: Portfolio
      },
      {
        path: "career",
        Component: Career
      },
      {
        path: "partnership",
        Component: Partnership
      },
      {
        path: "contact",
        Component: Contact
      },
      {
        path: "blog",
        Component: Blog
      },
      {
        path: "blog/:slug",
        Component: BlogDetail
      },
      {
        path: "ayudha-ai",
        Component: AyudhaAI
      },
      {
        path: "login",
        Component: Login
      },
    ],
  },
  {
    path: "/admin/login",
    Component: AdminLogin,
  },
  {
    path: "/admin",
    Component: AdminDashboard,
    children: [
      {
        index: true,
        Component: AdminHome
      },
      {
        path: "equipment",
        Component: AdminEquipment
      },
      {
        path: "blog",
        Component: AdminBlog
      },
      {
        path: "careers",
        Component: AdminCareers
      },
      {
        path: "migrate",
        Component: MigrateData
      },
    ],
  },
]);
