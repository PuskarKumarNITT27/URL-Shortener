import { useEffect } from "react";
import DashboardNavbar from "@/layout/DashboardNavbar";
import CreateUrlForm from "@/components/urls/CreateUrlForm";
import UrlSearch from "@/components/urls/UrlSearch";
import UrlTable from "@/components/urls/UrlTable";
import ClickChart from "@/components/analytics/ClickChart";
import { useUrlStore } from "@/store/useUrlStore";
import { useAnalyticsStore } from "@/store/useAnalyticsStore";

const DashboardPage = () => {
  const fetchUrls = useUrlStore((state) => state.fetchUrls);
  const fetchDashboardAnalytics = useAnalyticsStore((state) => state.fetchDashboardAnalytics);

  useEffect(() => {
    const refresh = () => {
      fetchUrls();
      fetchDashboardAnalytics();
    };
    refresh();
    window.addEventListener("focus", refresh);
    return () => window.removeEventListener("focus", refresh);
  }, [fetchUrls, fetchDashboardAnalytics]);

  return (
    <div className="min-h-screen bg-slate-50">
      <DashboardNavbar />
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        <div className="mb-7">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Dashboard</h1>
          <p className="mt-1 text-sm text-slate-500">Create, manage and track your short links.</p>
        </div>
        <CreateUrlForm />
        <section className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-4 border-b border-slate-200 px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
            <div><h2 className="text-xl font-bold text-slate-900">Your links</h2><p className="mt-1 text-sm text-slate-500">Showing 10 links per page.</p></div>
            <div className="w-full sm:w-72"><UrlSearch /></div>
          </div>
          <UrlTable />
        </section>
        <div className="mt-8"><ClickChart /></div>
      </main>
    </div>
  );
};

export default DashboardPage;
