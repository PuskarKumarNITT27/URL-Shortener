import { useEffect } from "react";
import { ArrowLeft, Copy, ExternalLink, MousePointerClick } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { toast } from "sonner";
import DashboardNavbar from "@/layout/DashboardNavbar";
import { useAnalyticsStore } from "@/store/useAnalyticsStore";

const UrlAnalyticsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const data = useAnalyticsStore((state) => state.urlAnalytics);
  const loading = useAnalyticsStore((state) => state.isLoadingUrl);
  const fetchUrlAnalytics = useAnalyticsStore((state) => state.fetchUrlAnalytics);

  useEffect(() => { fetchUrlAnalytics(id); }, [id, fetchUrlAnalytics]);

  if (loading) return <div className="min-h-screen bg-slate-50"><DashboardNavbar /><div className="p-16 text-center text-slate-500">Loading analytics...</div></div>;
  if (!data) return <div className="min-h-screen bg-slate-50"><DashboardNavbar /><div className="p-16 text-center"><p>Analytics not found.</p><button onClick={() => navigate('/dashboard')} className="mt-4 font-semibold text-blue-600">Back to dashboard</button></div></div>;

  const shortUrl = `${import.meta.env.VITE_SHORT_URL}/${data.url.shortCode}`;
  const copy = async () => { await navigator.clipboard.writeText(shortUrl); toast.success("Short URL copied"); };

  return (
    <div className="min-h-screen bg-slate-50">
      <DashboardNavbar />
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <button onClick={() => navigate('/dashboard')} className="flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-blue-600"><ArrowLeft className="h-4 w-4" /> Back to dashboard</button>
        <h1 className="mt-6 text-3xl font-bold text-slate-900">Link analytics</h1>
        <p className="mt-1 text-sm text-slate-500">Performance of this shortened URL.</p>

        <section className="mt-7 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0"><p className="text-sm font-semibold text-blue-600">{shortUrl}</p><p className="mt-1 max-w-2xl truncate text-sm text-slate-500">{data.url.originalUrl}</p></div>
            <div className="flex gap-2"><button onClick={copy} className="secondary-button"><Copy className="h-4 w-4" /> Copy</button><a href={shortUrl} target="_blank" rel="noreferrer" className="primary-button"><ExternalLink className="h-4 w-4" /> Open</a></div>
          </div>
        </section>

        <section className="mt-6 w-full max-w-xs rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <MousePointerClick className="h-5 w-5 text-blue-600" /><p className="mt-4 text-sm text-slate-500">Total clicks</p><p className="mt-1 text-3xl font-bold text-slate-900">{data.url.clickCount.toLocaleString()}</p>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900">Clicks by date</h2>
          <div className="mt-6 h-80">
            {data.clicks.length ? <ResponsiveContainer width="100%" height="100%"><AreaChart data={data.clicks}><defs><linearGradient id="urlFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#2563eb" stopOpacity={0.25}/><stop offset="100%" stopColor="#2563eb" stopOpacity={0}/></linearGradient></defs><CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#e2e8f0"/><XAxis dataKey="date" axisLine={false} tickLine={false}/><YAxis allowDecimals={false} axisLine={false} tickLine={false}/><Tooltip/><Area type="monotone" dataKey="clicks" stroke="#2563eb" strokeWidth={2.5} fill="url(#urlFill)"/></AreaChart></ResponsiveContainer> : <div className="flex h-full items-center justify-center rounded-xl border border-dashed border-slate-200 text-sm text-slate-500">No clicks yet.</div>}
          </div>
        </section>
      </main>
    </div>
  );
};

export default UrlAnalyticsPage;
