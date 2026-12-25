import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { CATEGORY_TREE, PRODUCTS } from "@/data/products";
import { fetchCategoriesFromApi, fetchProductsFromApi } from "@/lib/api";
import {
  CartItem,
  CategoryNode,
  CurrencyCode,
  OrderRecord,
  OrderStatus,
  PaymentMethodConfig,
  PaymentMethodId,
  Product,
  SiteConfig,
  UserSettings,
} from "@/types/store";

const STORAGE_KEYS = {
  CART: "rassvero_cart_v1",
  WISHLIST: "rassvero_wishlist_v1",
  SETTINGS: "rassvero_settings_v2",
  ORDERS: "rassvero_orders_v1",
  PROMO: "rassvero_promo_v1",
  PAYMENT_METHODS: "rassvero_payment_methods_v1",
  SITE_CONFIG: "rassvero_site_config_v1",
  ADMIN_AUTH: "rassvero_admin_auth_v1",
};

const DEFAULT_PAYMENT_METHODS: PaymentMethodConfig[] = [
  { id: "UPI", label: "UPI (GPay / PhonePe / Paytm)", description: "Instant zero-fee UPI settlement", active: true },
  { id: "Card", label: "Credit & Debit Cards", description: "Visa, Mastercard, RuPay & Amex", active: true },
  { id: "NetBanking", label: "NetBanking", description: "All major Indian banks supported", active: true },
  { id: "COD", label: "Cash on Delivery", description: "Pay at doorstep upon delivery", active: true },
];

const DEFAULT_SITE_CONFIG: SiteConfig = {
  logoUrl: "/assets/images/logo-clean.png",
  announcementText: "Launching 15 January 2027 • Use Code NEWYEAR2027 for 25% VIP Privilege",
  launchDateText: "15 January 2027",
  heroBadgeText: "Opening 15 Jan 2027 • Drop 001",
  headerImages: [
    "/assets/images/logo-clean.png",
    "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=800&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80",
  ],
};

const DEFAULT_SETTINGS: UserSettings = {
  currency: "INR",
  memberName: "Founding Patron",
  memberEmail: "patron@rassvero.com",
  memberTier: "INAUGURAL VIP • 2027",
  defaultAddress: {
    fullName: "",
    phone: "",
    street: "",
    city: "",
    state: "",
    postalCode: "",
    country: "India",
  },
  autoApplyVipCode: true,
  notifications: {
    dropAlerts: true,
    orderUpdates: true,
    conciergeSms: false,
  },
};

const CURRENCY_RATES: Record<CurrencyCode, { symbol: string; rate: number }> = {
  INR: { symbol: "₹", rate: 1 },
  USD: { symbol: "$", rate: 0.012 },
  EUR: { symbol: "€", rate: 0.011 },
};

export interface NewAdminProductInput {
  name: string;
  category: string;
  subcategory: string;
  priceINR: number;
  wasPriceINR: number;
  imageUrl: string;
  shortDescription: string;
  featured: boolean;
}

