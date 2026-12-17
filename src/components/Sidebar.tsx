import { Link, useLocation } from "react-router-dom";
import logo from "../assets/logo.png";
import { LuLayoutDashboard } from "react-icons/lu";
import { FiShoppingBag, FiLogOut, FiX, FiExternalLink } from "react-icons/fi";
import { BsBoxSeam } from "react-icons/bs";
import { FaMoneyBills } from "react-icons/fa6";
import { FaUsers, FaUserShield } from "react-icons/fa";

const navItems = [
  {
    title: "لوحة التحكم",
    href: "/dashboard",
    icon: LuLayoutDashboard,
  },
  {
    title: "المنتجات",
    href: "/dashboard/products",
    icon: BsBoxSeam,
  },
  {
    title: "الطلبات",
    href: "/dashboard/orders",
    icon: FiShoppingBag,
  },
  {
    title: "المدفوعات",
    href: "/dashboard/payments",
    icon: FaMoneyBills,
  },
  {
    title: "المستخدمين",
    href: "/dashboard/users",
    icon: FaUsers,
  },
  {
    title: "الموظفين",
    href: "/dashboard/staff",
    icon: FaUserShield,
  },
];

interface SidebarProps {
  mobileOpen?: boolean;
  onClose?: () => void;
}

const Sidebar = ({ mobileOpen = false, onClose }: SidebarProps) => {
  const { pathname } = useLocation();
  const role = localStorage.getItem("role");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("user");
    window.location.href = "/dashboard/login";
  };

  const SidebarContent = (
    <div className="h-full flex flex-col bg-[#0F172A] text-white w-72 select-none">
      {/* Brand */}
      <div className="flex items-center justify-between px-6 py-6 border-b border-white/10">
        <Link to="/dashboard" className="flex items-center gap-3" onClick={onClose}>
          <div className="bg-white rounded-xl p-1.5 w-11 h-11 flex items-center justify-center shrink-0">
            <img src={logo} alt="شياكتك" className="w-full h-full object-contain" />
          </div>
          <div>
            <p className="font-bold text-base tracking-wide text-white">شياكتك</p>
            <p className="text-[11px] text-amber-400 font-medium">إدارة المتجر</p>
          </div>
        </Link>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="lg:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10"
          >
            <FiX className="text-xl" />
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
        <p className="px-3 pb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
          القائمة الرئيسية
        </p>
        {navItems.map((item) => {
          if (item.href === "/dashboard/staff" && role !== "admin") return null;
          const Icon = item.icon;
          const isActive =
            pathname === item.href ||
            (item.href === "/dashboard/users" && pathname.startsWith("/dashboard/users/"));
          return (
            <Link
              key={item.href}
              to={item.href}
              onClick={onClose}
              className={`flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-bold transition-all duration-200 ${
                isActive
                  ? "bg-white text-slate-900 shadow-lg shadow-black/20"
                  : "text-slate-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon className={`text-lg shrink-0 ${isActive ? "text-slate-900" : "text-slate-400"}`} />
              <span>{item.title}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer Actions */}
      <div className="p-4 border-t border-white/10 space-y-2">
        <Link
          to="/"
          onClick={onClose}
          className="sm:hidden w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 text-slate-200 text-sm font-bold hover:bg-white/15 transition-colors"
        >
          <FiExternalLink />
          عرض المتجر
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl bg-red-500/10 text-red-400 hover:bg-red-500/20 hover:text-red-300 text-sm font-bold transition-colors cursor-pointer"
        >
          <FiLogOut className="text-base" />
          تسجيل الخروج
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside className="hidden lg:block sticky top-0 h-screen shrink-0">
        {SidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            onClick={onClose}
          />
          <div className="relative z-10 h-full">{SidebarContent}</div>
        </div>
      )}
    </>
  );
};

export default Sidebar;
