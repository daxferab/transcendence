import { Outlet } from "react-router-dom";
import Footer from "../components/Footer";

function BaseLayout() {
  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <div className="flex-1 grid overflow-hidden">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}

export default BaseLayout;
