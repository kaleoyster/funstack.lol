import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { HomeExplorer } from "@/components/home-explorer";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <SiteHeader />

      <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-16 sm:py-24">
        <section className="mb-16">
          <span className="tag mb-4 inline-block">funstack.lol</span>
          <h1 className="font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
            One stack,{" "}
            <span className="brand-gradient-text">many little sites</span>.
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
            A home for apps, ideas, and data experiments.
          </p>
        </section>

        <HomeExplorer />
      </main>

      <SiteFooter />
    </div>
  );
}
