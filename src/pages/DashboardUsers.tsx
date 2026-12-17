import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import {
  FiSearch,
  FiEye,
  FiTrash2,
  FiUsers,
} from "react-icons/fi";
import { useUsersList, useDeleteUser } from "@/lib/queries";

interface CustomerRow {
  _id: string;
  name: string;
  email: string;
  role: string;
  ordersCount?: number;
  totalSpent?: number;
  lastOrderAt?: string | null;
  createdAt?: string;
}

const DashboardUsers = () => {
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");

  const currentUserRole = localStorage.getItem("role");

  const { data: users = [], isLoading, isError, refetch } = useUsersList({
    type: "users",
    search: search || undefined,
  });

  const deleteUserMutation = useDeleteUser();

  const handleSearch = () => {
    setSearch(searchInput.trim());
  };

  const handleDeleteUser = async (id: string) => {
    if (!confirm("هل أنت متأكد من حذف هذا المستخدم؟")) return;
    try {
      await deleteUserMutation.mutateAsync(id);
      toast.success("تم حذف المستخدم بنجاح");
    } catch (error: any) {
      toast.error(error.response?.data?.message || "فشل حذف المستخدم");
    }
  };

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 sm:p-6">
        <div className="flex flex-col lg:flex-row justify-between items-stretch lg:items-center mb-6 gap-4">
          <div className="flex items-center gap-3 flex-1">
            <div className="relative flex-1 max-w-md">
              <input
                type="text"
                placeholder="بحث عن مستخدم بالاسم أو البريد..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                className="w-full pr-4 pl-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-slate-900 focus:bg-white transition-colors"
              />
              <FiSearch
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 cursor-pointer hover:text-slate-800"
                onClick={handleSearch}
              />
            </div>
            {search && (
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setSearchInput("");
                }}
                className="text-xs text-red-600 font-bold px-3 py-2 rounded-xl bg-red-50 hover:bg-red-100 cursor-pointer"
              >
                مسح
              </button>
            )}
          </div>

          <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold self-start lg:self-auto">
            <FiUsers />
            إجمالي العملاء: {users.length}
          </span>
        </div>

        {isLoading ? (
          <div className="space-y-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-16 bg-slate-100 rounded-xl animate-pulse" />
            ))}
          </div>
        ) : isError ? (
          <div className="text-center py-16">
            <p className="text-red-500 text-base font-bold mb-4">
              حدث خطأ في تحميل قائمة المستخدمين
            </p>
            <button
              type="button"
              onClick={() => refetch()}
              className="bg-slate-900 text-white px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-slate-800 cursor-pointer"
            >
              إعادة المحاولة
            </button>
          </div>
        ) : users.length === 0 ? (
          <div className="text-center py-16 bg-slate-50/70 rounded-xl border border-dashed border-slate-200">
            <FiUsers className="text-5xl text-slate-300 mx-auto mb-4" />
            <p className="text-slate-500 text-base font-bold">لا يوجد مستخدمون</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/60">
                  <th className="text-right py-3.5 px-4 text-xs font-bold text-slate-500">المستخدم</th>
                  <th className="text-right py-3.5 px-4 text-xs font-bold text-slate-500">البريد الإلكتروني</th>
                  <th className="text-right py-3.5 px-4 text-xs font-bold text-slate-500">عدد الطلبات</th>
                  <th className="text-right py-3.5 px-4 text-xs font-bold text-slate-500">إجمالي المدفوع</th>
                  <th className="text-right py-3.5 px-4 text-xs font-bold text-slate-500">تاريخ التسجيل</th>
                  <th className="text-right py-3.5 px-4 text-xs font-bold text-slate-500">إجراءات</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user: CustomerRow) => (
                  <tr
                    key={user._id}
                    className="border-b border-slate-100 hover:bg-slate-50/60 transition-colors"
                  >
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-slate-900 text-white flex items-center justify-center text-xs font-bold shrink-0">
                          {user.name?.charAt(0)?.toUpperCase() || "?"}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-900">{user.name}</p>
                          <p className="text-[11px] font-mono text-slate-400">
                            #{user._id.slice(-6).toUpperCase()}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-sm text-slate-600">{user.email}</td>
                    <td className="py-4 px-4">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700">
                        {user.ordersCount || 0} طلب
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <span className="text-sm font-extrabold text-slate-900">
                        {Number(user.totalSpent || 0).toFixed(2)} ر.س
                      </span>
                    </td>
                    <td className="py-4 px-4 text-xs text-slate-500">
                      {user.createdAt
                        ? new Date(user.createdAt).toLocaleDateString("ar-LY")
                        : "—"}
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-1.5">
                        <Link
                          to={`/dashboard/users/${user._id}`}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition-colors"
                        >
                          <FiEye />
                          تفاصيل المستخدم
                        </Link>
                        {currentUserRole === "admin" && (
                          <button
                            type="button"
                            onClick={() => handleDeleteUser(user._id)}
                            disabled={deleteUserMutation.isPending}
                            className="p-2 text-red-500 hover:bg-red-50 rounded-xl transition-colors cursor-pointer disabled:opacity-50"
                            title="حذف المستخدم"
                          >
                            <FiTrash2 />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardUsers;
