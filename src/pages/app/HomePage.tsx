import { MapPin, Bell, Star, Clock, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import heroBurger from "@/assets/hero-burger.jpg";
import pizza from "@/assets/pizza.jpg";
import sushi from "@/assets/sushi.jpg";

const categories = [
  { emoji: "🍔", label: "Burger" },
  { emoji: "🍕", label: "Pizza" },
  { emoji: "🍣", label: "Sushi" },
  { emoji: "🌮", label: "Tacos" },
  { emoji: "🥗", label: "Salad" },
  { emoji: "🍜", label: "Noodles" },
];

const restaurants = [
  { name: "Burger Palace", rating: 4.8, time: "20-30 min", delivery: "Free", image: heroBurger, tags: ["Burgers", "American"] },
  { name: "Pizza Roma", rating: 4.6, time: "25-35 min", delivery: "$2.99", image: pizza, tags: ["Pizza", "Italian"] },
  { name: "Sushi Master", rating: 4.9, time: "30-40 min", delivery: "$1.99", image: sushi, tags: ["Sushi", "Japanese"] },
];

const HomePage = () => {
  return (
    <div className="pb-24">
      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-6 pb-3">
        <div>
          <p className="text-sm font-semibold text-muted-foreground">Deliver to</p>
          <button className="flex items-center gap-1 font-bold text-foreground">
            <MapPin className="h-4 w-4 text-primary" />
            <span>Home - 123 Main St</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
        <button className="relative rounded-full bg-secondary p-2.5">
          <Bell className="h-5 w-5 text-foreground" />
          <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-primary text-[10px] font-bold text-primary-foreground flex items-center justify-center">3</span>
        </button>
      </div>

      {/* Promo Banner */}
      <div className="mx-5 mt-3 rounded-2xl bg-primary overflow-hidden relative h-40">
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-transparent z-10" />
        <img src={heroBurger} alt="Promo" className="absolute right-0 top-0 h-full w-2/3 object-cover" />
        <div className="relative z-20 p-5 flex flex-col justify-center h-full">
          <Badge className="w-fit bg-primary-foreground/20 text-primary-foreground border-0 font-bold text-xs mb-2">30% OFF</Badge>
          <h2 className="text-xl font-black text-primary-foreground leading-tight">Today's Special<br />Double Burger</h2>
          <button className="mt-3 rounded-full bg-primary-foreground px-4 py-1.5 text-xs font-bold text-primary w-fit">Order Now</button>
        </div>
      </div>

      {/* Categories */}
      <div className="mt-6 px-5">
        <h3 className="text-lg font-extrabold text-foreground mb-3">Categories</h3>
        <div className="flex gap-3 overflow-x-auto pb-2 -mx-5 px-5 scrollbar-hide">
          {categories.map(c => (
            <button key={c.label} className="flex flex-col items-center gap-1.5 min-w-[64px]">
              <div className="h-14 w-14 rounded-2xl bg-secondary flex items-center justify-center text-2xl shadow-sm">
                {c.emoji}
              </div>
              <span className="text-xs font-bold text-foreground">{c.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Popular Restaurants */}
      <div className="mt-6 px-5">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-extrabold text-foreground">Popular Near You</h3>
          <button className="text-sm font-bold text-primary">See All</button>
        </div>
        <div className="flex flex-col gap-4">
          {restaurants.map(r => (
            <div key={r.name} className="rounded-2xl bg-card border border-border overflow-hidden shadow-sm">
              <div className="relative h-36">
                <img src={r.image} alt={r.name} className="h-full w-full object-cover" loading="lazy" />
                <div className="absolute top-3 left-3">
                  <Badge className="bg-card/90 text-foreground border-0 font-bold text-xs backdrop-blur-sm gap-1">
                    <Star className="h-3 w-3 fill-warning text-warning" />
                    {r.rating}
                  </Badge>
                </div>
              </div>
              <div className="p-3.5">
                <h4 className="font-extrabold text-foreground">{r.name}</h4>
                <div className="mt-1 flex items-center gap-3 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{r.time}</span>
                  <span className="font-semibold text-accent">{r.delivery === "Free" ? "Free Delivery" : `Delivery ${r.delivery}`}</span>
                </div>
                <div className="mt-2 flex gap-2">
                  {r.tags.map(tag => (
                    <Badge key={tag} variant="secondary" className="text-xs font-semibold">{tag}</Badge>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomePage;
