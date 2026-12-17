import { Link } from "react-router-dom";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export type DashboardPayment = {
  id: string;
  date: string;
  customer: string;
  amount: number;
  method: string;
};

const METHOD_LABELS: Record<string, { label: string; badge: string }> = {
  stripe: {
    label: "Stripe",
    badge: "bg-indigo-50 text-indigo-700 border border-indigo-100",
  },
  cash: {
    label: "نقدي عند التوصيل",
    badge: "bg-emerald-50 text-emerald-700 border border-emerald-100",
  },
};

export default function PaymentTable({ payments }: { payments: DashboardPayment[] }) {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs col-span-1 lg:col-span-2">
      <div className="flex items-center justify-between gap-2 mb-4">
        <div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900">آخر المدفوعات</h3>
          <p className="text-xs text-slate-400">أحدث المعاملات المؤكدة</p>
        </div>
        <Link
          to="/dashboard/payments"
          className="text-xs font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg transition-colors"
        >
          عرض الكل
        </Link>
      </div>

      {payments.length === 0 ? (
        <div className="text-center text-sm text-slate-400 py-12 bg-slate-50/70 rounded-xl border border-dashed border-slate-200">
          لا توجد مدفوعات حتى الآن
        </div>
      ) : (
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-slate-100 hover:bg-transparent">
                <TableHead className="text-right text-slate-500 font-bold text-xs">المعاملة</TableHead>
                <TableHead className="text-right text-slate-500 font-bold text-xs">العميل</TableHead>
                <TableHead className="text-right text-slate-500 font-bold text-xs">المبلغ</TableHead>
                <TableHead className="text-right text-slate-500 font-bold text-xs">الطريقة</TableHead>
                <TableHead className="text-right text-slate-500 font-bold text-xs">التاريخ</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {payments.map((row, index) => {
                const methodInfo = METHOD_LABELS[row.method] || {
                  label: row.method,
                  badge: "bg-slate-100 text-slate-700",
                };
                return (
                  <TableRow key={`${row.id}-${index}`} className="border-slate-100 hover:bg-slate-50/70">
                    <TableCell className="font-mono text-xs text-slate-600">#{row.id}</TableCell>
                    <TableCell className="font-semibold text-sm text-slate-800">{row.customer}</TableCell>
                    <TableCell className="font-bold text-sm text-slate-900">
                      {Number(row.amount || 0).toFixed(2)}
                    </TableCell>
                    <TableCell>
                      <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-bold ${methodInfo.badge}`}>
                        {methodInfo.label}
                      </span>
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
}
