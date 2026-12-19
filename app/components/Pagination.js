import Link from "next/link";

// Pages to show around the current one, with gaps collapsed to "…"
function pageList(current, total) {
  const pages = new Set([1, total, current - 1, current, current + 1]);
  const sorted = [...pages].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
  const out = [];
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) out.push(`gap-${p}`);
    out.push(p);
  });
  return out;
}

const Pagination = ({ page, totalPages, hrefFor }) => {
  if (totalPages <= 1) return null;
  const base = "grid h-10 min-w-10 place-items-center rounded-sm px-3 text-sm";
  const edge = `${base} border border-seam text-ticket hover:border-beam`;
  const disabled = `${base} border border-seam text-muted opacity-40`;

  return (
    <nav aria-label="Pagination" className="mt-12 flex flex-col items-center gap-4 border-t border-seam pt-8">
      <ul className="flex flex-wrap items-center justify-center gap-1.5">
        <li>
          {page > 1 ? (
            <Link href={hrefFor(page - 1)} className={edge} rel="prev">
              Previous
            </Link>
          ) : (
            <span className={disabled} aria-disabled="true">Previous</span>
          )}
        </li>
        {pageList(page, totalPages).map((p) =>
          typeof p === "string" ? (
            <li key={p} className="hidden px-1 text-muted sm:block" aria-hidden="true">
              …
            </li>
          ) : (
            <li key={p} className={p === page ? "" : "hidden sm:block"}>
              <Link
                href={hrefFor(p)}
                aria-current={p === page ? "page" : undefined}
                aria-label={`Page ${p}`}
                className={`${base} ${
                  p === page ? "bg-bulb font-semibold text-house" : "text-ticket hover:text-beam"
                }`}
              >
                {p}
              </Link>
            </li>
          )
        )}
        <li>
          {page < totalPages ? (
            <Link href={hrefFor(page + 1)} className={edge} rel="next">
              Next
            </Link>
          ) : (
            <span className={disabled} aria-disabled="true">Next</span>
          )}
        </li>
      </ul>
      <p className="text-sm text-muted">
        Page {page.toLocaleString()} of {totalPages.toLocaleString()}
      </p>
    </nav>
  );
};

export default Pagination;
