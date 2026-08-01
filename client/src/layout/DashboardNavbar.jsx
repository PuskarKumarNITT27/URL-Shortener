import {
  LogOut,
  User,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import Logo from "@/components/common/Logo";
import { useAuthStore } from "@/store/useAuthStore";
import { useUrlStore } from "@/store/useUrlStore";

const DashboardNavbar = () => {
  const navigate = useNavigate();

  const user = useAuthStore(
    (state) => state.user
  );

  const logout = useAuthStore(
    (state) => state.logout
  );

  const resetUrls = useUrlStore(
    (state) => state.resetUrls
  );

  const handleLogout = async () => {
    const success = await logout();

    if (success !== false) {
      resetUrls();
      navigate("/");
    }
  };

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Logo to="/dashboard" />

        <div className="flex items-center gap-4">
          <div className="hidden items-center gap-2 sm:flex">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 text-blue-600">
              <User className="h-4 w-4" />
            </div>

            <div>
              <p className="text-sm font-semibold text-slate-700">
                {user?.name || "User"}
              </p>

              <p className="max-w-40 truncate text-xs text-slate-400">
                {user?.email}
              </p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="flex h-10 items-center gap-2 rounded-lg border border-slate-200 px-3 text-sm font-medium text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
          >
            <LogOut className="h-4 w-4" />

            <span className="hidden sm:inline">
              Logout
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default DashboardNavbar;