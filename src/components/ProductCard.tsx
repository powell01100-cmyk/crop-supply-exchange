import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useLang } from "@/lib/i18n";
import { useCart } from "@/lib/cart";
import { money, type Product } from "@/lib/data";

export function ProductCard({ p }: { p: Product }) {
  const { lang, t } = useLang();
  const { add } = useCart();
  return (
    <div className="flex flex-col rounded-xl border bg-card p-3 shadow-soft transition hover:-translate-y-0.5">
      <div className="mb-2 grid h-[150px] place-items-center rounded-lg bg-muted text-5xl md:h-[170px]">{p.emoji}</div>
      <span className="text-xs font-medium uppercase tracking-wide text-accent-foreground/80">{t(p.category)}</span>
      <h3 className="mt-1 line-clamp-2 text-sm font-semibold">{p.name[lang]}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{p.unit[lang]}</p>
      <div className="mt-auto flex flex-col gap-2 pt-3">
        <span className="font-bold text-primary">{money(p.price, lang)}</span>
        <Button size="sm" className="w-full" onClick={() => { add(p.id); toast.success(t("added")); }}>{t("addToCart")}</Button>
      </div>
    </div>
  );
}
