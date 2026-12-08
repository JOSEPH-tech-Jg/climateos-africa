import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

export interface Crumb {
  label: string;
  href?: string;
}

/** Consistent, simple breadcrumb trail for every non-home page. */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol className="flex flex-wrap items-center gap-x-1 gap-y-1 text-[11px] text-white/60">
        <li>
          <Link
            href="/"
            className="inline-flex min-h-[40px] items-center gap-1 rounded-full px-2 hover:bg-white/10 hover:text-white"
          >
            <Home className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Home</span>
          </Link>
        </li>
        {items.map((item) => (
          <li key={`${item.label}-${item.href ?? "current"}`} className="flex items-center gap-1">
            <ChevronRight className="h-3.5 w-3.5 text-white/30" aria-hidden="true" />
            {item.href ? (
              <Link
                href={item.href}
                className="inline-flex min-h-[40px] items-center rounded-full px-2 hover:bg-white/10 hover:text-white"
              >
                {item.label}
              </Link>
            ) : (
              <span className="px-2 font-semibold text-white/85" aria-current="page">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
