import { Search } from "lucide-react";
import { useEffect, useState } from "react";
import { useUrlStore } from "@/store/useUrlStore";

const UrlSearch = () => {
  const search = useUrlStore((state) => state.search);
  const setSearch = useUrlStore((state) => state.setSearch);
  const fetchUrls = useUrlStore((state) => state.fetchUrls);
  const [value, setValue] = useState(search);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(value.trim());
      fetchUrls(1);
    }, 350);
    return () => clearTimeout(timer);
  }, [value, setSearch, fetchUrls]);

  return (
    <div className="relative">
      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
      <input
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Search links..."
        className="h-10 w-full rounded-lg border border-slate-200 bg-white pl-9 pr-3 text-sm outline-none focus:border-blue-400 focus:ring-3 focus:ring-blue-100"
      />
    </div>
  );
};

export default UrlSearch;
