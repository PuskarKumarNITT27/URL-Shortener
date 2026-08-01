import { useState } from "react";
import { Link2, Loader2 } from "lucide-react";
import { useUrlStore } from "@/store/useUrlStore";

const CreateUrlForm = () => {
  const [originalUrl, setOriginalUrl] = useState("");
  const createUrl = useUrlStore((state) => state.createUrl);
  const isCreating = useUrlStore((state) => state.isCreating);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const value = originalUrl.trim();
    if (!value) return;
    const created = await createUrl(value);
    if (created) setOriginalUrl("");
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-bold text-slate-900">Shorten your link</h2>
      <p className="mt-1 text-sm text-slate-500">Paste a long URL and create a short, trackable link.</p>

      <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Link2 className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
          <input
            type="url"
            required
            value={originalUrl}
            onChange={(event) => setOriginalUrl(event.target.value)}
            placeholder="https://example.com/very-long-url"
            className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-12 pr-4 text-sm outline-none transition focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100"
          />
        </div>
        <button
          type="submit"
          disabled={isCreating}
          className="flex h-12 items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60"
        >
          {isCreating && <Loader2 className="h-4 w-4 animate-spin" />}
          {isCreating ? "Shortening..." : "Shorten URL"}
        </button>
      </form>
    </section>
  );
};

export default CreateUrlForm;
