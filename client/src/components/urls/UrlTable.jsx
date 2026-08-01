import { ChevronLeft, ChevronRight, Link2 } from "lucide-react";
import UrlRow from "./UrlRow";
import { useUrlStore } from "@/store/useUrlStore";

const UrlTable = () => {
  const urls = useUrlStore((state) => state.urls);
  const pagination = useUrlStore((state) => state.pagination);
  const isLoading = useUrlStore((state) => state.isLoading);
  const fetchUrls = useUrlStore((state) => state.fetchUrls);

  if (isLoading && !urls.length) {
    return <div className="p-10 text-center text-sm text-slate-500">Loading links...</div>;
  }

  if (!urls.length) {
    return (
      <div className="flex min-h-64 flex-col items-center justify-center p-8 text-center">
        <div className="rounded-xl bg-blue-50 p-3 text-blue-600"><Link2 className="h-6 w-6" /></div>
        <p className="mt-4 font-semibold text-slate-800">No links found</p>
        <p className="mt-1 text-sm text-slate-500">Create a short URL and it will appear here.</p>
      </div>
    );
  }

  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px]">
          <thead className="border-b border-slate-200 bg-slate-50">
            <tr>
              {['Short Link', 'Destination', 'Clicks', 'Created', 'Actions'].map((title) => (
                <th key={title} className={`px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500 ${title === 'Actions' ? 'text-right' : 'text-left'}`}>{title}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {urls.map((url) => <UrlRow key={url._id} url={url} />)}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between border-t border-slate-200 px-5 py-4">
        <p className="text-xs text-slate-500">Page {pagination.page || 1} of {pagination.totalPages || 1}</p>
        <div className="flex gap-2">
          <button disabled={!pagination.hasPrevPage} onClick={() => fetchUrls(pagination.page - 1)} className="page-button"><ChevronLeft className="h-4 w-4" /> Previous</button>
          <button disabled={!pagination.hasNextPage} onClick={() => fetchUrls(pagination.page + 1)} className="page-button">Next <ChevronRight className="h-4 w-4" /></button>
        </div>
      </div>
    </>
  );
};

export default UrlTable;
