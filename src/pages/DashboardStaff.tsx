import { useState } from "react";
import { toast } from "react-toastify";
import { FiTrash2, FiUserPlus, FiUsers, FiSearch } from "react-icons/fi";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { useUsersList, useAddStaff, useDeleteUser } from "@/lib/queries";

interface StaffMember {
  _id: string;
  name: string;
  email: string;
  role: string;
  createdAt?: string;
}

const DashboardStaff = () => {
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "staff",
  });

  const currentUserRole = localStorage.getItem("role");

  const { data: staff = [], isLoading, isError, refetch } = useUsersList({
    type: "staff",
    search: search || undefined,
  });

  const addStaffMutation = useAddStaff();
  const deleteUserMutation = useDeleteUser();

  const handleSearch = () => {
    setSearch(searchInput.trim());
  };

  const handleAddStaff = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.password) {
      toast.error("يرجى ملء جميع الحقول");
      return;
    }

    try {
      await addStaffMutation.mutateAsync({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
        role: form.role,
      });
      toast.success("تم إضافة الموظف بنجاح");
      setModalOpen(false);
      setForm({ name: "", email: "", password: "", role: "staff" });
    } catch (error: any) {
      toast.error(error.response?.data?.message || "فشل إضافة الموظف");
    }
  };

  const handleDeleteUser = async (id: string) => {
    if (!confirm("هل أنت متأكد من حذف هذا الموظف؟")) return;

    try {
      await deleteUserMutation.mutateAsync(id);
      toast.success("تم حذف الموظف بنجاح");
    } catch (error: any) {
      toast.error(error.response?.data?.message || "فشل الحذف");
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
                placeholder="بحث في الموظفين بالاسم أو البريد..."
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
            <span className="hidden md:inline-flex px-3 py-1.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold">
              {staff.length} موظف
            </span>
          </div>

          {currentUserRole === "admin" && (
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="bg-slate-900 text-white px-5 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-slate-800 transition-colors justify-center whitespace-nowrap cursor-pointer"
            >
              <FiUserPlus className="text-lg" />
              إضافة موظف جديد
            </button>
          )}
        </div>

        {isLoading ? (
          <div className="space-y-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-16 bg-slate-100 rounded-xl animate-pulse" />
            ))}
          </div>
        ) : isError ? (
          <div className="text-center py-16">
            <p className="text-red-500 text-base font-bold mb-4">حدث خطأ في تحميل قائمة الموظفين</p>
            <button
              type="button"
              onClick={() => refetch()}
              className="bg-slate-900 text-white px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-slate-800 cursor-pointer"
            >
              إعادة المحاولة
            </button>
          </div>
        ) : staff.length === 0 ? (
          <div className="text-center py-16 bg-slate-50/70 rounded-xl border border-dashed border-slate-200">
            <FiUsers className="text-5xl text-slate-300 mx-auto mb-4" />
            <p className="text-slate-500 text-base font-bold">لا يوجد موظفون مطابقون</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/60">
                  <th className="text-right py-3.5 px-4 text-xs font-bold text-slate-500">الموظف</th>
                  <th className="text-right py-3.5 px-4 text-xs font-bold text-slate-500">البريد الإلكتروني</th>
                  <th className="text-right py-3.5 px-4 text-xs font-bold text-slate-500">الدور</th>
                  <th className="text-right py-3.5 px-4 text-xs font-bold text-slate-500">تاريخ الإضافة</th>
                  {currentUserRole === "admin" && (
                    <th className="text-right py-3.5 px-4 text-xs font-bold text-slate-500">إجراءات</th>
                  )}
                </tr>
              </thead>
              <tbody>
                {staff.map((member: StaffMember) => (
                  <tr key={member._id} className="border-b border-slate-100 hover:bg-slate-50/60 transition-colors">
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-slate-900 text-white flex items-center justify-center text-xs font-bold shrink-0">
                          {member.name?.charAt(0)?.toUpperCase() || "?"}
                        </div>
                        <span className="text-sm font-bold text-slate-900">{member.name}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-sm text-slate-500">{member.email}</td>
                    <td className="py-4 px-4">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${
                          member.role === "admin"
                            ? "bg-purple-50 text-purple-700 border border-purple-100"
                            : "bg-blue-50 text-blue-700 border border-blue-100"
                        }`}
                      >
                        {member.role === "admin" ? "مدير" : "موظف"}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-xs text-slate-500">
                      {member.createdAt
                        ? new Date(member.createdAt).toLocaleDateString("ar-LY")
                        : "—"}
                    </td>
                    {currentUserRole === "admin" && (
                      <td className="py-4 px-4">
                        {member.role !== "admin" ? (
                          <button
                            type="button"
                            onClick={() => handleDeleteUser(member._id)}
                            disabled={deleteUserMutation.isPending}
                            className="p-2 text-red-500 hover:bg-red-50 rounded-xl transition-colors cursor-pointer disabled:opacity-50"
                            title="حذف"
                          >
                            <FiTrash2 />
                          </button>
                        ) : (
                          <span className="text-xs text-slate-400">—</span>
                        )}
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="max-w-md bg-white p-0 overflow-hidden border-none rounded-2xl">
          <DialogHeader className="p-5 border-b border-slate-100">
            <DialogTitle className="text-lg font-bold text-slate-900">إضافة موظف جديد</DialogTitle>
          </DialogHeader>

          <form onSubmit={handleAddStaff} className="p-5 space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">الاسم</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-slate-900 focus:bg-white"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">البريد الإلكتروني</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-slate-900 focus:bg-white"
                dir="ltr"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">كلمة المرور</label>
              <input
                type="password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-slate-900 focus:bg-white"
                dir="ltr"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">الدور</label>
              <select
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-slate-900"
              >
                <option value="staff">موظف (Staff)</option>
                <option value="admin">مدير (Admin)</option>
              </select>
            </div>

            <div className="flex gap-3 pt-4">
              <button
                type="submit"
                disabled={addStaffMutation.isPending}
                className="flex-1 bg-slate-900 text-white py-3 rounded-xl text-sm font-bold hover:bg-slate-800 disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
              >
                {addStaffMutation.isPending && <AiOutlineLoading3Quarters className="animate-spin" />}
                إضافة
              </button>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-6 py-3 border border-slate-200 rounded-xl text-sm font-bold hover:bg-slate-50 cursor-pointer"
              >
                إلغاء
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default DashboardStaff;
