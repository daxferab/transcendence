import { Outlet } from "react-router-dom";
import Header from "../components/Header";

function AppLayout() {
  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <Header className="h-15 w-3xl mx-auto"/>
      <div className="h-full grid overflow-hidden">
         <Outlet />
      </div>
    </div>
  );
}

export default AppLayout;
