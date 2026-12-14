import DealCard from "@/components/DealCard";
import { offerToDeal, type OfferView } from "@/lib/data";

export default function OfferGrid({ offers }: { offers: OfferView[] }) {
  if (!offers.length) {
    return (
      <div className="rounded-3xl border border-dashed border-sage bg-paper px-6 py-14 text-center">
        <p className="font-display text-2xl font-bold text-ink">Yahan abhi koi deal listed nahi</p>
        <p className="mx-auto mt-2 max-w-md text-ink/60">
          Hum ginati barha kar nahi dikhate — jab bank ki website par asal offer aayegi, yahin
          cap aur din ke saath nazar aayegi.
        </p>
      </div>
    );
  }
  return (
    <div data-deals-grid className="grid gap-5 lg:grid-cols-2">
      {offers.map((o) => (
        <DealCard key={o.id} deal={offerToDeal(o)} />
      ))}
    </div>
  );
}
