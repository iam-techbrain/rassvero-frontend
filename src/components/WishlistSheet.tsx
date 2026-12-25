import { Eye, Heart, ShoppingBag, Trash2 } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { useStore } from "@/context/StoreContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

export function WishlistSheet() {
  const {
    wishlist,
    isWishlistOpen,
    setWishlistOpen,
    toggleWishlist,
    addToCart,
    setCartOpen,
    setSelectedProduct,
    formatPrice,
  } = useStore();

  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <Sheet open={isWishlistOpen} onOpenChange={setWishlistOpen}>
      <SheetContent side="right" className="p-0 flex flex-col">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <Heart className="h-5 w-5" />
            <span>Saved Wishlist ({savedProducts.length})</span>
          </SheetTitle>
          <SheetDescription>
            Curated pieces saved for your private Drop 001 acquisition.
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {savedProducts.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16">
              <div className="h-14 w-14 rounded-full bg-[#F4F5F7] flex items-center justify-center mb-4">
                <Heart className="h-6 w-6 text-[#555B68]" />
              </div>
              <h4 className="font-serif text-xl text-[#111317] mb-1">
                No Saved Pieces Yet
              </h4>
              <p className="text-xs text-[#555B68] max-w-xs mb-6">
                Tap the heart icon on any luxury piece to curate your personal wishlist.
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  setWishlistOpen(false);
                  document
                    .getElementById("showcase")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Browse Showcase
              </Button>
            </div>
          ) : (
            savedProducts.map((product) => (
              <Card
                key={product.id}
                className="rounded-2xl bg-[#FBFBFC] shadow-none"
              >
                <CardContent className="p-3.5 flex gap-3.5">
                  <img
                    src={product.images[0].url}
                    alt={product.name}
                    className="w-20 h-20 rounded-xl object-cover bg-[#F4F5F7] shrink-0 cursor-pointer"
                    onClick={() => {
                      setWishlistOpen(false);
                      setSelectedProduct(product);
                    }}
                  />
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h5 className="font-serif text-sm font-semibold text-[#111317] truncate">
                          {product.name}
                        </h5>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => toggleWishlist(product.id)}
                          aria-label="Remove from wishlist"
                          className="h-6 w-6 text-[#8E95A5] hover:text-red-500"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                      <p className="font-mono text-xs font-bold text-[#111317] mt-0.5">
                        {formatPrice(product.priceINR)}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 mt-2.5">
                      <Button
                        size="sm"
                        className="flex-1 h-8 text-[11px] uppercase tracking-[0.08em]"
                        onClick={() => {
                          addToCart(product.id, product.variants[0].id, 1);
                          setWishlistOpen(false);
                          setCartOpen(true);
                        }}
                      >
                        <ShoppingBag className="h-3 w-3" />
                        <span>Move to Bag</span>
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-8 px-2.5"
                        onClick={() => {
                          setWishlistOpen(false);
                          setSelectedProduct(product);
                        }}
                        title="Inspect Product"
                      >
                        <Eye className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
