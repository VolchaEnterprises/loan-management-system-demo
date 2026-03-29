import { createBrowserRouter } from "react-router";
import { PublicLayout } from "./components/PublicLayout";
import { AdminLayout } from "./components/AdminLayout";
import { Calculator } from "./components/Calculator";
import { Dashboard } from "./components/Dashboard";
import { ClientProfile } from "./components/ClientProfile";
import { Collections } from "./components/Collections";
import { DeviceManagement } from "./components/DeviceManagement";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: PublicLayout,
    children: [
      { index: true, Component: Calculator },
    ],
  },
  {
    path: "/admin",
    Component: AdminLayout,
    children: [
      { index: true, Component: Dashboard },
      { path: "client/:id", Component: ClientProfile },
      { path: "collections", Component: Collections },
      { path: "devices", Component: DeviceManagement },
    ],
  },
]);
