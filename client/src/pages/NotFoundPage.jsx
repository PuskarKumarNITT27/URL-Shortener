import { Link } from "react-router-dom";
import Logo from "@/components/common/Logo";

const NotFoundPage = () => (
  <div className="min-h-screen bg-slate-50">
    <header className="border-b border-slate-200 bg-white"><div className="mx-auto flex h-16 max-w-6xl items-center px-4 sm:px-6"><Logo /></div></header>
    <main className="mx-auto flex max-w-2xl flex-col items-center px-4 py-28 text-center">
      <p className="text-sm font-bold text-blue-600">404</p>
      <h1 className="mt-2 text-4xl font-bold text-slate-900">Page not found</h1>
      <p className="mt-3 text-slate-500">The page you requested does not exist.</p>
      <Link to="/" className="mt-7 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700">Go home</Link>
    </main>
  </div>
);

export default NotFoundPage;
