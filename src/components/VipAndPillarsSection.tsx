import { ArrowUpRight, Check, Copy, Mail, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { useStore } from "@/context/StoreContext";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const PILLARS = [
  {
    num: "01 / DIRECT SOURCING",
    title: "Handpicked Ethical Mills",
    desc: "Direct collaborations with generational perfume houses, certified leather tanneries, and precision craftsmen.",
  },
  {
    num: "02 / UNBOXING EXPERIENCE",
    title: "Tamper-Proof Luxury",
    desc: "Climate-sealed presentation boxes with serialized authenticity certificates.",
  },
  {
    num: "03 / FRICTIONLESS PAYMENTS",
    title: "Safe and Seamless Checkout",
    desc: "Seamless checkout via UPI, Cards, Net Banking, and Cash on Delivery with full buyer protection.",
  },
  {
    num: "04 / SATISFACTION GUARANTEED",
    title: "7-Day Doorstep Returns",
    desc: "Easy doorstep pickups and instant refunds so you shop with absolute peace of mind.",
  },
];

export function VipAndPillarsSection() {
  const { applyPromoCode, setCartOpen, setWishlistOpen, setSettingsOpen, navigate, currentPath } =
    useStore();

  const scrollTo = (id: string) => {
    if (currentPath !== "/") {
      navigate("/");
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 80);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const handleCopyCode = () => {
    navigator.clipboard?.writeText("NEWYEAR2027");
    applyPromoCode("NEWYEAR2027");
    toast.success("Voucher NEWYEAR2027 Copied & Applied");
  };

  return (
    <>
      {/* VIP PASS SECTION */}
      <section id="vip-pass" className="py-16 bg-white border-y border-slate-200">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6">
          <Card className="rounded-[22px] bg-gradient-to-br from-slate-50 via-white to-indigo-50/50 border-slate-200 shadow-subtle">
            <CardContent className="p-7 sm:p-12 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div>
                <Badge className="mb-3 rounded-full px-3.5 py-1 bg-indigo-50 text-indigo-700 border border-indigo-200 hover:bg-indigo-50">
                  The Founder&apos;s Circle • VIP Privilege
                </Badge>
                <h3 className="font-sans text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-3">
                  Claim Your Inaugural VIP Voucher
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                  As an inaugural patron, enjoy exclusive privileges reserved only for our
                  earliest members. Activate your voucher code and lock in lifetime perks at
                  checkout.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-7">
                  {[
                    "Flat 25% Off Entire Order",
                    "Zero Shipping Fees for Life",
                    "Priority Drop Early Access",
                    "Dedicated Concierge Support",
                  ].map((perk) => (
                    <div
                      key={perk}
                      className="flex items-center gap-2 text-xs font-semibold text-slate-800"
                    >
                      <span className="h-5 w-5 rounded-full bg-indigo-600 text-white flex items-center justify-center shrink-0">
                        <Check className="h-3 w-3" />
                      </span>
                      <span>{perk}</span>
                    </div>
                  ))}
                </div>

                <Button
                  size="lg"
                  onClick={handleCopyCode}
                  className="rounded-xl text-xs uppercase tracking-[0.1em] bg-[#0F172A] hover:bg-slate-800"
                >
                  <Copy className="h-4 w-4" />
                  <span>Copy &amp; Apply: NEWYEAR2027</span>
                </Button>
              </div>

              {/* VIP Card Visual */}
              <div className="flex justify-center lg:justify-end">
                <Card className="w-full max-w-md rounded-[20px] border-slate-200 shadow-elevated text-center bg-white">
                  <CardContent className="p-7 sm:p-8">
                    <img
                      src="/assets/images/logo-clean.png"
                      alt="Rassvero Official Logo"
                      className="h-7 mx-auto mb-5 object-contain"
                    />
                    <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-indigo-600">
                      INAUGURAL PATRON PASS
                    </div>
                    <div className="font-sans text-xl font-bold text-slate-900 mt-1 mb-5">
                      VIP FOUNDING MEMBER
                    </div>

                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleCopyCode}
                      title="Click to copy & apply voucher code"
                      className="w-full h-auto py-3.5 px-5 rounded-xl bg-indigo-50/60 border-dashed border-indigo-300 hover:border-indigo-500 hover:bg-indigo-50 mb-3 gap-3"
                    >
                      <span className="font-mono text-xl font-bold tracking-[0.14em] text-slate-900">
                        NEWYEAR2027
                      </span>
                      <Copy className="h-4 w-4 text-indigo-600" />
                    </Button>

                    <div className="text-[11px] text-slate-500 font-medium">
                      25% Discount Automatically Applied at Checkout
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* BRAND PILLARS */}
      <section id="pillars" className="py-16 sm:py-20 bg-[#F8FAFC]">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Badge className="mb-3 rounded-full px-3.5 py-1 bg-indigo-50 text-indigo-700 border border-indigo-200 hover:bg-indigo-50">
              The Rassvero Standard
            </Badge>
            <h2 className="font-sans text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Crafted for Absolute Excellence
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PILLARS.map((pillar) => (
              <Card
                key={pillar.num}
                className="hover:-translate-y-1 shadow-subtle hover:shadow-elevated hover:border-indigo-300 bg-white border-slate-200"
              >
                <CardContent className="p-6">
                  <Badge
                    variant="outline"
                    className="font-mono text-[10px] font-bold tracking-[0.1em] mb-3 bg-indigo-50 text-indigo-700 border-indigo-200"
                  >
                    {pillar.num}
                  </Badge>
                  <h4 className="font-sans text-lg font-bold text-slate-900 mb-2">
                    {pillar.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {pillar.desc}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* PROFESSIONAL ARCHITECTURAL FOOTER */}
      <footer className="bg-[#0F172A] text-white border-t border-slate-800">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 pt-16 pb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
            {/* Brand Column */}
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-3">
                <span className="font-sans text-2xl font-bold tracking-[0.06em] text-white">
                  RASSVERO
                </span>
                <Badge className="bg-indigo-500/20 text-indigo-200 border border-indigo-400/30 hover:bg-indigo-500/25 font-mono text-[10px]">
                  Drop 001
                </Badge>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
                Curated solid perfumes, Swiss automatic horology, and Italian
                maroquinerie — crafted with modern precision.
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-2">
                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className="rounded-full border-slate-700 bg-slate-800/60 text-slate-200 hover:bg-white hover:text-slate-900 hover:border-white"
                >
                  <a
                    href="https://www.instagram.com/rassvero2026/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span>Instagram</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className="rounded-full border-slate-700 bg-slate-800/60 text-slate-200 hover:bg-white hover:text-slate-900 hover:border-white"
                >
                  <a
                    href="https://www.facebook.com/profile.php?id=61596748181516"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span>Facebook</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className="rounded-full border-slate-700 bg-slate-800/60 text-slate-200 hover:bg-white hover:text-slate-900 hover:border-white"
                >
                  <a href="mailto:contact@rassvero.com">
                    <Mail className="h-3.5 w-3.5" />
                    <span>Concierge</span>
                  </a>
                </Button>
              </div>
            </div>

            {/* Collections Column */}
            <div className="lg:col-span-2 space-y-3">
              <div className="text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-slate-400">
                Collections
              </div>
              <ul className="space-y-2 text-xs text-slate-300">
                {[
                  "Olfactory Studio",
                  "Horology Studio",
                  "Maroquinerie",
                  "Sartorial Atelier",
                ].map((label) => (
                  <li key={label}>
                    <Button
                      type="button"
                      variant="link"
                      onClick={() => scrollTo("showcase")}
                      className="h-auto p-0 text-xs font-normal text-slate-300 hover:text-white"
                    >
                      {label}
                    </Button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Patron Services Column */}
            <div className="lg:col-span-3 space-y-3">
              <div className="text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-slate-400">
                Patron Services
              </div>
              <ul className="space-y-2 text-xs text-slate-300">
                <li>
                  <Button
                    type="button"
                    variant="link"
                    onClick={() => setCartOpen(true)}
                    className="h-auto p-0 text-xs font-normal text-slate-300 hover:text-white"
                  >
                    Shopping Bag &amp; Checkout
                  </Button>
                </li>
                <li>
                  <Button
                    type="button"
                    variant="link"
                    onClick={() => setWishlistOpen(true)}
                    className="h-auto p-0 text-xs font-normal text-slate-300 hover:text-white"
                  >
                    Saved Wishlist
                  </Button>
                </li>
                <li>
                  <Button
                    type="button"
                    variant="link"
                    onClick={() => setSettingsOpen(true)}
                    className="h-auto p-0 text-xs font-normal text-slate-300 hover:text-white"
                  >
                    Currency &amp; Account Settings
                  </Button>
                </li>
                <li>
                  <Button
                    type="button"
                    variant="link"
                    onClick={() => scrollTo("vip-pass")}
                    className="h-auto p-0 text-xs font-normal text-slate-300 hover:text-white"
                  >
                    VIP Voucher (NEWYEAR2027)
                  </Button>
                </li>
                <li>
                  <Button
                    type="button"
                    variant="link"
                    onClick={() => navigate("/admin")}
                    className="h-auto p-0 text-xs font-semibold text-indigo-300 hover:text-white"
                  >
                    Admin Portal
                  </Button>
                </li>
              </ul>
            </div>

            {/* Assurance Column */}
            <div className="lg:col-span-3 space-y-3">
              <div className="text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-slate-400">
                House Assurance
              </div>
              <Card className="rounded-2xl border-slate-800 bg-slate-900/80 text-white shadow-none">
                <CardContent className="p-4 space-y-2.5 text-xs text-slate-300">
                  <div className="flex items-center gap-2 text-white font-semibold">
                    <ShieldCheck className="h-4 w-4 text-indigo-400 shrink-0" />
                    <span>Serialized Authenticity</span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed">
                    Safe &amp; seamless checkout, complimentary priority shipping, and
                    7-day doorstep returns worldwide.
                  </p>
                  <Separator className="bg-slate-800" />
                  <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-indigo-300">
                    Inaugural Drop 001 • Live
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Bottom Legal & Credit Bar */}
          <div className="pt-7 flex flex-col lg:flex-row items-center justify-between gap-4 text-xs">
            <div className="text-slate-400 text-center lg:text-left">
              © 2026–2027 <span className="text-slate-200 font-medium">Rassvero Inc.</span> All rights reserved.
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] text-slate-400">
              <a
                href="/terms-and-conditions"
                onClick={(e) => {
                  e.preventDefault();
                  navigate("/terms-and-conditions");
                }}
                className="hover:text-white transition-colors"
              >
                Terms &amp; Conditions
              </a>
              <a
                href="/privacy-policy"
                onClick={(e) => {
                  e.preventDefault();
                  navigate("/privacy-policy");
                }}
                className="hover:text-white transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="/shipping-and-returns"
                onClick={(e) => {
                  e.preventDefault();
                  navigate("/shipping-and-returns");
                }}
                className="hover:text-white transition-colors"
              >
                Shipping &amp; Returns
              </a>
              <a
                href="/refund-policy"
                onClick={(e) => {
                  e.preventDefault();
                  navigate("/refund-policy");
                }}
                className="hover:text-white transition-colors"
              >
                Refund Policy
              </a>
            </div>

            <Badge
              variant="outline"
              className="rounded-full border-slate-700 bg-slate-800/60 px-4 py-1.5 text-[11px] font-normal normal-case tracking-normal text-slate-300 gap-1.5"
            >
              <span>Developed by</span>
              <span className="font-semibold text-white tracking-wide">
                The Code Brains
              </span>
            </Badge>
          </div>
        </div>
      </footer>
    </>
  );
}
