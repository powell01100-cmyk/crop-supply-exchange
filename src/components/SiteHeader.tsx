import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Pause, Play, ShoppingBasket, Sprout, TrendingDown, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { toast } from "sonner";
import { useLang } from "@/lib/i18n";
import { useCart } from "@/lib/cart";
import { money, priceLine, num, ticker } from "@/lib/data";

function Ticker() {
  const { lang, t } = useLang();
  const [paused, setPaused] = useState(false);
  const items = [...ticker, ...ticker];
  return (
    <div className="flex items-center gap-2 bg-primary text-primary-foreground text-sm">
      <span className="shrink-0 bg-accent px-3 py-2 font-semibold text-accent-foreground">{t("todayPrices")}</span>
      <div className="relative min-w-0 flex-1 overflow-hidden">
        <div className="ticker-track flex w-max gap-8 py-2" data-paused={paused}>
          {items.map((i, n) => (
            <span key={n} className="flex items-center gap-1.5 whitespace-nowrap">
              <b>{i.name[lang]}</b>
              <span className="opacity-80">{priceLine(i.price, i.unit, lang)}</span>
              <span className={i.change >= 0 ? "text-up flex items-center" : "text-down flex items-center"}>
                {i.change >= 0 ? <TrendingUp className="size-3.5" /> : <TrendingDown className="size-3.5" />}
                {num(Math.abs(i.change), lang)}%
              </span>
            </span>
          ))}
        </div>
      </div>
      <button onClick={() => setPaused(!paused)} aria-label={paused ? "Play price ticker" : "Pause price ticker"} className="shrink-0 px-3 py-2 opacity-80 hover:opacity-100">
        {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
      </button>
    </div>
  );
}

function CartSheet() {
  const { t, lang } = useLang();
  const { lines, count, total, setQty } = useCart();
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" size="sm" className="relative">
          <ShoppingBasket className="size-4" />
          <span className="hidden sm:inline">{t("cart")}</span>
          {count > 0 && <span className="absolute -right-2 -top-2 grid size-5 place-items-center rounded-full bg-accent text-xs text-accent-foreground">{num(count, lang)}</span>}
        </Button>
      </SheetTrigger>
      <SheetContent className="flex flex-col">
        <SheetHeader><SheetTitle>{t("cart")}</SheetTitle></SheetHeader>
        <div className="flex-1 space-y-3 overflow-auto px-4">
          {lines.length === 0 && <p className="text-muted-foreground">{t("emptyCart")}</p>}
          {lines.map((l) => (
            <div key={l.id} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-lg border p-3">
              <span className="text-2xl">{l.product.emoji}</span>
              <div className="min-w-0">
                <p className="truncate font-medium">{l.product.name[lang]}</p>
                <p className="text-sm text-muted-foreground">{money(l.product.price, lang)}</p>
              </div>
              <div className="flex items-center gap-1">
                <Button size="icon" variant="outline" className="size-7" onClick={() => setQty(l.id, l.qty - 1)} aria-label="Decrease">−</Button>
                <span className="w-6 text-center">{num(l.qty, lang)}</span>
                <Button size="icon" variant="outline" className="size-7" onClick={() => setQty(l.id, l.qty + 1)} aria-label="Increase">+</Button>
              </div>
            </div>
          ))}
        </div>
        <div className="border-t p-4">
          <div className="mb-3 flex justify-between font-semibold"><span>{t("total")}</span><span>{money(total, lang)}</span></div>
          <Button className="w-full" disabled={lines.length === 0} onClick={() => toast(t("checkoutSoon"))}>{t("checkout")}</Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}

export function SiteHeader() {
  const { t, lang, setLang } = useLang();
  const link = "rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground";
  const active = { className: "rounded-md px-3 py-1.5 text-sm font-medium bg-secondary text-secondary-foreground" };
  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur">
      <Ticker />
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
        <Link to="/" className="flex shrink-0 items-center gap-2 font-display text-xl font-bold text-primary">
          <Sprout className="size-6" /> <span className="hidden sm:inline">{t("brand")}</span>
        </Link>
        <nav className="flex min-w-0 flex-1 gap-1 overflow-x-auto">
          <Link to="/store" className={link} activeProps={active}>{t("store")}</Link>
          <Link to="/market" className={link} activeProps={active}>{t("market")}</Link>
        </nav>
        <Button variant="ghost" size="sm" onClick={() => setLang(lang === "en" ? "my" : "en")} aria-label="Switch language">
          {lang === "en" ? "မြန်မာ" : "EN"}
        </Button>
        <CartSheet />
      </div>
    </header>
  );
}
