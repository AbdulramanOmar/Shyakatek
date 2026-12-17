import riyalcoin from "../assets/riyal.svg";

type StateProps = {
  titleState: string;
  numbers: number;
  icon: React.ReactNode;
  riyal?: boolean;
  subtitle?: string;
  accentClass?: string;
};

const State = ({
  titleState,
  numbers,
  icon,
  riyal,
  subtitle,
  accentClass = "bg-slate-100 text-slate-900",
}: StateProps) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs hover:shadow-md transition-shadow duration-200 flex items-center justify-between gap-4">
      <div className="min-w-0">
        <h3 className="text-xs font-bold text-slate-500 mb-1.5">{titleState}</h3>
        <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center gap-2 tracking-tight">
          {Number(numbers || 0).toLocaleString("en-US", {
            maximumFractionDigits: 2,
          })}
          {riyal && <img src={riyalcoin} className="w-5 h-5" alt="riyal" />}
        </p>
        {subtitle && (
          <p className="text-[11px] text-slate-400 mt-1.5 truncate">{subtitle}</p>
        )}
      </div>
      <div
        className={`w-13 h-13 rounded-2xl flex items-center justify-center shrink-0 ${accentClass}`}
      >
        {icon}
      </div>
    </div>
  );
};

export default State;
