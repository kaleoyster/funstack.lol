"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  FileUser,
  Gamepad2,
  LayoutGrid,
  Mail,
  Sparkles,
  FileText,
  User,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Spotlight } from "@/components/spotlight";

type NavItem = {
  id: string;
  label: string;
  icon: React.ReactNode;
  count?: number;
  href?: string;
  external?: boolean;
};

type Branch = {
  id: "apps" | "blog" | "about";
  label: string;
  description: string;
  icon: React.ReactNode;
  dot: string;
  badge: { label: string; live: boolean };
  items: NavItem[];
};

const branches: Branch[] = [
  {
    id: "apps",
    label: "Apps",
    description:
      "Small interactive tools you can open straight from the browser.",
    icon: <LayoutGrid className="size-4" />,
    dot: "bg-blue-500",
    badge: { label: "Live", live: true },
    items: [
      { id: "games", label: "Games", icon: <Gamepad2 className="size-3.5" />, count: 1 },
      { id: "data", label: "Data tools", icon: <BarChart3 className="size-3.5" />, count: 1 },
      {
        id: "all-apps",
        label: "View all apps",
        icon: <ArrowRight className="size-3.5" />,
        href: "https://apps.funstack.lol",
        external: true,
      },
    ],
  },
  {
    id: "blog",
    label: "Blog",
    description: "Notes, research, and things I'm learning.",
    icon: <FileText className="size-4" />,
    dot: "bg-fuchsia-500",
    badge: { label: "Coming soon", live: false },
    items: [
      { id: "latest", label: "Latest", icon: <Sparkles className="size-3.5" />, count: 0 },
      {
        id: "all-posts",
        label: "View all posts",
        icon: <ArrowRight className="size-3.5" />,
        href: "/blog",
      },
    ],
  },
  {
    id: "about",
    label: "About",
    description: "A small home for independent projects.",
    icon: <User className="size-4" />,
    dot: "bg-purple-500",
    badge: { label: "Say hello", live: false },
    items: [
      {
        id: "resume",
        label: "Resume",
        icon: <FileUser className="size-3.5" />,
        href: "https://resume.funstack.lol",
        external: true,
      },
      {
        id: "contact",
        label: "Contact",
        icon: <Mail className="size-3.5" />,
        href: "mailto:hello@funstack.lol",
      },
    ],
  },
];

const featuredApps = [
  {
    name: "FIFA",
    tag: "Game",
    description: "Track predictions, scores, and a leaderboard with friends.",
    href: "https://apps.funstack.lol/fifa",
    icon: <Gamepad2 className="size-4" />,
    gradient: "from-blue-500 to-indigo-500",
  },
  {
    name: "Data Tools",
    tag: "Data",
    description: "Visualizations, analysis, and reports.",
    href: "https://ds.funstack.lol",
    icon: <BarChart3 className="size-4" />,
    gradient: "from-fuchsia-500 to-pink-500",
  },
];

