import {
  BarChart3,
  Link2,
  QrCode,
} from "lucide-react";

import PublicNavbar from "@/layout/PublicNavbar";
import UrlOpener from "@/components/home/UrlOpener";

const HomePage = () => {
  return (
    <div className="min-h-screen bg-slate-50">
      <PublicNavbar />

      <main>
        {/* Hero */}

        <section className="px-4 pb-20 pt-20 sm:px-6 sm:pt-28">
          <div className="mx-auto max-w-5xl text-center">
            <div className="mx-auto mb-5 flex w-fit items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-semibold text-blue-600">
              <Link2 className="h-3.5 w-3.5" />

              Simple URL Shortener
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Short links.
              <span className="text-blue-600">
                {" "}
                Simple sharing.
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-500 sm:text-lg">
              Open shortened links instantly or
              sign in to create, manage and track
              your own URLs.
            </p>

            <div className="mt-10">
              <UrlOpener />
            </div>
          </div>
        </section>

        {/* Features */}

        <section className="px-4 pb-20 sm:px-6">
          <div className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Link2 className="h-5 w-5" />
              </div>

              <h3 className="mt-4 font-semibold text-slate-900">
                Short Links
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Create clean and shareable short
                URLs in seconds.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                <BarChart3 className="h-5 w-5" />
              </div>

              <h3 className="mt-4 font-semibold text-slate-900">
                Analytics
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Track clicks and understand how
                your links perform.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <QrCode className="h-5 w-5" />
              </div>

              <h3 className="mt-4 font-semibold text-slate-900">
                QR Codes
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Share and access your shortened
                URLs using QR codes.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default HomePage;