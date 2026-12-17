import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

export type ChartDatum = {
  month: string;
  revenue: number;
  orders: number;
};

const chartConfig = {
  revenue: {
    label: "الإيرادات",
    color: "var(--chart-1)",
  },
  orders: {
    label: "الطلبات",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig;

const BarChar = ({ data = [] }: { data?: ChartDatum[] }) => {
  return (
    <Card className="col-span-1 lg:col-span-2 rounded-2xl border-slate-200/80 shadow-xs bg-white">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between gap-2">
          <div>
            <CardTitle className="text-base sm:text-lg font-bold text-slate-900">
              الإيرادات والطلبات الشهرية
            </CardTitle>
            <CardDescription className="text-xs text-slate-500 mt-0.5">
              تحليل المبيعات والطلبات لآخر 6 أشهر
            </CardDescription>
          </div>
          <div className="flex items-center gap-3 text-xs font-medium">
            <span className="inline-flex items-center gap-1.5 text-slate-700">
              <span className="w-2.5 h-2.5 rounded-full bg-[#0F172A]" />
              الإيرادات
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-500">
              <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
              الطلبات
            </span>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {data.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-[240px] text-sm text-slate-400 bg-slate-50/70 rounded-xl border border-dashed border-slate-200">
            لا توجد بيانات مبيعات شهرية لعرضها حتى الآن
          </div>
        ) : (
          <ChartContainer config={chartConfig} className="h-[240px] w-full">
            <BarChart accessibilityLayer data={data}>
              <CartesianGrid vertical={false} stroke="#E2E8F0" strokeDasharray="3 3" />
              <XAxis
                dataKey="month"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
              />
              <ChartTooltip
                cursor={{ fill: "#F8FAFC" }}
                content={<ChartTooltipContent indicator="dashed" />}
              />
              <Bar dataKey="revenue" fill="#0F172A" radius={[6, 6, 0, 0]} />
              <Bar dataKey="orders" fill="#F59E0B" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ChartContainer>
        )}
      </CardContent>
      <CardFooter className="flex-col items-start gap-1 text-xs pt-0">
        <div className="text-slate-400 leading-none">
          يتم احتساب الإيرادات من الطلبات المدفوعة فعلياً
        </div>
      </CardFooter>
    </Card>
  );
};

export default BarChar;
