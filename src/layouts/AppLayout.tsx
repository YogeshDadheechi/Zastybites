import { Outlet } from "react-router-dom";
import BottomTabs from "@/components/BottomTabs";

const AppLayout = () => (
  <div className="min-h-screen bg-background max-w-md mx-auto relative">
    <Outlet />
    <BottomTabs />
  </div>
);

export default AppLayout;
