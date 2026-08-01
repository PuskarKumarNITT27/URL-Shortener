import { BarChart3, Copy, ExternalLink } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import DeleteUrlDialog from "./DeleteUrlDialog";
import EditUrlDialog from "./EditUrlDialog";
import QrCodeDialog from "./QrCodeDialog";

const UrlRow = ({ url }) => {
  const navigate = useNavigate();
  const shortUrl = `${import.meta.env.VITE_SHORT_URL}/${url.shortCode}`;

  const copy = async () => {
    await navigator.clipboard.writeText(shortUrl);
    toast.success("Short URL copied");
  };

  return (
    <tr className="hover:bg-slate-50/70">
      <td className="px-5 py-4">
        <button onClick={() => navigate(`/dashboard/url/${url._id}`)} className="text-left text-sm font-semibold text-blue-600 hover:underline">
          {url.shortCode}
        </button>
        <p className="mt-1 text-xs text-slate-400">View analytics</p>
      </td>
      <td className="px-5 py-4"><p title={url.originalUrl} className="max-w-80 truncate text-sm text-slate-600">{url.originalUrl}</p></td>
      <td className="px-5 py-4 text-sm font-semibold text-slate-700">{url.clickCount.toLocaleString()}</td>
      <td className="px-5 py-4 text-sm text-slate-500">{new Date(url.createdAt).toLocaleDateString()}</td>
      <td className="px-5 py-4">
        <div className="flex justify-end gap-1">
          <button onClick={copy} title="Copy" className="icon-button"><Copy className="h-4 w-4" /></button>
          <a href={shortUrl} target="_blank" rel="noreferrer" title="Open" className="icon-button"><ExternalLink className="h-4 w-4" /></a>
          <button onClick={() => navigate(`/dashboard/url/${url._id}`)} title="Analytics" className="icon-button"><BarChart3 className="h-4 w-4" /></button>
          <QrCodeDialog url={url} />
          <EditUrlDialog url={url} />
          <DeleteUrlDialog url={url} />
        </div>
      </td>
    </tr>
  );
};

export default UrlRow;
