import { Clock, Check, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import heroBurger from "@/assets/hero-burger.jpg";
import pizza from "@/assets/pizza.jpg";
import sushi from "@/assets/sushi.jpg";

const orders = [
  { id: "#FD-2847", restaurant: "Burger Palace", items: "Double Cheeseburger, Fries, Coke", total: "$18.99", date: "Today, 12:30 PM", status: "Delivered", image: heroBurger },
  { id: "#FD-2831", restaurant: "Pizza Roma", items: "Margherita Pizza, Garlic Bread", total: "$24.50", date: "Yesterday, 7:15 PM", status: "Delivered", image: pizza },
  { id: "#FD-2815", restaurant: "Sushi Master", items: "Salmon Roll Set, Miso Soup", total: "$32.00", date: "Mar 28, 1:00 PM", status: "Delivered", image: sushi },
];

const HistoryPage = () => {
  return (
    <div className="pb-24 px-5 pt-6">
      <h1 className="text-2xl font-black text-foreground mb-1">Order History</h1>
      <p className="text-muted-foreground font-medium mb-6">Your past orders</p>

      <div className="flex flex-col gap-4">
        {orders.map(o => (
          <div key={o.id} className="rounded-2xl bg-card border border-border p-4 flex gap-3.5">
            <img src={o.image} alt={o.restaurant} className="h-20 w-20 rounded-xl object-cover flex-shrink-0" loading="lazy" />
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between">
                <h4 className="font-extrabold text-foreground truncate">{o.restaurant}</h4>
                <ChevronRight className="h-5 w-5 text-muted-foreground flex-shrink-0" />
              </div>
              <p className="text-sm text-muted-foreground truncate mt-0.5">{o.items}</p>
              <div className="flex items-center justify-between mt-2">
                <div className="flex items-center gap-2">
                  <Badge className="bg-accent/10 text-accent border-0 font-bold text-xs gap-1">
                    <Check className="h-3 w-3" />{o.status}
                  </Badge>
                  <span className="text-xs text-muted-foreground flex items-center gap-1"><Clock className="h-3 w-3" />{o.date}</span>
                </div>
                <span className="font-extrabold text-foreground">{o.total}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className="mt-6 w-full rounded-xl border-2 border-dashed border-border py-4 text-sm font-bold text-muted-foreground hover:border-primary hover:text-primary transition-colors">
        Load More Orders
      </button>
    </div>
  );
};

export default HistoryPage;
