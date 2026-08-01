import { Link2 } from "lucide-react";
import { Link } from "react-router-dom";

const Logo = ({ to = "/", variant = "default" }) => {
  const isLight = variant === "light";

  return (
    <Link
      to={to}
      className="flex items-center gap-2.5"
    >
      <div
        className={`flex h-9 w-9 items-center justify-center rounded-xl ${
          isLight ? "bg-white/10 text-blue-300" : "bg-blue-50 text-blue-600"
        }`}
      >
        <Link2 className="h-5 w-5" />
      </div>

      <span
        className={`text-xl font-bold tracking-tight ${
          isLight ? "text-white" : "text-slate-900"
        }`}
      >
        Shortify
      </span>
    </Link>
  );
};

export default Logo;