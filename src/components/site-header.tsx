import Link from "next/link";
import { Layers } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { GithubIcon } from "@/components/icons";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2 font-heading text-sm font-semibold">
          <span className="brand-gradient flex size-6 items-center justify-center rounded-md text-white">
            <Layers className="size-3.5" />
          </span>
          funstack
        </Link>
        <div className="flex items-center gap-1">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="shrink-0 rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <GithubIcon className="size-4" />
          </a>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
