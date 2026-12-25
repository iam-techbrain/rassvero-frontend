import { useMemo, useState } from "react";
import { RefreshCw, Search, SlidersHorizontal } from "lucide-react";
import { useStore } from "@/context/StoreContext";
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

export function ProductShowcase() {
  const { products, categories, isCatalogLive, refreshCatalog } = useStore();
  const [category, setCategory] = useState<string>("All");
  const [subcategory, setSubcategory] = useState<string>("All");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc">("featured");

  const activeCategoryNode = useMemo(
    () => categories.find((c) => c.name === category) ?? null,
    [categories, category]
  );

  const visibleSubcategories = useMemo(() => {
    if (activeCategoryNode) {
      return activeCategoryNode.subcategories;
    }
    return categories.flatMap((c) => c.subcategories);
  }, [activeCategoryNode, categories]);

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    const list = products.filter((p) => {
      const matchesCat = category === "All" || p.category === category;
      const matchesSub = subcategory === "All" || p.subcategory === subcategory;
      const matchesQuery =
        !query ||
        p.name.toLowerCase().includes(query) ||
        p.series.toLowerCase().includes(query) ||
        p.subcategory.toLowerCase().includes(query) ||
        p.shortDescription.toLowerCase().includes(query) ||
        p.specs.some((s) => s.value.toLowerCase().includes(query));
      return matchesCat && matchesSub && matchesQuery;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.priceINR - b.priceINR);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.priceINR - a.priceINR);
    }
    return list;
  }, [products, category, subcategory, search, sortBy]);

  return (
    <section id="showcase" className="py-14 sm:py-16 bg-[#F8FAFC]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-2.5">
              <Badge className="rounded-full px-3 py-0.5 bg-indigo-50 text-indigo-700 border border-indigo-200 hover:bg-indigo-50">
                The Inaugural Fleet • Drop 001
              </Badge>
              <Badge
                variant="outline"
                className="rounded-full px-2.5 py-0.5 text-[10px] font-mono border-slate-200 text-slate-600"
              >
                {isCatalogLive ? "API Synced" : "Catalog Ready"}
              </Badge>
            </div>
            <h2 className="font-sans text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Curated Collection ({products.length} Pieces)
            </h2>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={() => void refreshCatalog()}
            className="self-start md:self-auto rounded-full text-xs border-slate-200 text-slate-600 hover:text-slate-900"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Sync Catalog</span>
          </Button>
        </div>

        {/* Category + Subcategory Filter Toolbar */}
        <Card className="mb-7 rounded-2xl border-slate-200 bg-white">
          <CardContent className="p-3.5 space-y-3">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <Tabs
                value={category}
                onValueChange={(v) => {
                  setCategory(v);
                  setSubcategory("All");
                }}
                className="w-full lg:w-auto overflow-x-auto"
              >
                <TabsList className="w-max lg:w-auto bg-slate-100 border-slate-200/80">
                  <TabsTrigger value="All" className="whitespace-nowrap">
                    All ({products.length})
                  </TabsTrigger>
                  {categories.map((cat) => (
                    <TabsTrigger
                      key={cat.id}
                      value={cat.name}
                      className="whitespace-nowrap"
                    >
                      {cat.name}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </Tabs>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                <div className="relative sm:w-60">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <Input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search products..."
                    className="pl-9 h-9 text-xs"
                  />
                </div>

                <Select
                  value={sortBy}
                  onValueChange={(v) =>
                    setSortBy(v as "featured" | "price-asc" | "price-desc")
                  }
                >
                  <SelectTrigger className="sm:w-40 h-9 text-xs font-medium">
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
                  className="hidden xl:inline-flex h-9 px-3 rounded-lg font-mono text-[11px] gap-1.5 bg-indigo-50 text-indigo-700 border border-indigo-200"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  <span>{filteredProducts.length} Shown</span>
                </Badge>
              </div>
            </div>

            {/* Subcategory Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pt-2 border-t border-slate-100">
              <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-slate-400 mr-1 shrink-0">
                Subcategory:
              </span>
              <Button
                type="button"
                size="sm"
                variant={subcategory === "All" ? "default" : "outline"}
                onClick={() => setSubcategory("All")}
                className="h-7 rounded-full px-3 text-[11px] shrink-0"
              >
                All
              </Button>
              {visibleSubcategories.map((sub) => (
                <Button
                  key={sub.id}
                  type="button"
                  size="sm"
                  variant={subcategory === sub.name ? "default" : "outline"}
                  onClick={() => setSubcategory(sub.name)}
                  className="h-7 rounded-full px-3 text-[11px] shrink-0 border-slate-200"
                >
                  {sub.name}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Compact 25-Product Grid */}
        {filteredProducts.length === 0 ? (
          <Card className="p-12 text-center border-slate-200">
            <CardContent className="p-0">
              <p className="font-sans text-lg font-semibold text-slate-900 mb-2">
                No pieces match your filter
              </p>
              <p className="text-sm text-slate-600 mb-5">
                Try clearing your search query or switching to All categories.
              </p>
              <Button
                onClick={() => {
                  setCategory("All");
                  setSubcategory("All");
                  setSearch("");
                }}
                className="rounded-lg text-xs uppercase tracking-[0.1em]"
              >
                Reset Filters
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
