import { ChevronRight, MapPin, CreditCard, Bell, HelpCircle, Shield, LogOut, Heart, Gift } from "lucide-react";
import { useNavigate } from "react-router-dom";

const menuItems = [
  { icon: Heart, label: "Favorites", info: "12 places" },
  { icon: MapPin, label: "Addresses", info: "2 saved" },
  { icon: CreditCard, label: "Payment Methods", info: "Visa •••• 4242" },
  { icon: Gift, label: "Promotions", info: "3 active" },
  { icon: Bell, label: "Notifications", info: "" },
  { icon: Shield, label: "Privacy & Security", info: "" },
  { icon: HelpCircle, label: "Help & Support", info: "" },
];

const ProfilePage = () => {
  const navigate = useNavigate();

  return (
    <div className="pb-24 px-5 pt-6">
      {/* Profile Header */}
      <div className="flex items-center gap-4 mb-8">
        <div className="h-18 w-18 rounded-full bg-primary flex items-center justify-center text-3xl font-black text-primary-foreground shadow-lg shadow-primary/30">
          J
        </div>
        <div>
          <h1 className="text-xl font-black text-foreground">John Doe</h1>
          <p className="text-sm text-muted-foreground font-medium">john@example.com</p>
          <button className="text-sm font-bold text-primary mt-0.5">Edit Profile</button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 mb-8">
        {[
          { value: "28", label: "Orders" },
          { value: "$342", label: "Spent" },
          { value: "4.9", label: "Rating" },
        ].map(stat => (
          <div key={stat.label} className="rounded-2xl bg-card border border-border p-3.5 text-center">
            <p className="text-xl font-black text-primary">{stat.value}</p>
            <p className="text-xs font-semibold text-muted-foreground mt-0.5">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Menu */}
      <div className="flex flex-col gap-1">
        {menuItems.map(item => (
          <button key={item.label} className="flex items-center gap-3.5 rounded-xl p-3.5 hover:bg-secondary transition-colors">
            <div className="h-10 w-10 rounded-xl bg-secondary flex items-center justify-center">
              <item.icon className="h-5 w-5 text-foreground" />
            </div>
            <div className="flex-1 text-left">
              <p className="font-bold text-foreground">{item.label}</p>
              {item.info && <p className="text-xs text-muted-foreground font-medium">{item.info}</p>}
            </div>
            <ChevronRight className="h-5 w-5 text-muted-foreground" />
          </button>
        ))}
      </div>

      <button onClick={() => navigate("/login")} className="mt-6 flex items-center justify-center gap-2 w-full rounded-xl border border-destructive/20 p-3.5 text-destructive font-bold hover:bg-destructive/5 transition-colors">
        <LogOut className="h-5 w-5" />
        Sign Out
      </button>
    </div>
  );
};

export default ProfilePage;
