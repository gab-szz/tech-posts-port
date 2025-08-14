import Menu from "../Menu";
import { Outlet } from "react-router-dom";

const Layout = () => (
  <>
    <Menu />
    <Outlet />
  </>
);

export default Layout;
