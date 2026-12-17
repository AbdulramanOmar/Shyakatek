import { Link } from "react-router-dom";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export type DashboardOrder = {
  id: string;
  date: string;
  customer: string;
  total: number;
  status: string;
};

const STATUS_LABELS: Record<string, { label: string; className: string }> = {
  pending: { label: "قيد الانتظار", className: "bg-amber-50 text-amber-700 border border-amber-100" },
  processing: { label: "قيد المعالجة", className: "bg-blue-50 text-blue-700 border border-blue-100" },
  shipped: { label: "تم الشحن", className: "bg-purple-50 text-purple-700 border border-purple-100" },
  delivered: { label: "تم التوصيل", className: "bg-emerald-50 text-emerald-700 border border-emerald-100" },
  cancelled: { label: "ملغي", className: "bg-red-50 text-red-700 border border-red-100" },
};

const OrderTable = ({ orders }: { orders: DashboardOrder[] }) => {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs col-span-1 lg:col-span-2">
      <div className="flex items-center justify-between gap-2 mb-4">
        <div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900">آخر الطلبات</h3>
          <p className="text-xs text-slate-400">أحدث الطلبات الواردة للمتجر</p>
        </div>
        <Link
          to="/dashboard/orders"
          className="text-xs font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg transition-colors"
        >
          عرض الكل
        </Link>
      </div>

      {orders.length === 0 ? (
        <div className="text-center text-sm text-slate-400 py-12 bg-slate-50/70 rounded-xl border border-dashed border-slate-200">
          لا توجد طلبات حتى الآن
        </div>
      ) : (
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-slate-100 hover:bg-transparent">
                <TableHead className="text-right text-slate-500 font-bold text-xs">رقم الطلب</TableHead>
                <TableHead className="text-right text-slate-500 font-bold text-xs">العميل</TableHead>
                <TableHead className="text-right text-slate-500 font-bold text-xs">المجموع</TableHead>
                <TableHead className="text-right text-slate-500 font-bold text-xs">الحالة</TableHead>
                <TableHead className="text-right text-slate-500 font-bold text-xs">التاريخ</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.map((row, index) => {
                const statusInfo = STATUS_LABELS[row.status];
                return (
                  <TableRow key={`${row.id}-${index}`} className="border-slate-100 hover:bg-slate-50/70">
                    <TableCell className="font-mono text-xs text-slate-600">#{row.id}</TableCell>
                    <TableCell className="font-semibold text-sm text-slate-800">{row.customer}</TableCell>
                    <TableCell className="font-bold text-sm text-slate-900">
                      {Number(row.total || 0).toFixed(2)}
                    </TableCell>
                    <TableCell>
                      {statusInfo ? (
                        <span
                          className={`inline-block px-2.5 py-1 rounded-full text-xs font-bold ${statusInfo.className}`}
                        >
                          {statusInfo.label}
                        </span>
                      ) : (
                        <span className="font-bold text-xs">{row.status}</span>
                      )}
                    </TableCell>
                    <TableCell className="text-xs text-slate-500">
                      {new Date(row.date).toLocaleDateString("ar-LY")}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
};

export default OrderTable;
