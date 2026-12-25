import { useState } from "react";
import {
  ArrowRight,
  Check,
  Copy,
  Eye,
  Percent,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Tag,
  Truck,
} from "lucide-react";
import { toast } from "sonner";
import { PRODUCTS } from "@/data/products";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useStore } from "@/context/StoreContext";
import { cn } from "@/lib/utils";

const SPOTLIGHT_IDS = ["santal-blanc", "chronographe-obsidian", "veloce-weekender"];

export function HeroSection() {
  const {
    applyPromoCode,
    setCartOpen,
    addToCart,
    setSelectedProduct,
    formatPrice,
    promoCode,
  } = useStore();

  const spotlightProducts = PRODUCTS.filter((p) => SPOTLIGHT_IDS.includes(p.id));
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const featured = spotlightProducts[activeIndex] || PRODUCTS[0];
  const savingsPct = Math.round(
    ((featured.wasPriceINR - featured.priceINR) / featured.wasPriceINR) * 100
  );

  const handleApplyOffer = () => {
    navigator.clipboard?.writeText("NEWYEAR2027");
    applyPromoCode("NEWYEAR2027");
    setCopied(true);
    toast.success("VIP Offer NEWYEAR2027 Applied (Flat 25% Off)");
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section className="relative overflow-hidden py-12 sm:py-16 lg:py-20 border-b border-[rgba(17,19,23,0.08)] bg-gradient-to-b from-white via-[#FBFBFC] to-[#F4F5F7]/60">
      {/* Subtle Architectural Grid Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-atelier-grid [mask-image:radial-gradient(ellipse_at_top_left,black_30%,transparent_75%)]"
      />

      <div className="relative max-w-[1220px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT: Editorial Headline + Exclusive Launch Offers */}
          <div className="lg:col-span-7 text-left space-y-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge
                variant="default"
                className="rounded-full px-3.5 py-1 text-[10px] tracking-[0.16em] gap-1.5"
              >
                <Sparkles className="h-3 w-3" />
                <span>Inaugural Drop 001 • Live</span>
              </Badge>
              <Badge
                variant="ice"
                className="rounded-full px-3.5 py-1 text-[10px] tracking-[0.12em] border border-[rgba(17,19,23,0.1)]"
              >
                Up to 35% Off + Extra 25% VIP Privilege
              </Badge>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl xl:text-[58px] font-semibold text-[#111317] tracking-[-0.025em] leading-[1.06]">
              Modern Luxury,
              <br />
              <em className="font-normal text-[#555B68]">Crafted for Every Day.</em>
            </h1>

            <p className="text-[#555B68] text-base sm:text-lg max-w-xl leading-relaxed">
              Explore sculptural solid perfumes, Swiss automatic horology, Italian
              maroquinerie, and tailored sartorial essentials — now open with exclusive
              inaugural pricing.
            </p>

            {/* Primary Offer Banner Card */}
            <Card className="bg-[#111317] text-white border-none shadow-elevated overflow-hidden">
              <CardContent className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <Badge className="bg-white text-[#111317] hover:bg-white/90 text-[10px]">
                      <Percent className="h-3 w-3 mr-1" />
                      INAUGURAL OFFER
                    </Badge>
                    <span className="font-mono text-xs text-white/70">
                      Limited Drop 001 Privilege
                    </span>
                  </div>
                  <h2 className="font-serif text-xl sm:text-2xl font-semibold text-white">
                    Flat 25% Extra Off Entire Bag
                  </h2>
                  <p className="text-xs text-white/70">
                    Use code <span className="font-mono font-bold text-white">NEWYEAR2027</span> at
                    checkout + complimentary priority shipping.
                  </p>
                </div>

                <Button
                  size="lg"
                  variant="secondary"
                  onClick={handleApplyOffer}
                  className="shrink-0 rounded-xl bg-white text-[#111317] hover:bg-[#F4F5F7] text-xs uppercase tracking-[0.12em] font-bold h-11 px-5"
                >
                  {copied || promoCode === "NEWYEAR2027" ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-600" />
                      <span>Applied: NEWYEAR2027</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>Claim 25% Off</span>
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            {/* Action Row */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button
                size="lg"
                className="group rounded-full px-7 text-xs uppercase tracking-[0.12em] shadow-elevated"
                onClick={() =>
                  document.getElementById("showcase")?.scrollIntoView({ behavior: "smooth" })
                }
              >
                <span>Shop All Collections</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full px-7 text-xs uppercase tracking-[0.12em] bg-white"
                onClick={() => {
                  applyPromoCode("NEWYEAR2027");
                  setCartOpen(true);
                }}
              >
                <Tag className="h-3.5 w-3.5" />
                <span>Open Bag &amp; Redeem</span>
              </Button>
            </div>

            {/* 3-Column E-Commerce Offer Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <Card className="rounded-xl shadow-none bg-white/90">
                <CardContent className="p-3.5 flex items-center gap-3">
                  <div className="h-9 w-9 rounded-lg bg-[#F4F5F7] flex items-center justify-center shrink-0">
                    <Tag className="h-4 w-4 text-[#111317]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#111317] truncate">Flat 25% VIP</p>
                    <p className="text-[11px] text-[#555B68] truncate">Code: NEWYEAR2027</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="rounded-xl shadow-none bg-white/90">
                <CardContent className="p-3.5 flex items-center gap-3">
                  <div className="h-9 w-9 rounded-lg bg-[#F4F5F7] flex items-center justify-center shrink-0">
                    <Truck className="h-4 w-4 text-[#111317]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#111317] truncate">Free Priority</p>
                    <p className="text-[11px] text-[#555B68] truncate">Insured Worldwide</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="rounded-xl shadow-none bg-white/90">
                <CardContent className="p-3.5 flex items-center gap-3">
                  <div className="h-9 w-9 rounded-lg bg-[#F4F5F7] flex items-center justify-center shrink-0">
                    <ShieldCheck className="h-4 w-4 text-[#111317]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#111317] truncate">7-Day Returns</p>
                    <p className="text-[11px] text-[#555B68] truncate">Doorstep Pickup</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* RIGHT: Featured Offer Spotlight Card */}
          <div className="lg:col-span-5">
            <Card className="overflow-hidden border-[rgba(17,19,23,0.14)] shadow-elevated bg-white">
              <CardHeader className="p-4 pb-3 flex-row items-center justify-between space-y-0">
                <div className="flex items-center gap-2">
                  <Badge variant="default" className="text-[10px]">
                    FEATURED OFFER • {savingsPct}% OFF
                  </Badge>
                </div>
                <span className="font-mono text-[11px] text-[#555B68] font-semibold">
                  {featured.editionNumber}
                </span>
              </CardHeader>

              {/* Spotlight Image */}
              <div
                className="relative aspect-[4/3.4] bg-[#F4F5F7] overflow-hidden cursor-pointer group"
                onClick={() => setSelectedProduct(featured)}
              >
                <img
                  src={featured.images[0].url}
                  alt={featured.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#111317]/80 via-[#111317]/30 to-transparent p-4 text-white">
                  <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-white/75">
                    {featured.series}
                  </div>
                  <div className="font-serif text-xl font-semibold leading-snug">
                    {featured.name}
                  </div>
                </div>
              </div>

              <CardContent className="p-5 space-y-4">
                {/* Pricing & Extra VIP Offer */}
                <div className="flex items-baseline justify-between gap-2">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-2xl font-bold text-[#111317]">
                      {formatPrice(featured.priceINR)}
                    </span>
                    <span className="font-mono text-sm line-through text-[#8E95A5]">
                      {formatPrice(featured.wasPriceINR)}
                    </span>
                  </div>
                  <Badge variant="ice" className="text-[10px]">
                    +25% w/ VIP Code
                  </Badge>
                </div>

                {/* Quick Actions */}
                <div className="grid grid-cols-[1fr_auto] gap-2">
                  <Button
                    className="rounded-xl text-xs uppercase tracking-[0.1em]"
                    onClick={() => {
                      addToCart(featured.id, featured.variants[0].id, 1);
                      setCartOpen(true);
                    }}
                  >
                    <ShoppingBag className="h-3.5 w-3.5" />
                    <span>Add Offer to Bag</span>
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className="rounded-xl h-10 w-10"
                    onClick={() => setSelectedProduct(featured)}
                    title="Inspect Piece"
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                </div>

                <Separator />

                {/* Spotlight Switcher Thumbnails */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.14em] text-[#555B68]">
                    <span>Switch Featured Offer</span>
                    <span className="font-mono">
                      0{activeIndex + 1} / 0{spotlightProducts.length}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {spotlightProducts.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        className={cn(
                          "flex items-center gap-2 p-1.5 rounded-xl border text-left transition-all",
                          idx === activeIndex
                            ? "border-[#111317] bg-[#F4F5F7]"
                            : "border-[rgba(17,19,23,0.1)] bg-white hover:border-[#111317]/50"
                        )}
                      >
                        <img
                          src={item.images[0].url}
                          alt={item.name}
                          className="w-8 h-8 rounded-lg object-cover shrink-0"
                        />
                        <span className="text-[10px] font-semibold text-[#111317] leading-tight line-clamp-2">
                          {item.name.replace("Solid Perfume • ", "")}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </CardContent>

              <CardFooter className="px-5 py-3 bg-[#FBFBFC] border-t border-[rgba(17,19,23,0.08)] justify-between text-[11px] text-[#555B68]">
                <span>Inaugural Launch Pricing</span>
                <span className="font-mono font-semibold text-[#111317]">In Stock • Ready to Ship</span>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
