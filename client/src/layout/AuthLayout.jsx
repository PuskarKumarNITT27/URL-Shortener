import { ArrowDown, BarChart3, Link2, QrCode } from "lucide-react";
import Logo from "@/components/common/Logo";

const FEATURES = [
  { icon: Link2, label: "Clean, short links in seconds" },
  { icon: BarChart3, label: "Click analytics for every link" },
  { icon: QrCode, label: "QR codes, ready to share" },
];

const AuthLayout = ({ title, subtitle, children }) => {
  return (
    <div className="min-h-screen bg-white lg:grid lg:grid-cols-2">
      {/* Brand panel */}
      <div className="auth-panel-bg relative hidden flex-col justify-between overflow-hidden p-12 text-white lg:flex">
        <Logo variant="light" />

        <div className="max-w-sm">
          <p className="mb-6 text-xs font-semibold uppercase tracking-widest text-blue-300">
            Shortify
          </p>

          <h2 className="text-3xl font-bold leading-tight tracking-tight">
            Every long link, one clean address.
          </h2>

          {/* Signature: the link-shortening moment itself */}
          <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
            <p className="truncate font-mono text-xs text-slate-400">
              https://example.com/blog/2026/how-to-plan-a-product-launch
            </p>

            <div className="my-3 flex items-center gap-2 text-blue-400">
              <ArrowDown className="h-4 w-4" />
              <span className="text-[11px] font-semibold uppercase tracking-wide">
                Shortened
              </span>
            </div>

            <p className="font-mono text-lg font-semibold text-white">
              sho.rt/launch26
            </p>
          </div>

          <ul className="mt-10 space-y-4">
            {FEATURES.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-3 text-sm text-slate-300">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-blue-300">
                  <Icon className="h-4 w-4" />
                </span>
                {label}
              </li>
            ))}
          </ul>
        </div>

        <p className="text-xs text-slate-500">
          &copy; {new Date().getFullYear()} Shortify. Short links, seriously simple.
        </p>
      </div>

      {/* Form panel */}
      <div className="flex min-h-screen flex-col justify-center px-4 py-12 sm:px-6 lg:min-h-0 lg:px-16 xl:px-24">
        <div className="mx-auto w-full max-w-sm">
          <div className="mb-8 lg:hidden">
            <Logo />
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            {title}
          </h1>

          <p className="mt-1.5 text-sm text-slate-500">{subtitle}</p>

          <div className="mt-8">{children}</div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
