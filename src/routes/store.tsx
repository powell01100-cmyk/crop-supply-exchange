import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { ProductCard } from "@/components/ProductCard";
import { useLang, type Key } from "@/lib/i18n";
import { products } from "@/lib/data";

export const Route = createFileRoute("/store")({
  validateSearch: z.object({ cat: z.string().optional() }),
  head: () => ({
    meta: [
      { title: "Agri-Supplies Store — Lèyar Market" },
      { name: "description", content: "Fertilizers, seeds, pesticides and farming tools delivered to your farm." },
      { property: "og:title", content: "Agri-Supplies Store — Lèyar Market" },
      { property: "og:description", content: "Fertilizers, seeds, pesticides and farming tools." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Store,
});

const cats: Key[] = ["fertilizer", "seed", "pesticide", "tool"];

function Store() {
  const { t } = useLang();
  const { cat } = Route.useSearch();
  const nav = Route.useNavigate();
  const shown = cat ? products.filter((p) => p.category === cat) : products;
  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="font-display text-3xl font-bold md:text-4xl">{t("store")}</h1>
      <div className="mt-6 flex flex-wrap gap-2">
        {[undefined, ...cats].map((c) => (
          <button key={c ?? "all"} onClick={() => nav({ to: ".", search: c ? { cat: c } : {} })}
            className={`shrink-0 rounded-full border px-4 py-1.5 text-sm font-medium ${cat === c ? "bg-primary text-primary-foreground" : "bg-card hover:bg-secondary"}`}>
            {t(c ?? "all")}
          </button>
        ))}
      </div>
      <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-5">{shown.map((p) => <ProductCard key={p.id} p={p} />)}</div>
    </main>
  );
}
