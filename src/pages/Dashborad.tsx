import { Link } from "react-router-dom";
import BarChar from "@/components/BarChart";
import State from "../components/State";
import PaymentTable from "@/components/PaymentTable";
import OrderTable from "@/components/OrderTable";
import MostBuyTable from "@/components/MostBuyTable";
import { useDashboardStats } from "@/lib/queries";
import { GiTakeMyMoney } from "react-icons/gi";
import { FiShoppingBag, FiRefreshCw, FiClock, FiCheckCircle, FiTruck } from "react-icons/fi";
import { BsBoxSeam } from "react-icons/bs";
import { FaUser } from "react-icons/fa";

const Dashborad = () => {
  const { data, isLoading, isError, refetch, isFetching } = useDashboardStats();

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="h-24 bg-white rounded-2xl animate-pulse border border-slate-200/70" />
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-28 bg-white rounded-2xl animate-pulse border border-slate-200/70" />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">
          <div className="lg:col-span-2 h-80 bg-white rounded-2xl animate-pulse border border-slate-200/70" />
          <div className="lg:col-span-2 h-80 bg-white rounded-2xl animate-pulse border border-slate-200/70" />
          <div className="lg:col-span-2 h-72 bg-white rounded-2xl animate-pulse border border-slate-200/70" />
          <div className="lg:col-span-2 h-72 bg-white rounded-2xl animate-pulse border border-slate-200/70" />
        </div>
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200/80 p-12 text-center shadow-xs">
        <p className="text-red-500 text-lg font-bold mb-4">
          حدث خطأ في تحميل بيانات لوحة التحكم
        </p>
        <button
          type="button"
          onClick={() => refetch()}
          className="bg-slate-900 text-white px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-slate-800 transition-colors cursor-pointer"
        >
          إعادة المحاولة
        </button>
      </div>
    );
  }

  const stats = data.stats || {
    totalRevenue: 0,
    totalOrders: 0,
    totalProducts: 0,
    totalUsers: 0,
    pendingOrders: 0,
    processingOrders: 0,
    deliveredOrders: 0,
  };

  const cards = [
    {
      titleState: "إجمالي الإيرادات",
      numbers: stats.totalRevenue || 0,
      icon: <GiTakeMyMoney className="text-2xl" />,
      riyal: true,
      subtitle: "من المدفوعات المؤكدة",
      accentClass: "bg-emerald-50 text-emerald-700 border border-emerald-100",
    },
    {
      titleState: "إجمالي الطلبات",
      numbers: stats.totalOrders || 0,
      icon: <FiShoppingBag className="text-2xl" />,
      riyal: false,
      subtitle: `${stats.pendingOrders || 0} طلب بانتظار المراجعة`,
      accentClass: "bg-blue-50 text-blue-700 border border-blue-100",
    },
    {
      titleState: "المنتجات النشطة",
      numbers: stats.totalProducts || 0,
      icon: <BsBoxSeam className="text-2xl" />,
      riyal: false,
      subtitle: "في كتالوج المتجر",
      accentClass: "bg-amber-50 text-amber-700 border border-amber-100",
    },
    {
      titleState: "العملاء المسجلون",
      numbers: stats.totalUsers || 0,
      icon: <FaUser className="text-xl" />,
      riyal: false,
      subtitle: "حسابات المتسوقين",
      accentClass: "bg-purple-50 text-purple-700 border border-purple-100",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Executive Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-l from-[#0F172A] via-[#1E293B] to-[#0F172A] text-white p-6 sm:p-7 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="inline-block text-[11px] font-bold px-3 py-1 rounded-full bg-amber-400/15 text-amber-300 border border-amber-400/20 mb-2">
              بيانات مباشرة من قاعدة البيانات
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold">
              مرحباً بك في مركز إدارة شياكتك
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm mt-1">
              تابع المبيعات، أكد مدفوعات الدفع عند التوصيل، وأدر المنتجات والطلبات من مكان واحد.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => refetch()}
              disabled={isFetching}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors cursor-pointer disabled:opacity-60"
            >
              <FiRefreshCw className={isFetching ? "animate-spin" : ""} />
              تحديث البيانات
            </button>
            <Link
              to="/dashboard/orders"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-slate-900 hover:bg-slate-100 text-xs font-bold transition-colors"
            >
              إدارة الطلبات
            </Link>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {cards.map((card, index) => (
          <State
            key={index}
            titleState={card.titleState}
            numbers={card.numbers}
            icon={card.icon}
            riyal={card.riyal}
            subtitle={card.subtitle}
            accentClass={card.accentClass}
          />
        ))}
      </div>

      {/* Order Status Pipeline Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200/80 p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <FiClock className="text-lg" />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-bold">طلبات قيد الانتظار</p>
              <p className="text-lg font-extrabold text-slate-900">{stats.pendingOrders || 0}</p>
            </div>
          </div>
          <Link to="/dashboard/orders" className="text-xs font-bold text-amber-600 hover:underline">
            مراجعة
          </Link>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <FiTruck className="text-lg" />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-bold">قيد المعالجة</p>
              <p className="text-lg font-extrabold text-slate-900">{stats.processingOrders || 0}</p>
            </div>
          </div>
          <Link to="/dashboard/orders" className="text-xs font-bold text-blue-600 hover:underline">
            متابعة
          </Link>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <FiCheckCircle className="text-lg" />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-bold">تم التوصيل</p>
              <p className="text-lg font-extrabold text-slate-900">{stats.deliveredOrders || 0}</p>
            </div>
          </div>
          <Link to="/dashboard/orders" className="text-xs font-bold text-emerald-600 hover:underline">
            التفاصيل
          </Link>
        </div>
      </div>

      {/* Charts & Tables Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">
        <BarChar data={data.chartData || []} />
        <PaymentTable payments={data.recentPayments || []} />
        <OrderTable orders={data.recentOrders || []} />
        <MostBuyTable mostBuy={data.topProducts || []} />
      </div>
    </div>
  );
};

export default Dashborad;
