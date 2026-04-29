import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Eye, EyeOff, Mail, Lock, User } from "lucide-react";
import logo from "@/assets/logo.png";

const Signup = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/app");
  };

  return (
    <div className="flex min-h-screen flex-col bg-background px-6 py-10">
      <div className="flex flex-col items-center mb-8">
        <img src={logo} alt="FoodDash" width={72} height={72} className="rounded-2xl shadow-lg" />
        <h1 className="mt-4 text-3xl font-black text-foreground">Create Account</h1>
        <p className="mt-1 text-muted-foreground font-medium">Sign up to start ordering</p>
      </div>

      <form onSubmit={handleSignup} className="flex flex-col gap-4">
        <div className="relative">
          <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input placeholder="Full name" className="pl-11 h-13 rounded-xl text-base" />
        </div>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input placeholder="Email address" type="email" className="pl-11 h-13 rounded-xl text-base" />
        </div>
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input placeholder="Password" type={showPassword ? "text" : "password"} className="pl-11 pr-11 h-13 rounded-xl text-base" />
          <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
            {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
          </button>
        </div>

        <Button type="submit" size="lg" className="h-13 rounded-xl text-base font-bold shadow-lg shadow-primary/30 mt-2">
          Create Account
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        By signing up, you agree to our <span className="font-semibold text-foreground">Terms</span> and <span className="font-semibold text-foreground">Privacy Policy</span>
      </p>

      <p className="mt-6 text-center text-muted-foreground font-medium">
        Already have an account?{" "}
        <Link to="/login" className="font-bold text-primary">Sign In</Link>
      </p>
    </div>
  );
};

export default Signup;
