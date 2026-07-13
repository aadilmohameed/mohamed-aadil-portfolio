import Link from "next/link";
import { ShieldAlert, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[80vh] items-center justify-center pt-28">
      <div className="text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/10 text-accent-light">
          <ShieldAlert className="h-8 w-8" />
        </div>
        <h1 className="mt-6 font-display text-3xl font-bold text-white">404 — Access Denied</h1>
        <p className="mt-3 text-gray-400">
          This route doesn&rsquo;t exist, or it&rsquo;s been decommissioned.
        </p>
        <Link href="/" className="btn-primary mt-8 inline-flex">
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
      </div>
    </div>
  );
}
