import { Home, Search, ClipboardList, User } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

const tabs = [
  { path: "/app", icon: Home, label: "Home" },
  { path: "/app/search", icon: Search, label: "Search" },
  { path: "/app/history", icon: ClipboardList, label: "Orders" },
  { path: "/app/profile", icon: User, label: "Profile" },
];

const BottomTabs = () => {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border px-2 pb-[env(safe-area-inset-bottom)]">
      <div className="flex justify-around">
        {tabs.map(tab => {
          const active = location.pathname === tab.path;
          return (
            <button
              key={tab.path}
              onClick={() => navigate(tab.path)}
              className={`flex flex-col items-center gap-0.5 py-2.5 px-4 transition-colors ${active ? "text-primary" : "text-muted-foreground"}`}
            >
              <tab.icon className={`h-6 w-6 ${active ? "stroke-[2.5]" : ""}`} />
              <span className={`text-xs font-bold ${active ? "" : "font-semibold"}`}>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomTabs;
