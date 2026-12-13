import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ListingCard } from "@/components/ListingCard";
import { useLang } from "@/lib/i18n";
import { cropTypes, units } from "@/lib/data";
import { useListings } from "@/lib/listings";

export const Route = createFileRoute("/market")({
  validateSearch: z.object({ crop: z.string().optional(), q: z.string().optional() }),
  head: () => ({
    meta: [
      { title: "Crop Trading Marketplace — Lèyar Market" },
      { name: "description", content: "Farmers post rice, beans, sesame and corn with price, quantity and location. Buyers contact them directly." },
      { property: "og:title", content: "Crop Trading Marketplace — Lèyar Market" },
      { property: "og:description", content: "Buy harvest directly from farmers across Myanmar." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Market,
});

function Market() {
  const { t, lang } = useLang();
  const { crop, q } = Route.useSearch();
  const nav = Route.useNavigate();
  const { listings, addListing } = useListings();
  const [open, setOpen] = useState(false);
  const query = (q ?? "").toLowerCase();
  const shown = listings.filter((l) => (!crop || l.crop === crop) && (!query || `${l.location.en} ${l.location.my} ${l.seller.en} ${l.seller.my}`.toLowerCase().includes(query)));

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const s = (k: string) => String(f.get(k) ?? "").trim();
    const both = (v: string) => ({ en: v, my: v });
    addListing({
      id: `u${Date.now()}`, crop: s("crop"), ...(s("title") ? { title: both(s("title")) } : {}), price: Number(s("price")), qty: Number(s("qty")), unit: s("unit"),
      location: both(s("location")), seller: both(s("seller")), phone: s("phone"), date: new Date().toISOString().slice(0, 10),
    });
    setOpen(false);
    toast.success(t("posted"));
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><h1 className="font-display text-3xl font-bold md:text-4xl">{t("market")}</h1><p className="mt-1 text-muted-foreground">{t("inland")}</p></div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild><Button><Plus className="size-4" /> {t("postCrop")}</Button></DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>{t("postCrop")}</DialogTitle></DialogHeader>
            <form onSubmit={submit} className="grid grid-cols-2 gap-3">
              <div className="col-span-2 grid gap-1.5">
                <Label htmlFor="crop">{t("crop")}</Label>
                <select id="crop" name="crop" required className="h-9 rounded-md border bg-background px-3 text-sm">
                  {cropTypes.map((c) => <option key={c.id} value={c.id}>{c.emoji} {c.name[lang]}</option>)}
                </select>
              </div>
              <Field id="price" label={t("price")} type="number" />
              <div className="grid gap-1.5">
                <Label htmlFor="unit">{t("unit")}</Label>
                <select id="unit" name="unit" className="h-9 rounded-md border bg-background px-3 text-sm">
                  {Object.entries(units).map(([k, v]) => <option key={k} value={k}>{v[lang]}</option>)}
                </select>
              </div>
              <div className="col-span-2 grid gap-1.5"><Label htmlFor="title">{t("variety")}</Label><Input id="title" name="title" placeholder="နှမ်းနက် / ပဲတီစိမ်း" /></div>
              <Field id="qty" label={t("qty")} type="number" />
              <Field id="location" label={t("location")} />
              <Field id="seller" label={t("name")} />
              <Field id="phone" label={t("phone")} type="tel" />
              <Button type="submit" className="col-span-2 mt-2">{t("post")}</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>
      <div className="mt-6 flex flex-col gap-3">
        <div className="flex flex-wrap gap-2">
          {[undefined, ...cropTypes].map((c) => (
            <button key={c?.id ?? "all"} onClick={() => nav({ to: ".", search: (p) => ({ ...p, crop: c?.id }) })}
              className={`shrink-0 rounded-full border px-4 py-1.5 text-sm font-medium ${crop === c?.id ? "bg-primary text-primary-foreground" : "bg-card hover:bg-secondary"}`}>
              {c ? `${c.emoji} ${c.name[lang]}` : t("all")}
            </button>
          ))}
        </div>
        <Input className="md:max-w-sm" placeholder={t("search")} defaultValue={q ?? ""}
          onChange={(e) => nav({ to: ".", search: (p) => ({ ...p, q: e.target.value || undefined }), replace: true })} />
      </div>
      <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">{shown.map((l) => <ListingCard key={l.id} l={l} />)}</div>
    </main>
  );
}

function Field({ id, label, type = "text", placeholder }: { id: string; label: string; type?: string; placeholder?: string }) {
  return (
    <div className="grid gap-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} name={id} type={type} required min={type === "number" ? 1 : undefined} {...(placeholder ? { placeholder } : {})} />
    </div>
  );
}
