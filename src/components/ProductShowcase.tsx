import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { ProductCategory } from "@/types/store";
import { ProductCard } from "@/components/ProductCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const CATEGORIES: ProductCategory[] = [
  "All",
  "Olfactory Studio",
  "Horology",
  "Maroquinerie",
  "Sartorial",
];

export function ProductShowcase() {
  const [category, setCategory] = useState<ProductCategory>("All");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc">("featured");

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const matchesCat = category === "All" || p.category === category;
      const matchesQuery =
        !query ||
        p.name.toLowerCase().includes(query) ||
        p.series.toLowerCase().includes(query) ||
        p.shortDescription.toLowerCase().includes(query) ||
        p.specs.some((s) => s.value.toLowerCase().includes(query));
      return matchesCat && matchesQuery;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.priceINR - b.priceINR);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.priceINR - a.priceINR);
    }
    return list;
  }, [category, search, sortBy]);

  return (
    <section id="showcase" className="py-16 sm:py-20 bg-[#FBFBFC]">
      <div className="max-w-[1220px] mx-auto px-4 sm:px-6">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <Badge variant="secondary" className="mb-3 rounded-full px-3.5 py-1">
            The Inaugural Fleet • Drop 001
          </Badge>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#111317] mb-3">
            The Debut Showcase
          </h2>
          <p className="text-[#555B68] text-sm sm:text-base leading-relaxed">
            Crafted with timeless luxury aesthetics and refined detailing. Inspect
            multiple angles, select variants, and reserve directly into your bag.
          </p>
        </div>

        {/* Filter & Search Toolbar (100% shadcn Card + Tabs + Input + Select) */}
        <Card className="mb-9 rounded-2xl">
          <CardContent className="p-3.5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <Tabs
              value={category}
              onValueChange={(v) => setCategory(v as ProductCategory)}
              className="w-full lg:w-auto overflow-x-auto"
            >
              <TabsList className="w-max lg:w-auto">
                {CATEGORIES.map((cat) => (
                  <TabsTrigger key={cat} value={cat} className="whitespace-nowrap">
                    {cat}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              <div className="relative sm:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#8E95A5]" />
                <Input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search notes, calibres, leather..."
                  className="pl-9 h-10 text-xs"
                />
              </div>

              <Select
                value={sortBy}
                onValueChange={(v) => setSortBy(v as "featured" | "price-asc" | "price-desc")}
              >
                <SelectTrigger className="sm:w-44 h-10 text-xs font-medium">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="featured">Curated Order</SelectItem>
                  <SelectItem value="price-asc">Price: Low to High</SelectItem>
                  <SelectItem value="price-desc">Price: High to Low</SelectItem>
                </SelectContent>
              </Select>

              <Badge
                variant="secondary"
                className="hidden xl:inline-flex h-10 px-3 rounded-lg font-mono text-[11px] gap-1.5"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span>{filteredProducts.length} Pieces</span>
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <Card className="p-12 text-center">
            <CardContent className="p-0">
              <p className="font-serif text-xl text-[#111317] mb-2">
                No pieces match your filter
              </p>
              <p className="text-sm text-[#555B68] mb-5">
                Try clearing your search query or switching to All categories.
              </p>
              <Button
                onClick={() => {
                  setCategory("All");
                  setSearch("");
                }}
                className="rounded-lg text-xs uppercase tracking-[0.1em]"
              >
                Reset Filters
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
