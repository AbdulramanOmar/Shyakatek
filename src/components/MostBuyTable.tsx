import { Link } from "react-router-dom";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export type MostBuy = {
  product: string;
  id: string;
  image: string;
  unitsSold: number;
};

const MostBuyTable = ({ mostBuy }: { mostBuy: MostBuy[] }) => {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs col-span-1 lg:col-span-2">
      <div className="flex items-center justify-between gap-2 mb-4">
        <div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900">الأكثر مبيعاً</h3>
          <p className="text-xs text-slate-400">أفضل المنتجات أداءً حسب عدد القطع</p>
        </div>
        <Link
          to="/dashboard/products"
          className="text-xs font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg transition-colors"
        >
          المنتجات
        </Link>
      </div>

      {mostBuy.length === 0 ? (
        <div className="text-center text-sm text-slate-400 py-12 bg-slate-50/70 rounded-xl border border-dashed border-slate-200">
          لا توجد مبيعات حتى الآن
        </div>
      ) : (
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-slate-100 hover:bg-transparent">
                <TableHead className="text-right text-slate-500 font-bold text-xs">المنتج</TableHead>
                <TableHead className="text-right text-slate-500 font-bold text-xs">المعرّف</TableHead>
                <TableHead className="text-right text-slate-500 font-bold text-xs">المبيعات</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mostBuy.map((row, index) => (
                <TableRow key={`${row.id || "product"}-${index}`} className="border-slate-100 hover:bg-slate-50/70">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <img
                        src={row.image || "/shop.png"}
                        alt={row.product}
                        className="w-11 h-11 object-cover rounded-xl border border-slate-100 shrink-0"
                      />
                      <span className="font-bold text-sm text-slate-800">{row.product}</span>
                    </div>
                  </TableCell>
                  <TableCell className="font-mono text-xs text-slate-500">
                    #{row.id ? String(row.id).slice(-6).toUpperCase() : "—"}
                  </TableCell>
                  <TableCell>
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-slate-900 text-white">
                      {row.unitsSold} قطعة
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
};

export default MostBuyTable;
