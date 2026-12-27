import { ChevronDown, Download } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Product } from "@/shop/types";
import type { ViewerCopy } from "@/shop/viewer-copy";
import { btn } from "./ui";

/** "Download 3D model" button that opens the list of formats (works without JavaScript). */
export function ModelDownloads({ files, copy }: { files: NonNullable<Product["modelDownloads"]>; copy: ViewerCopy }) {
  return (
    <details className="group mt-5">
      <summary className={cn(btn.secondary, "w-full cursor-pointer list-none min-[640px]:w-auto [&::-webkit-details-marker]:hidden")}>
        <Download className="size-[18px]" strokeWidth={1.8} aria-hidden="true" />
        {copy.download}
        <ChevronDown className="size-4 transition-transform group-open:rotate-180" aria-hidden="true" />
      </summary>
      <ul className="mt-3 grid gap-2 min-[640px]:grid-cols-2">
        {files.map(({ format, url }) => (
          <li key={format}>
            <a
              href={url}
              download
              className="flex h-full items-center gap-4 rounded-[16px] border border-line bg-white p-4 transition-colors hover:border-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <span className="w-12 shrink-0 font-poppins text-[15px] font-semibold uppercase text-ink">{format}</span>
              <span className="font-figtree text-[15px] leading-[1.4] text-muted">{copy.formats[format]}</span>
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
