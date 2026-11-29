import Link from "next/link";
import { siteConfig } from "@/site.config";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-brand-warm-white flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center space-y-6">
        <span className="font-serif text-6xl text-brand-green font-normal">404</span>
        <h1 className="font-serif text-3xl text-brand-green font-normal">Page Not Found</h1>
        <p className="text-sm text-brand-muted leading-relaxed font-normal">
          The page you are looking for does not exist or has been moved.
        </p>
        <div>
          <Link
            href="/"
            className="inline-flex items-center justify-center px-6 py-3 bg-brand-green hover:bg-brand-green-hover text-white text-xs font-semibold uppercase tracking-wider rounded-md transition-colors"
          >
            Return to Homepage
          </Link>
        </div>
      </div>
    </div>
  );
}
