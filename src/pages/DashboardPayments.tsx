import { useState } from "react";
import { useAllPayments, useUpdatePaymentStatus } from "../lib/queries";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { toast } from "react-toastify";
import {
  Copy,
  CreditCard,
  DollarSign,
  AlertCircle,
  CheckCircle2,
  Clock,
  ChevronLeft,
  ChevronRight,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const PAYMENT_STATUS_STYLES: Record<string, string> = {
  paid: "bg-emerald-50 text-emerald-700 border border-emerald-200",
  pending: "bg-amber-50 text-amber-700 border border-amber-200",
  failed: "bg-red-50 text-red-700 border border-red-200",
};

const DashboardPayments = () => {
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState("");
  const [methodFilter, setMethodFilter] = useState("");

  const { data, isLoading, isError } = useAllPayments({
    page,
    limit: 15,
    status: statusFilter || undefined,
    paymentMethod: methodFilter || undefined,
  });

  const updatePaymentMutation = useUpdatePaymentStatus();

  const payments = data?.payments || [];
  const totalPages = data?.totalPages || 1;
  const summary = data?.summary || {
    totalTransactions: data?.totalPayments || 0,
    paidCount: 0,
    pendingCount: 0,
    totalRevenue: 0,
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("تم النسخ");
  };

  const handlePaymentStatusChange = async (orderId: string, newStatus: string) => {
    try {
      await updatePaymentMutation.mutateAsync({
        id: orderId,
        paymentStatus: newStatus,
      });
      toast.success(
        newStatus === "paid"
          ? "تم تأكيد استلام الدفع بنجاح"
          : "تم تحديث حالة الدفع بنجاح"
      );
    } catch {
      toast.error("فشل في تحديث حالة الدفع");
    }
  };

  const getMethodBadge = (method: string) => {
    if (method === "cash") {
      return (
        <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-100 px-2.5 py-1 rounded-full">
          💵 نقدي عند التوصيل
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 text-xs font-bold text-[#635BFF] bg-[#635BFF]/10 border border-[#635BFF]/20 px-2.5 py-1 rounded-full">
        <CreditCard className="w-3 h-3" /> Stripe
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card className="rounded-2xl border-slate-200/80 shadow-xs bg-white">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs font-bold text-slate-500 mb-1">إجمالي المعاملات</div>
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  {summary.totalTransactions}
                </div>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                <CreditCard className="w-6 h-6" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-slate-200/80 shadow-xs bg-white">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs font-bold text-slate-500 mb-1">المدفوعة</div>
                <div className="text-2xl sm:text-3xl font-extrabold text-emerald-600">
                  {summary.paidCount}
                </div>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-slate-200/80 shadow-xs bg-white">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs font-bold text-slate-500 mb-1">بانتظار الدفع</div>
                <div className="text-2xl sm:text-3xl font-extrabold text-amber-600">
                  {summary.pendingCount}
                </div>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
                <Clock className="w-6 h-6" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-slate-200/80 shadow-xs bg-white">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs font-bold text-slate-500 mb-1">الإيرادات المحصلة</div>
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  {Number(summary.totalRevenue || 0).toFixed(2)}
                </div>
                <div className="text-[11px] text-slate-400">ر.س</div>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <DollarSign className="w-6 h-6" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters + Table Card */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div>
            <h2 className="text-base font-bold text-slate-900">سجل المدفوعات</h2>
            <p className="text-xs text-slate-400">
              يمكنك تأكيد الدفع مباشرة لطلبات الدفع عند التوصيل
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(1);
              }}
              className="px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 focus:outline-none focus:border-slate-900"
            >
              <option value="">كل الحالات</option>
              <option value="paid">مدفوع</option>
              <option value="pending">معلق</option>
              <option value="failed">فشل</option>
            </select>

            <select
              value={methodFilter}
              onChange={(e) => {
                setMethodFilter(e.target.value);
                setPage(1);
              }}
              className="px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 focus:outline-none focus:border-slate-900"
            >
              <option value="">كل طرق الدفع</option>
              <option value="cash">نقدي عند التوصيل</option>
              <option value="stripe">Stripe</option>
            </select>
          </div>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-8 h-8 border-4 border-slate-900 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : isError ? (
          <div className="flex flex-col items-center justify-center py-20 text-slate-400">
            <AlertCircle className="w-12 h-12 mb-3 text-red-400" />
            <p className="font-bold">حدث خطأ في جلب البيانات</p>
          </div>
        ) : payments.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-slate-400 bg-slate-50/70 rounded-xl border border-dashed border-slate-200">
            <CreditCard className="w-12 h-12 mb-3" />
            <p className="font-bold text-slate-600">لا توجد معاملات</p>
            <p className="text-xs mt-1">ستظهر المعاملات هنا عند إنشاء الطلبات أو إتمام الدفع</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-slate-100 bg-slate-50/60 hover:bg-slate-50/60">
                  <TableHead className="text-right text-xs font-bold text-slate-500">رقم الطلب</TableHead>
                  <TableHead className="text-right text-xs font-bold text-slate-500">العميل</TableHead>
                  <TableHead className="text-right text-xs font-bold text-slate-500">المبلغ</TableHead>
                  <TableHead className="text-right text-xs font-bold text-slate-500">طريقة الدفع</TableHead>
                  <TableHead className="text-right text-xs font-bold text-slate-500">حالة الدفع</TableHead>
                  <TableHead className="text-right text-xs font-bold text-slate-500">معرف Stripe</TableHead>
                  <TableHead className="text-right text-xs font-bold text-slate-500">التاريخ</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {payments.map((payment: any) => (
                  <TableRow key={payment._id} className="border-slate-100 hover:bg-slate-50/60">
                    <TableCell>
                      <button
                        type="button"
                        onClick={() => copyToClipboard(payment.orderId)}
                        className="font-mono text-xs font-bold bg-slate-100 px-2.5 py-1 rounded-lg hover:text-indigo-600 transition-colors flex items-center gap-1 cursor-pointer"
                      >
                        #{payment.orderId?.slice(-6).toUpperCase()}
                        <Copy className="w-3 h-3 opacity-40" />
                      </button>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-bold text-sm text-slate-900">{payment.customer}</p>
                        <p className="text-xs text-slate-400">{payment.email}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="font-extrabold text-slate-900">
                        {Number(payment.amount || 0).toFixed(2)}
                      </span>
                      <span className="text-xs text-slate-400 mr-1">ر.س</span>
                    </TableCell>
                    <TableCell>{getMethodBadge(payment.paymentMethod)}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1.5">
                        <select
                          value={payment.paymentStatus}
                          onChange={(e) =>
                            handlePaymentStatusChange(payment.orderId, e.target.value)
                          }
                          disabled={updatePaymentMutation.isPending}
                          className={`px-2.5 py-1 rounded-lg text-xs font-bold focus:outline-none cursor-pointer disabled:opacity-50 ${
                            PAYMENT_STATUS_STYLES[payment.paymentStatus] ||
                            "bg-slate-100 text-slate-700"
                          }`}
                        >
                          <option value="pending" className="bg-white text-slate-900">
                            معلق
                          </option>
                          <option value="paid" className="bg-white text-slate-900">
                            مدفوع
                          </option>
                          <option value="failed" className="bg-white text-slate-900">
                            فشل
                          </option>
                        </select>
                        {payment.paymentMethod === "cash" &&
                          payment.paymentStatus !== "paid" && (
                            <button
                              type="button"
                              onClick={() =>
                                handlePaymentStatusChange(payment.orderId, "paid")
                              }
                              disabled={updatePaymentMutation.isPending}
                              title="تأكيد تم الدفع نقداً"
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition-colors cursor-pointer disabled:opacity-50"
                            >
                              <Check className="w-3 h-3" />
                              تم الدفع
                            </button>
                          )}
                      </div>
                    </TableCell>
                    <TableCell>
                      {payment.paymentId && payment.paymentId !== "—" ? (
                        <button
                          type="button"
                          onClick={() => copyToClipboard(payment.paymentId)}
                          className="font-mono text-xs text-slate-500 hover:text-indigo-600 transition-colors flex items-center gap-1 cursor-pointer"
                        >
                          {payment.paymentId.slice(0, 14)}...
                          <Copy className="w-3 h-3 opacity-40" />
                        </button>
                      ) : (
                        <span className="text-xs text-slate-400">—</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <span className="text-xs text-slate-500">
                        {new Date(payment.createdAt).toLocaleDateString("ar-LY", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          <Button
            variant="outline"
            size="sm"
            disabled={page <= 1}
            onClick={() => setPage((p) => p - 1)}
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
          <span className="text-xs font-bold text-slate-500 px-3">
            صفحة {page} من {totalPages}
          </span>
          <Button
            variant="outline"
            size="sm"
            disabled={page >= totalPages}
            onClick={() => setPage((p) => p + 1)}
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>
        </div>
      )}
    </div>
  );
};

export default DashboardPayments;