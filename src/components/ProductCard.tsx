import { Eye, Heart, ShoppingBag, Star } from "lucide-react";
import { Product } from "@/types/store";
import { useStore } from "@/context/StoreContext";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart, toggleWishlist, isWishlisted, formatPrice, setSelectedProduct } =
    useStore();
  const wishlisted = isWishlisted(product.id);

  return (
    <Card className="group overflow-hidden flex flex-col relative hover:-translate-y-1 hover:shadow-cardHover hover:border-indigo-300 border-slate-200 bg-white rounded-xl">
      {/* Compact Square Image Frame */}
      <div
        className="relative aspect-square bg-slate-100 overflow-hidden cursor-pointer"
        onClick={() => setSelectedProduct(product)}
      >
        <Badge
          variant={product.badgeVariant === "dark" ? "default" : "outline"}
          className={cn(
            "absolute top-2.5 left-2.5 z-10 text-[9px] px-2 py-0.5 shadow-sm",
            product.badgeVariant === "dark"
              ? "bg-[#0F172A] text-white"
              : "bg-white/95 text-slate-900 border-slate-200"
          )}
        >
          {product.badge}
        </Badge>

        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          className={cn(
            "absolute top-2.5 right-2.5 z-10 w-7 h-7 rounded-full bg-white/95 border-slate-200",
            wishlisted
              ? "text-indigo-600 border-indigo-200 bg-indigo-50 hover:bg-indigo-100"
              : "text-slate-500 hover:text-indigo-600"
          )}
        >
          <Heart className={cn("h-3.5 w-3.5", wishlisted && "fill-current")} />
        </Button>

        <img
          src={product.images[0].url}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          loading="lazy"
        />
      </div>

      {/* Compact Card Body */}
      <CardContent className="p-3.5 pb-2.5 flex flex-col flex-grow">
        <div className="flex items-center justify-between gap-1.5 mb-1">
          <span className="text-[10px] uppercase tracking-[0.08em] font-semibold text-indigo-600 truncate">
            {product.subcategory}
          </span>
          <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-slate-700 shrink-0">
            <Star className="h-2.5 w-2.5 fill-indigo-600 text-indigo-600" />
            {product.rating.toFixed(1)}
          </span>
        </div>

        <h3
          onClick={() => setSelectedProduct(product)}
          className="font-sans text-[13.5px] text-slate-900 font-semibold leading-snug mb-1.5 cursor-pointer hover:text-indigo-600 transition-colors line-clamp-1"
          title={product.name}
        >
          {product.name}
        </h3>

        <p className="text-[11px] text-slate-500 line-clamp-1 mb-2.5">
          {product.shortDescription}
        </p>

        {/* Compact Pricing Row */}
        <div className="flex items-baseline flex-wrap gap-1.5 mt-auto">
          <span className="font-mono text-[15px] font-bold text-slate-900">
            {formatPrice(product.priceINR)}
          </span>
          <span className="font-mono text-[11px] line-through text-slate-400">
            {formatPrice(product.wasPriceINR)}
          </span>
          <Badge className="ml-auto text-[9px] px-1.5 py-0 bg-indigo-50 text-indigo-700 border border-indigo-200 hover:bg-indigo-50">
            {product.discountBadge}
          </Badge>
        </div>
      </CardContent>

      {/* Compact Action Buttons */}
      <CardFooter className="px-3.5 pb-3.5 pt-0 grid grid-cols-[1fr_auto] gap-1.5">
        <Button
          size="sm"
          onClick={() => addToCart(product.id, product.variants[0].id, 1)}
          className="w-full h-8 rounded-lg text-[11px] uppercase tracking-[0.06em] bg-[#0F172A] hover:bg-slate-800"
        >
          <ShoppingBag className="h-3 w-3" />
          <span>Add</span>
        </Button>
        <Button
          variant="outline"
          size="icon"
          onClick={() => setSelectedProduct(product)}
          title="Inspect Details"
          className="rounded-lg h-8 w-8 border-slate-200 hover:bg-slate-50"
        >
          <Eye className="h-3.5 w-3.5" />
        </Button>
      </CardFooter>
    </Card>
  );
}