export function HomeExplorer() {
  const [activeId, setActiveId] = useState<Branch["id"]>("apps");
  const active = branches.find((b) => b.id === activeId)!;

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[320px_1fr] lg:gap-8">
      <nav aria-label="Sections">
        <ul className="relative flex flex-col border-l border-border pl-0">
          {branches.map((branch) => {
            const isActive = branch.id === activeId;
            return (
              <li key={branch.id} className="relative">
                <button
                  type="button"
                  onClick={() => setActiveId(branch.id)}
                  aria-expanded={isActive}
                  className="group relative flex w-full items-start gap-3 py-3 pr-3 pl-6 text-left"
                >
                  <span className="absolute top-[1.45rem] left-0 h-px w-4 bg-border transition-colors group-hover:bg-foreground/40" />
                  <span
                    className={cn(
                      "relative top-1.5 -ml-[3px] size-2 shrink-0 rounded-full ring-4 ring-background transition-transform",
                      branch.dot,
                      isActive && "scale-125"
                    )}
                  />
                  <span className="flex-1">
                    <span
                      className={cn(
                        "flex items-center gap-1.5 text-sm font-medium transition-colors",
                        isActive
                          ? "text-foreground"
                          : "text-muted-foreground group-hover:text-foreground"
                      )}
                    >
                      {branch.icon}
                      {branch.label}
                    </span>
                    <span className="mt-0.5 block text-xs text-muted-foreground">
                      {branch.description}
                    </span>
                  </span>
                </button>

                {isActive && (
                  <ul className="ml-9 flex flex-col border-l border-border/70 pb-3 pl-0">
                    {branch.items.map((item) => {
                      const content = (
                        <>
                          <span className="absolute top-1/2 left-0 h-px w-3 -translate-y-1/2 bg-border/70" />
                          <span className="flex items-center gap-2 text-muted-foreground transition-colors group-hover/item:text-foreground">
                            {item.icon}
                            {item.label}
                          </span>
                          {typeof item.count === "number" && (
                            <span className="rounded-full bg-muted px-1.5 py-0.5 text-[0.65rem] font-medium text-muted-foreground">
                              {item.count}
                            </span>
                          )}
                        </>
                      );
                      return (
                        <li key={item.id} className="relative pl-5">
                          {item.href ? (
                            <Link
                              href={item.href}
                              target={item.external ? "_blank" : undefined}
                              rel={item.external ? "noopener noreferrer" : undefined}
                              className="group/item relative flex items-center justify-between gap-2 py-1.5 pl-3 text-sm"
                            >
                              {content}
                            </Link>
                          ) : (
                            <span className="group/item relative flex items-center justify-between gap-2 py-1.5 pl-3 text-sm">
                              {content}
                            </span>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </nav>

      <Spotlight className="rounded-2xl border border-border bg-card p-6 sm:p-8">
        <div className="flex items-start justify-between gap-3">
          <span
            className={cn(
              "flex size-11 items-center justify-center rounded-xl text-white",
              active.id === "apps" && "bg-gradient-to-br from-blue-500 to-indigo-500",
              active.id === "blog" && "bg-gradient-to-br from-fuchsia-500 to-pink-500",
              active.id === "about" && "bg-gradient-to-br from-purple-500 to-violet-500"
            )}
          >
            {active.icon}
          </span>
          <span
            className={cn(
              "flex items-center gap-1 rounded-full border border-border px-2.5 py-1 text-[0.65rem] font-medium uppercase tracking-wider text-muted-foreground",
              active.badge.live && "text-muted-foreground"
            )}
          >
            {active.badge.live && <span className="size-1.5 rounded-full bg-emerald-500" />}
            {active.badge.label}
          </span>
        </div>

        <h2 className="mt-4 font-heading text-xl font-semibold">{active.label}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{active.description}</p>

        <div className="mt-6 border-t border-border pt-6">
          {active.id === "apps" && (
            <>
              <p className="mb-3 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                Featured
              </p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {featuredApps.map((app) => (
                  <Spotlight
                    key={app.name}
                    className="group relative rounded-xl border border-border p-4"
                  >
                    <Link
                      href={app.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute inset-0 z-0"
                      aria-label={`Open ${app.name}`}
                    />
                    <div className="relative z-10 pointer-events-none flex flex-col gap-2">
                      <span
                        className={cn(
                          "flex size-8 items-center justify-center rounded-lg bg-gradient-to-br text-white",
                          app.gradient
                        )}
                      >
                        {app.icon}
                      </span>
                      <span className="flex items-center gap-1 text-sm font-medium">
                        {app.name}
                        <ArrowUpRight className="size-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                      <p className="text-xs text-muted-foreground">{app.description}</p>
                      <span className="tag w-fit">{app.tag}</span>
                    </div>
                  </Spotlight>
                ))}
              </div>
              <a
                href="https://apps.funstack.lol"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-foreground hover:underline"
              >
                Browse apps.funstack.lol
                <ArrowUpRight className="size-3.5" />
              </a>
            </>
          )}

          {active.id === "blog" && (
            <div className="flex flex-col items-start gap-2">
              <p className="text-sm text-muted-foreground">
                No posts yet — the first one is on its way. Check back soon.
              </p>
              <Link
                href="/blog"
                className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-foreground hover:underline"
              >
                Visit the blog
                <ArrowRight className="size-3.5" />
              </Link>
            </div>
          )}

          {active.id === "about" && (
            <div className="flex flex-col items-start gap-3">
              <p className="text-sm text-muted-foreground">
                funstack is a small, growing home for independent projects — built one
                little site at a time.
              </p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <a
                  href="https://resume.funstack.lol"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium text-foreground hover:underline"
                >
                  Resume
                  <ArrowUpRight className="size-3.5" />
                </a>
                <a
                  href="mailto:hello@funstack.lol"
                  className="inline-flex items-center gap-1 text-sm font-medium text-foreground hover:underline"
                >
                  Say hello
                  <Mail className="size-3.5" />
                </a>
              </div>
            </div>
          )}
        </div>
      </Spotlight>
    </div>
  );
}
