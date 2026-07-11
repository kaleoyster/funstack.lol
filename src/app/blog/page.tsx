import Link from "next/link";
import { FileText, ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export default function BlogPage() {
  return (
    <div className="flex flex-1 flex-col">
      <SiteHeader />

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-start px-6 py-16 sm:py-24">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" />
          Back home
        </Link>

        <span className="flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-fuchsia-500 to-pink-500 text-white">
          <FileText className="size-5" />
        </span>
        <h1 className="mt-4 font-heading text-2xl font-semibold">Blog</h1>
        <p className="mt-2 max-w-md text-sm text-muted-foreground">
          No posts yet — the first one is on its way. Check back soon.
        </p>
      </main>

      <SiteFooter />
    </div>
  );
}
