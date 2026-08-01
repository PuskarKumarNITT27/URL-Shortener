import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useAnalyticsStore } from "@/store/useAnalyticsStore";

const ClickChart = () => {
  const clicks = useAnalyticsStore((state) => state.clicks);
  const isLoading = useAnalyticsStore((state) => state.isLoadingClicks);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Click analytics</h2>
          <p className="mt-1 text-sm text-slate-500">Total clicks grouped by date.</p>
        </div>
      </div>
      <div className="mt-6 h-72">
        {isLoading ? (
          <div className="flex h-full items-center justify-center text-sm text-slate-500">Loading analytics...</div>
        ) : clicks.length ? (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={clicks}>
              <defs><linearGradient id="clickFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#2563eb" stopOpacity={0.25}/><stop offset="100%" stopColor="#2563eb" stopOpacity={0}/></linearGradient></defs>
              <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#64748b" }} />
              <YAxis allowDecimals={false} axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#64748b" }} />
              <Tooltip />
              <Area type="monotone" dataKey="clicks" stroke="#2563eb" strokeWidth={2.5} fill="url(#clickFill)" />
            </AreaChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex h-full items-center justify-center rounded-xl border border-dashed border-slate-200 text-sm text-slate-500">No click data yet.</div>
        )}
      </div>
    </section>
  );
};

export default ClickChart;
