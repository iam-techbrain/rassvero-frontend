import { CategoryNode, Product } from "@/types/store";

const API_BASE =
  (import.meta.env.VITE_API_URL as string | undefined) ||
  "http://localhost:5000/api/v1";

interface BackendCategory {
  id: string;
  name: string;
  slug: string;
  children?: Array<{
    id: string;
    name: string;
    slug: string;
    _count?: { products: number };
  }>;
}

interface BackendVariant {
  id: string;
  sku: string;
  name: string;
  price: number;
  compareAtPrice: number | null;
  stock: number;
  attributes: Record<string, string>;
}

interface BackendProduct {
  id: string;
  slug: string;
  name: string;
  shortDescription: string | null;
  description: string;
  images: string[];
  isFeatured: boolean;
  rating: number;
  reviewCount: number;
  category?: {
    id: string;
    name: string;
    slug: string;
    parent?: {
      id: string;
      name: string;
      slug: string;
    } | null;
  };
  variants: BackendVariant[];
}

export async function fetchCategoriesFromApi(): Promise<CategoryNode[]> {
  const res = await fetch(`${API_BASE}/categories`);
  if (!res.ok) throw new Error("Failed to fetch categories");
  const json = (await res.json()) as {
    success: boolean;
    data: BackendCategory[];
  };

  if (!json.success || !Array.isArray(json.data)) {
    throw new Error("Invalid categories payload");
  }

  return json.data.map((cat) => ({
    id: cat.id,
    name: cat.name,
    slug: cat.slug,
    subcategories: (cat.children ?? []).map((sub) => ({
      id: sub.id,
      name: sub.name,
      slug: sub.slug,
      count: sub._count?.products ?? 0,
    })),
  }));
}

export async function fetchProductsFromApi(limit = 25): Promise<Product[]> {
  const res = await fetch(`${API_BASE}/products?limit=${limit}`);
  if (!res.ok) throw new Error("Failed to fetch products");
  const json = (await res.json()) as {
    success: boolean;
    data: BackendProduct[];
  };

  if (!json.success || !Array.isArray(json.data)) {
    throw new Error("Invalid products payload");
  }

  return json.data.map((p, idx) => {
    const baseVariant = p.variants[0];
    const basePrice = baseVariant?.price ?? 2999;
    const comparePrice = baseVariant?.compareAtPrice ?? Math.round(basePrice * 1.35);
    const parentCat = p.category?.parent?.name ?? p.category?.name ?? "Olfactory Studio";
    const subCat = p.category?.parent ? p.category.name : "Signature";

    return {
      id: p.id,
      slug: p.slug,
      name: p.name,
      series: `${parentCat} • ${subCat}`,
      category: parentCat,
      subcategory: subCat,
      badge: p.isFeatured ? "Featured" : "Drop 001",
      badgeVariant: p.isFeatured ? "dark" : "light",
      priceINR: basePrice,
      wasPriceINR: comparePrice,
      discountBadge: "INAUGURAL",
      shortDescription: p.shortDescription ?? p.description,
      story: p.description,
      images: (p.images.length > 0
        ? p.images
        : ["https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=800&auto=format&fit=crop&q=80"]
      ).map((url, imgIdx) => ({
        url,
        caption: `${p.name} — View ${imgIdx + 1}`,
      })),
      specs: [
        { key: "Category", value: parentCat },
        { key: "Collection", value: subCat },
        { key: "SKU", value: baseVariant?.sku ?? `RSV-${idx + 1}` },
      ],
      variants:
        p.variants.length > 0
          ? p.variants.map((v) => ({
              id: v.id,
              label: v.name,
              priceOffset: Math.max(0, v.price - basePrice),
              inStock: v.stock > 0,
            }))
          : [
              {
                id: `${p.id}-std`,
                label: "Standard Edition",
                priceOffset: 0,
                inStock: true,
              },
            ],
      rating: p.rating || 4.8,
      reviewCount: p.reviewCount || 24,
      editionNumber: `DROP 001 / ${String(idx + 1).padStart(2, "0")}`,
    };
  });
}
