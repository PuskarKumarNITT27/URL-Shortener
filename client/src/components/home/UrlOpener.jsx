import { useCallback, useState } from "react";
import { ArrowRight, Link2 } from "lucide-react";
import { toast } from "sonner";
import QrScanner from "./QrScanner";

const UrlOpener = () => {
  const [value, setValue] = useState("");

  const openValue = useCallback((rawValue = value) => {
    const input = rawValue.trim();
    if (!input) return toast.error("Enter a short URL or code");
    const url = /^https?:\/\//i.test(input)
      ? input
      : `${import.meta.env.VITE_SHORT_URL}/${input.replace(/^\//, "")}`;
    window.location.assign(url);
  }, [value]);

  return (
    <div className="mx-auto max-w-3xl">
      <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Link2 className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <input value={value} onChange={(e) => setValue(e.target.value)} onKeyDown={(e) => e.key === "Enter" && openValue()} placeholder="Enter short URL or code..." className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-12 pr-4 text-sm outline-none focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100" />
          </div>
          <button onClick={() => openValue()} className="flex h-12 items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 text-sm font-semibold text-white hover:bg-blue-700">Open <ArrowRight className="h-4 w-4" /></button>
        </div>
      </div>
      <div className="mt-4 flex justify-center"><QrScanner onScan={openValue} /></div>
    </div>
  );
};

export default UrlOpener;
