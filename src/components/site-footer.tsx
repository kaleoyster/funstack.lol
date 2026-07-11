import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 px-6 py-8">
        <div className="flex gap-5 text-muted-foreground">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            title="GitHub"
            className="transition-colors hover:text-foreground"
          >
            <GithubIcon className="size-5" />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            title="LinkedIn"
            className="transition-colors hover:text-foreground"
          >
            <LinkedinIcon className="size-5" />
          </a>
          <a
            href="mailto:hello@funstack.lol"
            title="Email"
            className="transition-colors hover:text-foreground"
          >
            <Mail className="size-5" />
          </a>
        </div>
        <p className="text-xs text-muted-foreground/80">
          &copy; {new Date().getFullYear()} funstack
        </p>
      </div>
    </footer>
  );
}
