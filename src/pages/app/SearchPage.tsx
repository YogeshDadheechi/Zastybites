import { useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

const popularSearches = ["Burger", "Pizza", "Sushi", "Tacos", "Pasta", "Salad", "Coffee", "Dessert"];
const cuisines = [
  { emoji: "🇮🇹", label: "Italian" },
  { emoji: "🇯🇵", label: "Japanese" },
  { emoji: "🇲🇽", label: "Mexican" },
  { emoji: "🇮🇳", label: "Indian" },
  { emoji: "🇨🇳", label: "Chinese" },
  { emoji: "🇹🇭", label: "Thai" },
  { emoji: "🇺🇸", label: "American" },
  { emoji: "🇰🇷", label: "Korean" },
];

const SearchPage = () => {
  const [query, setQuery] = useState("");

  return (
    <div className="pb-24 px-5 pt-6">
      <h1 className="text-2xl font-black text-foreground mb-4">Search</h1>
      <div className="relative flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input placeholder="Search food, restaurant..." value={query} onChange={e => setQuery(e.target.value)} className="pl-11 h-12 rounded-xl text-base bg-secondary border-0" />
        </div>
        <button className="h-12 w-12 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/30">
          <SlidersHorizontal className="h-5 w-5 text-primary-foreground" />
        </button>
      </div>

      <div className="mt-6">
        <h3 className="text-base font-extrabold text-foreground mb-3">Popular Searches</h3>
        <div className="flex flex-wrap gap-2">
          {popularSearches.map(s => (
            <Badge key={s} variant="secondary" className="px-4 py-2 text-sm font-semibold cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors rounded-full">{s}</Badge>
          ))}
        </div>
      </div>

      <div className="mt-8">
        <h3 className="text-base font-extrabold text-foreground mb-3">Browse by Cuisine</h3>
        <div className="grid grid-cols-2 gap-3">
          {cuisines.map(c => (
            <button key={c.label} className="flex items-center gap-3 rounded-2xl bg-card border border-border p-4 hover:border-primary transition-colors">
              <span className="text-3xl">{c.emoji}</span>
              <span className="font-bold text-foreground">{c.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SearchPage;
