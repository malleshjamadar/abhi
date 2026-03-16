import { Compass, Heart, Home, MessageCircle, PlusSquare, Search, User } from "lucide-react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { Avatar } from "./Avatar.jsx";

const navItems = [
  { to: "/", label: "Home", icon: Home },
  { to: "/explore", label: "Explore", icon: Compass },
  { to: "/search", label: "Search", icon: Search },
  { to: "/messages", label: "Messages", icon: MessageCircle },
  { to: "/notifications", label: "Notifications", icon: Heart },
  { to: "/create", label: "Create", icon: PlusSquare }
];

export const Sidebar = () => {
  const { user } = useAuth();

  return (
    <aside className="sticky top-0 hidden h-screen w-72 flex-col justify-between border-r border-slate-200 bg-white/80 px-6 py-8 backdrop-blur dark:border-slate-800 dark:bg-slate-950/85 lg:flex">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">SnapNest</h1>
        <nav className="mt-10 space-y-2">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition ${
                  isActive
                    ? "bg-brand-500 text-white"
                    : "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-900"
                }`
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>
      </div>

      <NavLink
        to={`/profile/${user?.username ?? "me"}`}
        className="flex items-center gap-3 rounded-2xl border border-slate-200 px-4 py-3 dark:border-slate-800"
      >
        <Avatar src={user?.avatarUrl} alt={user?.username} />
        <div>
          <p className="text-sm font-semibold">{user?.username}</p>
          <p className="text-xs text-slate-500">{user?.fullName}</p>
        </div>
        <User size={16} className="ml-auto text-slate-400" />
      </NavLink>
    </aside>
  );
};
