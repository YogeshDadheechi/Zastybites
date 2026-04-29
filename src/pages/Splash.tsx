import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "@/assets/logo.png";

const Splash = () => {
  const navigate = useNavigate();
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const timer1 = setTimeout(() => setFadeOut(true), 2000);
    const timer2 = setTimeout(() => navigate("/login"), 2500);
    return () => { clearTimeout(timer1); clearTimeout(timer2); };
  }, [navigate]);

  return (
    <div className={`fixed inset-0 flex flex-col items-center justify-center bg-primary transition-opacity duration-500 ${fadeOut ? "opacity-0" : "opacity-100"}`}>
      <div className="animate-bounce-slow">
        <img src={logo} alt="FoodDash" width={120} height={120} className="rounded-3xl shadow-2xl" />
      </div>
      <h1 className="mt-6 text-4xl font-black text-primary-foreground tracking-tight">FoodDash</h1>
      <p className="mt-2 text-primary-foreground/80 font-semibold text-lg">Delicious food, delivered fast</p>
      <div className="mt-10 flex gap-1.5">
        {[0, 1, 2].map(i => (
          <div key={i} className="h-2.5 w-2.5 rounded-full bg-primary-foreground/60 animate-pulse" style={{ animationDelay: `${i * 0.3}s` }} />
        ))}
      </div>
    </div>
  );
};

export default Splash;