interface StoreContextValue {
  products: Product[];
  categories: CategoryNode[];
  isCatalogLive: boolean;
  refreshCatalog: () => Promise<void>;
  cart: CartItem[];
  wishlist: string[];
  settings: UserSettings;
  orders: OrderRecord[];
  promoCode: string | null;
  cartCount: number;
  wishlistCount: number;
  subtotalINR: number;
  discountINR: number;
  totalINR: number;
  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  isWishlistOpen: boolean;
  setWishlistOpen: (open: boolean) => void;
  isSettingsOpen: boolean;
  setSettingsOpen: (open: boolean) => void;
  selectedProduct: Product | null;
  setSelectedProduct: (product: Product | null) => void;
  currentPath: string;
  navigate: (path: string) => void;
  formatPrice: (amountINR: number) => string;
  addToCart: (productId: string, variantId?: string, quantity?: number) => void;
  removeFromCart: (productId: string, variantId: string) => void;
  updateQuantity: (productId: string, variantId: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  applyPromoCode: (code: string) => boolean;
  removePromoCode: () => void;
  updateSettings: (partial: Partial<UserSettings>) => void;
  placeOrder: (
    paymentMethod: PaymentMethodId,
    shippingAddress: UserSettings["defaultAddress"]
  ) => OrderRecord;
  resetAllData: () => void;
  paymentMethods: PaymentMethodConfig[];
  togglePaymentMethod: (id: PaymentMethodId) => void;
  siteConfig: SiteConfig;
  updateSiteConfig: (partial: Partial<SiteConfig>) => void;
  isAdminAuthenticated: boolean;
  adminLogin: (email: string, password: string) => boolean;
  adminLogout: () => void;
  addAdminCategory: (name: string, parentCategoryId?: string) => void;
  addAdminProduct: (input: NewAdminProductInput) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [categories, setCategories] = useState<CategoryNode[]>(CATEGORY_TREE);
  const [isCatalogLive, setIsCatalogLive] = useState(false);

  const refreshCatalog = useCallback(async () => {
    try {
      const [liveCats, liveProds] = await Promise.all([
        fetchCategoriesFromApi(),
        fetchProductsFromApi(50),
      ]);
      if (liveCats.length > 0) setCategories(liveCats);
      if (liveProds.length > 0) setProducts(liveProds);
      setIsCatalogLive(true);
    } catch {
      setIsCatalogLive(false);
    }
  }, []);

  useEffect(() => {
    void refreshCatalog();
  }, [refreshCatalog]);

  const [cart, setCart] = useState<CartItem[]>(() =>
    readStorage<CartItem[]>(STORAGE_KEYS.CART, [])
  );
  const [wishlist, setWishlist] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.WISHLIST, ["santal-blanc", "chronographe-obsidian"])
  );
  const [settings, setSettings] = useState<UserSettings>(() =>
    readStorage<UserSettings>(STORAGE_KEYS.SETTINGS, DEFAULT_SETTINGS)
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    readStorage<OrderRecord[]>(STORAGE_KEYS.ORDERS, [])
  );
  const [promoCode, setPromoCode] = useState<string | null>(() =>
    readStorage<string | null>(
      STORAGE_KEYS.PROMO,
      DEFAULT_SETTINGS.autoApplyVipCode ? "NEWYEAR2027" : null
    )
  );
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethodConfig[]>(() =>
    readStorage<PaymentMethodConfig[]>(STORAGE_KEYS.PAYMENT_METHODS, DEFAULT_PAYMENT_METHODS)
  );
  const [siteConfig, setSiteConfig] = useState<SiteConfig>(() =>
    readStorage<SiteConfig>(STORAGE_KEYS.SITE_CONFIG, DEFAULT_SITE_CONFIG)
  );
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(() =>
    readStorage<boolean>(STORAGE_KEYS.ADMIN_AUTH, false)
  );

  const [currentPath, setCurrentPath] = useState<string>(() => window.location.pathname || "/");
  const [isCartOpen, setCartOpenState] = useState(
    () => window.location.pathname === "/cart"
  );
  const [isWishlistOpen, setWishlistOpenState] = useState(
    () => window.location.pathname === "/wishlist"
  );
  const [isSettingsOpen, setSettingsOpenState] = useState(
    () => window.location.pathname === "/settings"
  );
  const [selectedProduct, setSelectedProductState] = useState<Product | null>(() => {
    const path = window.location.pathname;
    if (path.startsWith("/product/")) {
      const slug = path.replace("/product/", "");
      return PRODUCTS.find((p) => p.slug === slug) || null;
    }
    return null;
  });

  const navigate = (path: string) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, "", path);
    }
    setCurrentPath(path);
    setCartOpenState(path === "/cart");
    setWishlistOpenState(path === "/wishlist");
    setSettingsOpenState(path === "/settings");
    if (path.startsWith("/product/")) {
      const slug = path.replace("/product/", "");
      setSelectedProductState(products.find((p) => p.slug === slug) || null);
    } else {
      setSelectedProductState(null);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const onPopState = () => {
      const path = window.location.pathname || "/";
      setCurrentPath(path);
      setCartOpenState(path === "/cart");
      setWishlistOpenState(path === "/wishlist");
      setSettingsOpenState(path === "/settings");
      if (path.startsWith("/product/")) {
        const slug = path.replace("/product/", "");
        setSelectedProductState(products.find((p) => p.slug === slug) || null);
      } else {
        setSelectedProductState(null);
      }
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [products]);

  const setCartOpen = (open: boolean) => {
    setCartOpenState(open);
    if (open) {
      window.history.pushState({}, "", "/cart");
      setCurrentPath("/cart");
    } else if (window.location.pathname === "/cart") {
      window.history.pushState({}, "", "/");
      setCurrentPath("/");
    }
  };

  const setWishlistOpen = (open: boolean) => {
    setWishlistOpenState(open);
    if (open) {
      window.history.pushState({}, "", "/wishlist");
      setCurrentPath("/wishlist");
    } else if (window.location.pathname === "/wishlist") {
      window.history.pushState({}, "", "/");
      setCurrentPath("/");
    }
  };

  const setSettingsOpen = (open: boolean) => {
    setSettingsOpenState(open);
    if (open) {
      window.history.pushState({}, "", "/settings");
      setCurrentPath("/settings");
    } else if (window.location.pathname === "/settings") {
      window.history.pushState({}, "", "/");
      setCurrentPath("/");
    }
  };

  const setSelectedProduct = (product: Product | null) => {
    setSelectedProductState(product);
    if (product) {
      const nextUrl = `/product/${product.slug}`;
      window.history.pushState({}, "", nextUrl);
      setCurrentPath(nextUrl);
    } else if (window.location.pathname.startsWith("/product/")) {
      window.history.pushState({}, "", "/");
      setCurrentPath("/");
    }
  };

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PROMO, JSON.stringify(promoCode));
  }, [promoCode]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PAYMENT_METHODS, JSON.stringify(paymentMethods));
  }, [paymentMethods]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SITE_CONFIG, JSON.stringify(siteConfig));
  }, [siteConfig]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ADMIN_AUTH, JSON.stringify(isAdminAuthenticated));
  }, [isAdminAuthenticated]);

  const formatPrice = (amountINR: number) => {
    const { symbol, rate } = CURRENCY_RATES[settings.currency];
    const converted = Math.round(amountINR * rate);
    return `${symbol}${converted.toLocaleString(
      settings.currency === "INR" ? "en-IN" : "en-US"
    )}`;
  };

  const addToCart = (productId: string, variantId?: string, quantity = 1) => {
    const product = products.find((p) => p.id === productId);
    if (!product) return;
    const resolvedVariantId = variantId || product.variants[0].id;

    setCart((prev) => {
      const existing = prev.find(
        (item) => item.productId === productId && item.variantId === resolvedVariantId
      );
      if (existing) {
        return prev.map((item) =>
          item.productId === productId && item.variantId === resolvedVariantId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { productId, variantId: resolvedVariantId, quantity }];
    });

    toast.success(`Added to Shopping Bag`, {
      description: `${product.name}`,
    });
  };

  const removeFromCart = (productId: string, variantId: string) => {
    setCart((prev) =>
      prev.filter(
        (item) => !(item.productId === productId && item.variantId === variantId)
      )
    );
  };

  const updateQuantity = (productId: string, variantId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, variantId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId && item.variantId === variantId
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (productId: string) => {
    const product = products.find((p) => p.id === productId);
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        toast("Removed from Wishlist", { description: product?.name });
        return prev.filter((id) => id !== productId);
      }
      toast.success("Saved to Wishlist", { description: product?.name });
      return [...prev, productId];
    });
  };

  const isWishlisted = (productId: string) => wishlist.includes(productId);

  const applyPromoCode = (code: string) => {
    const normalized = code.trim().toUpperCase();
    if (normalized === "NEWYEAR2027") {
      setPromoCode("NEWYEAR2027");
      toast.success("VIP Code NEWYEAR2027 Applied", {
        description: "Flat 25% Inaugural Patron privilege unlocked.",
      });
      return true;
    }
    toast.error("Invalid Voucher Code", {
      description: "Try NEWYEAR2027 for 25% inaugural VIP privilege.",
    });
    return false;
  };

  const removePromoCode = () => {
    setPromoCode(null);
    toast("Voucher removed");
  };

  const updateSettings = (partial: Partial<UserSettings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...partial };
      if (partial.autoApplyVipCode === true && !promoCode) {
        setPromoCode("NEWYEAR2027");
      }
      return next;
    });
  };

  const cartCount = useMemo(
    () => cart.reduce((acc, item) => acc + item.quantity, 0),
    [cart]
  );

  const wishlistCount = wishlist.length;

  const subtotalINR = useMemo(() => {
    return cart.reduce((sum, item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) return sum;
      const variant = product.variants.find((v) => v.id === item.variantId);
      const unitPrice = product.priceINR + (variant?.priceOffset ?? 0);
      return sum + unitPrice * item.quantity;
    }, 0);
  }, [cart, products]);

  const discountINR = useMemo(() => {
    if (promoCode === "NEWYEAR2027") {
      return Math.round(subtotalINR * 0.25);
    }
    return 0;
  }, [subtotalINR, promoCode]);

  const totalINR = Math.max(0, subtotalINR - discountINR);

  const placeOrder = (
    paymentMethod: PaymentMethodId,
    shippingAddress: UserSettings["defaultAddress"]
  ): OrderRecord => {
    const resolvedItems = cart
      .map((item) => {
        const product = products.find((p) => p.id === item.productId);
        if (!product) return null;
        const variant =
          product.variants.find((v) => v.id === item.variantId) || product.variants[0];
        return { product, variant, quantity: item.quantity };
      })
      .filter(Boolean) as OrderRecord["items"];

    const order: OrderRecord = {
      id: `RSV-${Math.floor(100000 + Math.random() * 900000)}`,
      createdAt: new Date().toISOString(),
      status: "CONFIRMED",
      items: resolvedItems,
      subtotalINR,
      discountINR,
      totalINR,
      promoCode,
      paymentMethod,
      shippingAddress,
    };

    setOrders((prev) => [order, ...prev]);
    setCart([]);
    toast.success(`Order ${order.id} Confirmed`, {
      description: "Complimentary Priority Shipping scheduled.",
    });
    return order;
  };

  const togglePaymentMethod = (id: PaymentMethodId) => {
    setPaymentMethods((prev) =>
      prev.map((m) => (m.id === id ? { ...m, active: !m.active } : m))
    );
    toast.success(`Updated ${id} payment status`);
  };

  const updateSiteConfig = (partial: Partial<SiteConfig>) => {
    setSiteConfig((prev) => ({ ...prev, ...partial }));
    toast.success("Storefront header & branding settings updated");
  };

  const adminLogin = (email: string, password: string) => {
    if (
      email.trim().toLowerCase() === "admin@rassvero.com" &&
      password.trim() === "admin123"
    ) {
      setIsAdminAuthenticated(true);
      toast.success("Welcome back, Admin");
      return true;
    }
    toast.error("Invalid Admin Credentials", {
      description: "Use admin@rassvero.com / admin123",
    });
    return false;
  };

  const adminLogout = () => {
    setIsAdminAuthenticated(false);
    toast("Signed out of Admin Portal");
  };

  const addAdminCategory = (name: string, parentCategoryId?: string) => {
    const slug = name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

    if (parentCategoryId) {
      setCategories((prev) =>
        prev.map((cat) =>
          cat.id === parentCategoryId
            ? {
                ...cat,
                subcategories: [
                  ...cat.subcategories,
                  { id: `sub-${Date.now()}`, name: name.trim(), slug },
                ],
              }
            : cat
        )
      );
      toast.success(`Subcategory "${name}" added`);
      return;
    }

    setCategories((prev) => [
      ...prev,
      {
        id: `cat-${Date.now()}`,
        name: name.trim(),
        slug,
        subcategories: [],
      },
    ]);
    toast.success(`Category "${name}" added`);
  };

  const addAdminProduct = (input: NewAdminProductInput) => {
    const id = `${input.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .slice(0, 24)}-${Date.now().toString().slice(-4)}`;
    const discountPct = Math.max(
      0,
      Math.round(((input.wasPriceINR - input.priceINR) / input.wasPriceINR) * 100)
    );

    const newProduct: Product = {
      id,
      slug: id,
      name: input.name,
      series: `${input.category} • ${input.subcategory}`,
      category: input.category,
      subcategory: input.subcategory,
      badge: input.featured ? "Featured" : "New Arrival",
      badgeVariant: input.featured ? "dark" : "light",
      priceINR: input.priceINR,
      wasPriceINR: input.wasPriceINR,
      discountBadge: discountPct > 0 ? `${discountPct}% OFF` : "NEW",
      shortDescription: input.shortDescription,
      story: input.shortDescription,
      images: [
        { url: input.imageUrl, caption: `${input.name} — Primary View` },
      ],
      specs: [
        { key: "Category", value: input.category },
        { key: "Collection", value: input.subcategory },
      ],
      variants: [
        { id: `${id}-std`, label: "Standard Edition", priceOffset: 0, inStock: true },
      ],
      rating: 4.9,
      reviewCount: 1,
      editionNumber: `DROP 001 / ${String(products.length + 1).padStart(2, "0")}`,
    };

    setProducts((prev) => [newProduct, ...prev]);
    toast.success(`Product "${input.name}" added to storefront`);
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
    toast.success(`Order ${orderId} updated to ${status}`);
  };

  const resetAllData = () => {
    setCart([]);
    setWishlist([]);
    setOrders([]);
    setSettings(DEFAULT_SETTINGS);
    setPromoCode("NEWYEAR2027");
    toast("Session preferences & bag reset to defaults");
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        categories,
        isCatalogLive,
        refreshCatalog,
        cart,
        wishlist,
        settings,
        orders,
        promoCode,
        cartCount,
        wishlistCount,
        subtotalINR,
        discountINR,
        totalINR,
        isCartOpen,
        setCartOpen,
        isWishlistOpen,
        setWishlistOpen,
        isSettingsOpen,
        setSettingsOpen,
        selectedProduct,
        setSelectedProduct,
        currentPath,
        navigate,
        formatPrice,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toggleWishlist,
        isWishlisted,
        applyPromoCode,
        removePromoCode,
        updateSettings,
        placeOrder,
        resetAllData,
        paymentMethods,
        togglePaymentMethod,
        siteConfig,
        updateSiteConfig,
        isAdminAuthenticated,
        adminLogin,
        adminLogout,
        addAdminCategory,
        addAdminProduct,
        updateOrderStatus,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
