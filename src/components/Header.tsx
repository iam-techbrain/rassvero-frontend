import { useState } from "react";
import { ArrowRight, Heart, Menu, Settings, ShoppingBag, Sparkles } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export function Header() {
  const {
    cartCount,
    wishlistCount,
    setCartOpen,
    setWishlistOpen,
    setSettingsOpen,
    settings,
    siteConfig,
    currentPath,
    navigate,
  } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    if (currentPath !== "/") {
      navigate("/");
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 80);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* Top Announcement Ticker */}
      <div className="bg-[#0F172A] text-slate-100 py-2 px-4 text-[11px] sm:text-xs tracking-[0.1em] uppercase font-medium flex items-center justify-center gap-3 overflow-hidden whitespace-nowrap border-b border-slate-800">
        <Badge
          variant="outline"
          className="border-indigo-400/40 bg-indigo-500/15 text-indigo-200 text-[10px] px-2.5 py-0.5"
        >
          DROP 001 LIVE
        </Badge>
        <span className="truncate text-slate-200">
          {siteConfig.announcementText}
        </span>
        <span className="hidden md:inline-block text-slate-400 font-mono">
          • {settings.currency}
        </span>
      </div>

      {/* Clean Sticky Header */}
      <header className="sticky top-0 z-40 luxury-glass border-b border-slate-200/80 shadow-[0_1px_12px_rgba(15,23,42,0.04)] py-3">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            {/* Mobile Navigation Drawer */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Open Navigation Menu"
                  className="md:hidden h-9 w-9 rounded-full border-slate-200"
                >
                  <Menu className="h-4 w-4" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="p-0 flex flex-col">
                <SheetHeader className="bg-slate-50">
                  <SheetTitle className="flex items-center gap-2 font-sans">
                    <Sparkles className="h-4 w-4 text-indigo-600" />
                    <span>RASSVERO</span>
                  </SheetTitle>
                  <SheetDescription>
                    Inaugural Drop 001 • Curated Luxury Flagship
                  </SheetDescription>
                </SheetHeader>
                <div className="p-6 flex flex-col gap-2">
                  <Button
                    variant="ghost"
                    className="justify-start text-xs uppercase tracking-[0.1em] h-11"
                    onClick={() => scrollTo("showcase")}
                  >
                    The Collection
                  </Button>
                  <Button
                    variant="ghost"
                    className="justify-start text-xs uppercase tracking-[0.1em] h-11"
                    onClick={() => scrollTo("vip-pass")}
                  >
                    VIP Access &amp; Voucher
                  </Button>
                  <Button
                    variant="ghost"
                    className="justify-start text-xs uppercase tracking-[0.1em] h-11"
                    onClick={() => scrollTo("pillars")}
                  >
                    House Philosophy
                  </Button>
                  <Separator className="my-3" />
                  <Button
                    variant="outline"
                    className="justify-between text-xs uppercase tracking-[0.08em] h-11"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setSettingsOpen(true);
                    }}
                  >
                    <span>Patron Settings ({settings.currency})</span>
                    <Settings className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    className="justify-between text-xs uppercase tracking-[0.08em] h-11"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      navigate("/admin");
                    }}
                  >
                    <span>Admin Portal</span>
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                  <Button
                    className="justify-between text-xs uppercase tracking-[0.08em] h-11 mt-1 bg-[#0F172A] hover:bg-slate-800"
                    onClick={() => scrollTo("vip-pass")}
                  >
                    <span>Claim VIP Pass</span>
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </SheetContent>
            </Sheet>

            {/* Brand Logo */}
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigate("/");
              }}
              className="flex items-center gap-2.5 shrink-0"
              title="Rassvero Official"
            >
              <img
                src={siteConfig.logoUrl}
                alt="Rassvero Official Logo"
                className="h-7 sm:h-8 w-auto object-contain"
              />
            </a>
          </div>

          {/* Center Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => scrollTo("showcase")}
              className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-full px-4"
            >
              The Collection
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => scrollTo("vip-pass")}
              className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-full px-4"
            >
              VIP Access
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => scrollTo("pillars")}
              className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-full px-4"
            >
              Philosophy
            </Button>
          </nav>

          {/* Right Header Actions */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <Badge
              variant="secondary"
              className="hidden lg:inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[10px] tracking-[0.1em] bg-indigo-50 text-indigo-700 border border-indigo-200/80"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 animate-pulse" />
              <span>Atelier Open</span>
            </Badge>

            {/* Settings Button */}
            <Button
              variant="outline"
              size="icon"
              onClick={() => setSettingsOpen(true)}
              title="Store & Account Settings"
              aria-label="Open Settings"
              className="relative h-9 w-9 sm:h-10 sm:w-10 rounded-full border-slate-200 text-slate-700 hover:bg-slate-900 hover:text-white hover:border-slate-900"
            >
              <Settings className="h-4 w-4" />
            </Button>

            {/* Wishlist Button */}
            <Button
              variant="outline"
              size="icon"
              onClick={() => setWishlistOpen(true)}
              title="Saved Wishlist"
              aria-label="Open Wishlist"
              className="relative h-9 w-9 sm:h-10 sm:w-10 rounded-full border-slate-200 text-slate-700 hover:bg-slate-900 hover:text-white hover:border-slate-900"
            >
              <Heart className="h-4 w-4" />
              {wishlistCount > 0 && (
                <Badge className="absolute -top-1.5 -right-1.5 h-5 min-w-[20px] justify-center rounded-full px-1 font-mono text-[10px] bg-indigo-600 text-white ring-2 ring-white">
                  {wishlistCount}
                </Badge>
              )}
            </Button>

            {/* Shopping Bag Button */}
            <Button
              variant="outline"
              size="icon"
              onClick={() => setCartOpen(true)}
              title="Shopping Bag"
              aria-label="Open Shopping Bag"
              className="relative h-9 w-9 sm:h-10 sm:w-10 rounded-full border-slate-200 text-slate-700 hover:bg-slate-900 hover:text-white hover:border-slate-900"
            >
              <ShoppingBag className="h-4 w-4" />
              {cartCount > 0 && (
                <Badge className="absolute -top-1.5 -right-1.5 h-5 min-w-[20px] justify-center rounded-full px-1 font-mono text-[10px] bg-indigo-600 text-white ring-2 ring-white">
                  {cartCount}
                </Badge>
              )}
            </Button>

            <Button
              size="sm"
              onClick={() => scrollTo("vip-pass")}
              className="hidden sm:inline-flex rounded-full px-4 text-xs uppercase tracking-[0.08em] bg-[#0F172A] hover:bg-slate-800"
            >
              <span>VIP Pass</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </header>
    </>
  );
}
