import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/ProductCard";
import { ListingCard } from "@/components/ListingCard";
import { useLang } from "@/lib/i18n";
import { cropTypes, products } from "@/lib/data";
import { useListings } from "@/lib/listings";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Lèyar Market — Agri supplies & crop trading in Myanmar" },
      { name: "description", content: "Buy fertilizers, seeds, pesticides and tools, and sell rice, beans, sesame and corn directly to buyers." },
      { property: "og:title", content: "Lèyar Market — Agri supplies & crop trading" },
      { property: "og:description", content: "Buy farm supplies and sell your harvest directly to buyers across Myanmar." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { t, lang } = useLang();
  const { listings } = useListings();
  return (
    <main>
      <section className="hero-bg">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 md:grid-cols-[1.3fr_1fr] md:py-24">
          <div>
            <h1 className="font-display text-4xl font-bold leading-tight text-primary md:text-5xl">{t("heroTitle")}</h1>
            <p className="mt-5 max-w-xl text-lg text-muted-foreground">{t("heroSub")}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg"><Link to="/store">{t("shopNow")} <ArrowRight className="size-4" /></Link></Button>
              <Button asChild size="lg" variant="outline"><Link to="/market">{t("sellCrop")}</Link></Button>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 self-center">
            {cropTypes.map((c) => (
              <Link key={c.id} to="/market" search={{ crop: c.id }} className="rounded-xl border bg-card/80 p-3 text-center shadow-soft hover:bg-card">
                <div className="text-3xl">{c.emoji}</div>
                <p className="mt-1 text-sm font-semibold">{c.name[lang]}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Section title={t("featured")} to="/store" more={t("viewAll")}>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">{products.slice(0, 8).filter((_, i) => i % 2 === 0).map((p) => <ProductCard key={p.id} p={p} />)}</div>
      </Section>
      <Section title={t("latest")} to="/market" more={t("viewAll")}>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">{listings.slice(0, 4).map((l) => <ListingCard key={l.id} l={l} />)}</div>
      </Section>
    </main>
  );
}

function Section({ title, to, more, children }: { title: string; to: "/store" | "/market"; more: string; children: React.ReactNode }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <div className="mb-6 flex items-end justify-between gap-4">
        <h2 className="font-display text-2xl font-bold md:text-3xl">{title}</h2>
        <Link to={to} className="shrink-0 text-sm font-medium text-primary hover:underline">{more} →</Link>
      </div>
      {children}
    </section>
  );
}
