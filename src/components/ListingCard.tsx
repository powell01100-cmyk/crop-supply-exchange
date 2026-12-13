import { MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLang } from "@/lib/i18n";
import { cropTypes, num, priceLine, unitLabel, type Listing } from "@/lib/data";

export function ListingCard({ l }: { l: Listing }) {
  const { lang, t } = useLang();
  const crop = cropTypes.find((c) => c.id === l.crop);
  const name = l.title?.[lang] ?? crop?.name[lang] ?? l.crop;
  const unitShort = unitLabel(l.unit, lang).replace(/^တစ်/, "");
  return (
    <div className="flex flex-col rounded-xl border bg-card p-3 shadow-soft">
      <div className="relative grid h-[150px] place-items-center rounded-lg bg-secondary text-5xl md:h-[160px]">
        {crop?.emoji}
        <span className="absolute left-2 top-2 rounded-full bg-card/90 px-2 py-0.5 text-xs font-medium">{crop?.name[lang]}</span>
      </div>
      <h3 className="mt-2 truncate font-semibold">{name}</h3>
      <p className="font-bold text-primary">{priceLine(l.price, l.unit, lang)}</p>
      <p className="mt-1 text-sm text-muted-foreground">{t("qty")}: {num(l.qty, lang)} {unitShort}</p>
      <p className="mt-1 flex items-center gap-1 text-sm"><MapPin className="size-4 shrink-0 text-accent-foreground" /> <span className="truncate">{l.location[lang]} · {l.seller[lang]}</span></p>
      <Button asChild variant="outline" size="sm" className="mt-3">
        <a href={`tel:${l.phone.replace(/\s/g, "")}`}><Phone className="size-4" /> {t("contact")}</a>
      </Button>
    </div>
  );
}
