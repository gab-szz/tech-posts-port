import { createBrowserRouter } from "react-router-dom";
import Layout from "../components/Layout";
import NotFound from "../pages/NotFound";
import Inicio from "../pages/Inicio";
import SobreMim from "../pages/SobreMim";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { path: "", element: <Inicio /> },
      { path: "sobremim", element: <SobreMim /> },
    ],
  },
  { path: "*", element: <NotFound /> },
]);
