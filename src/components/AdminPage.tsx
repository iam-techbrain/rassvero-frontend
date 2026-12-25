import { useMemo, useState } from "react";
import {
  ArrowLeft,
  CreditCard,
  ExternalLink,
  FolderTree,
  Image as ImageIcon,
  LayoutDashboard,
  Lock,
  LogOut,
  Menu,
  Package,
  Plus,
  Search,
  ShoppingBag,
  ShoppingCart,
  Trash2,
  TrendingUp,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { OrderStatus } from "@/types/store";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

type AdminSection =
  | "overview"
  | "products"
  | "categories"
  | "orders"
  | "carts"
  | "payments"
  | "header";

const NAV_ITEMS: { id: AdminSection; label: string; icon: typeof LayoutDashboard }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "products", label: "Products", icon: Package },
  { id: "categories", label: "Categories", icon: FolderTree },
  { id: "orders", label: "Orders", icon: ShoppingBag },
  { id: "carts", label: "Active Carts", icon: ShoppingCart },
  { id: "payments", label: "Payments", icon: CreditCard },
  { id: "header", label: "Header & Images", icon: ImageIcon },
];

export function AdminPage() {
  const {
    isAdminAuthenticated,
    adminLogin,
    adminLogout,
    navigate,
    categories,
    addAdminCategory,
    products,
    addAdminProduct,
    orders,
    updateOrderStatus,
    cart,
    subtotalINR,
    paymentMethods,
    togglePaymentMethod,
    siteConfig,
    updateSiteConfig,
    formatPrice,
    settings,
  } = useStore();

  const [section, setSection] = useState<AdminSection>("overview");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  // Login State
  const [email, setEmail] = useState("admin@rassvero.com");
  const [password, setPassword] = useState("");

  // Product Search
  const [productSearch, setProductSearch] = useState("");

  // Category Form State
  const [catName, setCatName] = useState("");
  const [parentCatId, setParentCatId] = useState<string>("none");

  // Product Form State
  const [prodName, setProdName] = useState("");
  const [prodCat, setProdCat] = useState(categories[0]?.name || "Olfactory Studio");
  const [prodSub, setProdSub] = useState(
    categories[0]?.subcategories[0]?.name || "Solid Perfumes"
  );
  const [prodPrice, setProdPrice] = useState("3999");
  const [prodWasPrice, setProdWasPrice] = useState("5499");
  const [prodImage, setProdImage] = useState(
    "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=800&auto=format&fit=crop&q=80"
  );
  const [prodDesc, setProdDesc] = useState("");
  const [prodFeatured, setProdFeatured] = useState(false);

  // Header Image Input
  const [newHeaderImage, setNewHeaderImage] = useState("");

  const totalRevenueINR = useMemo(
    () => orders.reduce((sum, o) => sum + o.totalINR, 0),
    [orders]
  );

  const filteredProducts = useMemo(() => {
    const q = productSearch.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.subcategory.toLowerCase().includes(q)
    );
  }, [products, productSearch]);

  if (!isAdminAuthenticated) {
    return (
      <section className="min-h-screen flex items-center justify-center bg-[#F8FAFC] px-4 py-12">
        <Card className="w-full max-w-md border-slate-200 shadow-elevated bg-white">
          <CardHeader className="space-y-1 text-center pb-4">
            <div className="mx-auto h-12 w-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-2 border border-indigo-100">
              <Lock className="h-5 w-5" />
            </div>
            <CardTitle className="text-xl font-bold text-slate-900">
              Rassvero Admin Panel
            </CardTitle>
            <CardDescription>
              Sign in to manage products, categories, orders, active carts, payments &amp; header.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                adminLogin(email, password);
              }}
              className="space-y-4"
            >
              <div className="space-y-1.5">
                <Label htmlFor="admin-email">Admin Email</Label>
                <Input
                  id="admin-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@rassvero.com"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="admin-password">Password</Label>
                <Input
                  id="admin-password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                />
              </div>

              <Alert className="bg-indigo-50/70 border-indigo-200 py-2.5">
                <AlertDescription className="text-[11px] text-indigo-800 flex items-center justify-between gap-2">
                  <span>Demo: admin@rassvero.com / admin123</span>
                  <Button
                    type="button"
                    variant="link"
                    size="sm"
                    className="h-auto p-0 text-[11px] text-indigo-700 font-semibold"
                    onClick={() => {
                      setEmail("admin@rassvero.com");
                      setPassword("admin123");
                    }}
                  >
                    Auto Fill
                  </Button>
                </AlertDescription>
              </Alert>

              <Button type="submit" className="w-full h-10 bg-[#0F172A] hover:bg-slate-800">
                Sign In to Admin Panel
              </Button>
              <Button
                type="button"
                variant="ghost"
                className="w-full text-xs text-slate-600"
                onClick={() => navigate("/")}
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Back to Storefront</span>
              </Button>
            </form>
          </CardContent>
        </Card>
      </section>
    );
  }

  const selectedCatObj = categories.find((c) => c.name === prodCat);

  const renderNavButtons = (onSelect?: () => void) =>
    NAV_ITEMS.map((item) => {
      const Icon = item.icon;
      const active = section === item.id;
      return (
        <Button
          key={item.id}
          type="button"
          variant={active ? "default" : "ghost"}
          onClick={() => {
            setSection(item.id);
            onSelect?.();
          }}
          className={cn(
            "w-full justify-start gap-2.5 h-10 rounded-xl text-xs font-semibold",
            active
              ? "bg-[#0F172A] text-white hover:bg-slate-800"
              : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
          )}
        >
          <Icon className={cn("h-4 w-4", active ? "text-indigo-300" : "text-slate-500")} />
          <span>{item.label}</span>
          {item.id === "orders" && orders.length > 0 && (
            <Badge className="ml-auto text-[10px] px-1.5 py-0 bg-indigo-500 text-white">
              {orders.length}
            </Badge>
          )}
        </Button>
      );
    });

  return (
    <div className="min-h-screen flex bg-[#F8FAFC]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 flex-col border-r border-slate-200 bg-white sticky top-0 h-screen">
        <div className="p-5 border-b border-slate-200 flex items-center justify-between">
          <div>
            <span className="font-sans text-lg font-bold tracking-tight text-slate-900">
              RASSVERO
            </span>
            <p className="text-[10px] font-mono uppercase tracking-[0.12em] text-indigo-600 font-semibold">
              Admin Console
            </p>
          </div>
          <Badge className="bg-indigo-50 text-indigo-700 border border-indigo-200 text-[9px]">
            LIVE
          </Badge>
        </div>

        <nav className="flex-1 p-3.5 space-y-1 overflow-y-auto">
          {renderNavButtons()}
        </nav>

        <div className="p-4 border-t border-slate-200 space-y-2">
          <Button
            variant="outline"
            size="sm"
            className="w-full justify-between text-xs border-slate-200"
            onClick={() => navigate("/")}
          >
            <span>View Storefront</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="w-full justify-start text-xs text-rose-600 hover:bg-rose-50 hover:text-rose-700"
            onClick={adminLogout}
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Sign Out</span>
          </Button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Admin Header (Mobile + Desktop) */}
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            {/* Mobile Drawer Menu */}
            <Sheet open={mobileNavOpen} onOpenChange={setMobileNavOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="lg:hidden h-9 w-9 rounded-lg border-slate-200"
                  aria-label="Open Admin Menu"
                >
                  <Menu className="h-4 w-4" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="p-0 flex flex-col">
                <SheetHeader className="bg-slate-50">
                  <SheetTitle>RASSVERO ADMIN</SheetTitle>
                  <SheetDescription>Launch: {siteConfig.launchDateText}</SheetDescription>
                </SheetHeader>
                <div className="flex-1 p-4 space-y-1">
                  {renderNavButtons(() => setMobileNavOpen(false))}
                </div>
                <div className="p-4 border-t border-slate-200 space-y-2">
                  <Button
                    variant="outline"
                    className="w-full justify-between text-xs"
                    onClick={() => {
                      setMobileNavOpen(false);
                      navigate("/");
                    }}
                  >
                    <span>View Storefront</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Button>
                  <Button
                    variant="ghost"
                    className="w-full justify-start text-xs text-rose-600"
                    onClick={adminLogout}
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    <span>Sign Out</span>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>

            <div>
              <h1 className="font-sans text-base sm:text-lg font-bold text-slate-900 capitalize">
                {NAV_ITEMS.find((n) => n.id === section)?.label}
              </h1>
              <p className="text-[11px] text-slate-500 hidden sm:block">
                Launch Date: {siteConfig.launchDateText}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate("/")}
              className="rounded-lg text-xs border-slate-200"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Storefront</span>
            </Button>
            <Button
              size="sm"
              onClick={() => setSection("products")}
              className="rounded-lg text-xs bg-[#0F172A] hover:bg-slate-800"
            >
              <Plus className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Add Product</span>
            </Button>
          </div>
        </header>

        {/* Mobile Quick Section Strip */}
        <div className="lg:hidden bg-white border-b border-slate-200 px-3 py-2 flex items-center gap-1.5 overflow-x-auto">
          {NAV_ITEMS.map((item) => (
            <Button
              key={item.id}
              type="button"
              size="sm"
              variant={section === item.id ? "default" : "outline"}
              onClick={() => setSection(item.id)}
              className="h-7 rounded-full px-3 text-[11px] shrink-0 border-slate-200"
            >
              {item.label}
            </Button>
          ))}
        </div>

        {/* Section Body */}
        <main className="flex-1 p-4 sm:p-6 max-w-[1200px] w-full mx-auto space-y-6">
          {/* 0. OVERVIEW */}
          {section === "overview" && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                <Card className="border-slate-200">
                  <CardContent className="p-4 space-y-1">
                    <div className="flex items-center justify-between text-slate-500">
                      <span className="text-[11px] font-semibold uppercase">Revenue</span>
                      <TrendingUp className="h-4 w-4 text-indigo-600" />
                    </div>
                    <p className="font-mono text-xl sm:text-2xl font-bold text-slate-900">
                      {formatPrice(totalRevenueINR)}
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-slate-200">
                  <CardContent className="p-4 space-y-1">
                    <div className="flex items-center justify-between text-slate-500">
                      <span className="text-[11px] font-semibold uppercase">Orders</span>
                      <ShoppingBag className="h-4 w-4 text-indigo-600" />
                    </div>
                    <p className="font-mono text-xl sm:text-2xl font-bold text-slate-900">
                      {orders.length}
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-slate-200">
                  <CardContent className="p-4 space-y-1">
                    <div className="flex items-center justify-between text-slate-500">
                      <span className="text-[11px] font-semibold uppercase">Products</span>
                      <Package className="h-4 w-4 text-indigo-600" />
                    </div>
                    <p className="font-mono text-xl sm:text-2xl font-bold text-slate-900">
                      {products.length}
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-slate-200">
                  <CardContent className="p-4 space-y-1">
                    <div className="flex items-center justify-between text-slate-500">
                      <span className="text-[11px] font-semibold uppercase">Active Bag</span>
                      <ShoppingCart className="h-4 w-4 text-indigo-600" />
                    </div>
                    <p className="font-mono text-xl sm:text-2xl font-bold text-indigo-600">
                      {formatPrice(subtotalINR)}
                    </p>
                  </CardContent>
                </Card>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <Card className="border-slate-200">
                  <CardHeader className="pb-3 flex-row items-center justify-between space-y-0">
                    <div>
                      <CardTitle className="text-base">Recent Orders</CardTitle>
                      <CardDescription>Latest customer checkouts</CardDescription>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-xs"
                      onClick={() => setSection("orders")}
                    >
                      View All
                    </Button>
                  </CardHeader>
                  <CardContent className="space-y-2.5">
                    {orders.length === 0 ? (
                      <p className="text-xs text-slate-500 py-6 text-center">
                        No orders placed yet.
                      </p>
                    ) : (
                      orders.slice(0, 4).map((o) => (
                        <div
                          key={o.id}
                          className="flex items-center justify-between p-3 rounded-xl border border-slate-200 bg-slate-50/70 text-xs"
                        >
                          <div>
                            <p className="font-mono font-bold text-slate-900">{o.id}</p>
                            <p className="text-[11px] text-slate-500">
                              {o.shippingAddress.fullName || "Patron"} • {o.paymentMethod}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="font-mono font-bold text-slate-900">
                              {formatPrice(o.totalINR)}
                            </p>
                            <Badge variant="outline" className="text-[9px]">
                              {o.status ?? "CONFIRMED"}
                            </Badge>
                          </div>
                        </div>
                      ))
                    )}
                  </CardContent>
                </Card>

                <Card className="border-slate-200">
                  <CardHeader className="pb-3 flex-row items-center justify-between space-y-0">
                    <div>
                      <CardTitle className="text-base">Active Payment Methods</CardTitle>
                      <CardDescription>Enabled checkout gateways</CardDescription>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-xs"
                      onClick={() => setSection("payments")}
                    >
                      Configure
                    </Button>
                  </CardHeader>
                  <CardContent className="space-y-2.5">
                    {paymentMethods.map((m) => (
                      <div
                        key={m.id}
                        className="flex items-center justify-between p-3 rounded-xl border border-slate-200 bg-slate-50/70 text-xs"
                      >
                        <span className="font-semibold text-slate-900">{m.label}</span>
                        <Badge
                          className={
                            m.active
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px]"
                              : "bg-slate-200 text-slate-600 text-[10px]"
                          }
                        >
                          {m.active ? "ACTIVE" : "INACTIVE"}
                        </Badge>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {/* 1. PRODUCTS */}
          {section === "products" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <Card className="lg:col-span-5 border-slate-200">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Add New Product</CardTitle>
                  <CardDescription>
                    Appears immediately on the storefront showcase.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      addAdminProduct({
                        name: prodName,
                        category: prodCat,
                        subcategory: prodSub,
                        priceINR: Number(prodPrice) || 2999,
                        wasPriceINR: Number(prodWasPrice) || 3999,
                        imageUrl: prodImage,
                        shortDescription: prodDesc || "Handcrafted Drop 001 luxury piece.",
                        featured: prodFeatured,
                      });
                      setProdName("");
                      setProdDesc("");
                    }}
                    className="space-y-3"
                  >
                    <div className="space-y-1">
                      <Label>Product Name</Label>
                      <Input
                        required
                        value={prodName}
                        onChange={(e) => setProdName(e.target.value)}
                        placeholder="e.g. Solid Perfume • Cedar Noir"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div className="space-y-1">
                        <Label>Category</Label>
                        <Select
                          value={prodCat}
                          onValueChange={(v) => {
                            setProdCat(v);
                            const found = categories.find((c) => c.name === v);
                            setProdSub(found?.subcategories[0]?.name || "General");
                          }}
                        >
                          <SelectTrigger className="h-9 text-xs">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {categories.map((c) => (
                              <SelectItem key={c.id} value={c.name}>
                                {c.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-1">
                        <Label>Subcategory</Label>
                        <Select value={prodSub} onValueChange={setProdSub}>
                          <SelectTrigger className="h-9 text-xs">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {(selectedCatObj?.subcategories ?? []).length > 0 ? (
                              selectedCatObj!.subcategories.map((s) => (
                                <SelectItem key={s.id} value={s.name}>
                                  {s.name}
                                </SelectItem>
                              ))
                            ) : (
                              <SelectItem value="General">General</SelectItem>
                            )}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <div className="space-y-1">
                        <Label>Sale Price (INR)</Label>
                        <Input
                          type="number"
                          required
                          value={prodPrice}
                          onChange={(e) => setProdPrice(e.target.value)}
                        />
                      </div>
                      <div className="space-y-1">
                        <Label>MRP (INR)</Label>
                        <Input
                          type="number"
                          required
                          value={prodWasPrice}
                          onChange={(e) => setProdWasPrice(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <Label>Image URL</Label>
                      <Input
                        required
                        value={prodImage}
                        onChange={(e) => setProdImage(e.target.value)}
                        placeholder="https://..."
                      />
                    </div>

                    <div className="space-y-1">
                      <Label>Short Description</Label>
                      <Textarea
                        value={prodDesc}
                        onChange={(e) => setProdDesc(e.target.value)}
                        placeholder="Craftsmanship, notes, or material specs..."
                        className="min-h-[68px] text-xs"
                      />
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <Label>Mark as Featured</Label>
                      <Switch
                        checked={prodFeatured}
                        onCheckedChange={setProdFeatured}
                      />
                    </div>

                    <Button type="submit" className="w-full bg-[#0F172A] hover:bg-slate-800">
                      <Plus className="h-4 w-4" />
                      <span>Add Product</span>
                    </Button>
                  </form>
                </CardContent>
              </Card>

              <Card className="lg:col-span-7 border-slate-200">
                <CardHeader className="pb-3 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-base">
                        All Products ({filteredProducts.length})
                      </CardTitle>
                      <CardDescription>Live catalog inventory</CardDescription>
                    </div>
                  </div>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <Input
                      value={productSearch}
                      onChange={(e) => setProductSearch(e.target.value)}
                      placeholder="Search product, category, subcategory..."
                      className="pl-9 h-9 text-xs"
                    />
                  </div>
                </CardHeader>
                <CardContent className="space-y-2.5 max-h-[540px] overflow-y-auto">
                  {filteredProducts.map((p) => (
                    <div
                      key={p.id}
                      className="flex items-center gap-3 p-2.5 rounded-xl border border-slate-200 bg-slate-50/60"
                    >
                      <img
                        src={p.images[0].url}
                        alt={p.name}
                        className="w-12 h-12 rounded-lg object-cover shrink-0 bg-white"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold text-slate-900 truncate">
                          {p.name}
                        </p>
                        <p className="text-[11px] text-slate-500 truncate">
                          {p.category} • {p.subcategory}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="font-mono text-xs font-bold text-slate-900">
                          {formatPrice(p.priceINR)}
                        </p>
                        <Badge variant="outline" className="text-[9px]">
                          {p.badge}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          )}

          {/* 2. CATEGORIES */}
          {section === "categories" && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
              <Card className="md:col-span-5 border-slate-200">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Add Category / Subcategory</CardTitle>
                  <CardDescription>
                    Create a top-level category or attach a subcategory.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!catName.trim()) return;
                      addAdminCategory(
                        catName,
                        parentCatId === "none" ? undefined : parentCatId
                      );
                      setCatName("");
                    }}
                    className="space-y-3"
                  >
                    <div className="space-y-1">
                      <Label>Category / Subcategory Name</Label>
                      <Input
                        required
                        value={catName}
                        onChange={(e) => setCatName(e.target.value)}
                        placeholder="e.g. Travel Cases"
                      />
                    </div>

                    <div className="space-y-1">
                      <Label>Parent Category (Optional)</Label>
                      <Select value={parentCatId} onValueChange={setParentCatId}>
                        <SelectTrigger className="h-9 text-xs">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="none">None (Top-Level Category)</SelectItem>
                          {categories.map((c) => (
                            <SelectItem key={c.id} value={c.id}>
                              Subcategory of: {c.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <Button type="submit" className="w-full bg-[#0F172A] hover:bg-slate-800">
                      <Plus className="h-4 w-4" />
                      <span>Save Category</span>
                    </Button>
                  </form>
                </CardContent>
              </Card>

              <Card className="md:col-span-7 border-slate-200">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Category Hierarchy</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {categories.map((cat) => (
                    <div
                      key={cat.id}
                      className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-slate-900">{cat.name}</span>
                        <Badge variant="secondary" className="font-mono text-[10px]">
                          {products.filter((p) => p.category === cat.name).length} items
                        </Badge>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {cat.subcategories.map((sub) => (
                          <Badge
                            key={sub.id}
                            variant="outline"
                            className="bg-white text-[11px] font-medium"
                          >
                            {sub.name}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          )}

          {/* 3. ORDERS */}
          {section === "orders" && (
            <Card className="border-slate-200">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Customer Orders ({orders.length})</CardTitle>
                <CardDescription>
                  View order details, shipping addresses, and update fulfillment status.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {orders.length === 0 ? (
                  <p className="text-sm text-slate-500 py-8 text-center">
                    No orders placed yet. Place an order from the Shopping Bag to see it here.
                  </p>
                ) : (
                  orders.map((order) => (
                    <div
                      key={order.id}
                      className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <span className="font-mono text-xs font-bold text-slate-900">
                            {order.id}
                          </span>
                          <span className="text-xs text-slate-500 ml-2">
                            {new Date(order.createdAt).toLocaleString()}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="text-[10px]">
                            {order.paymentMethod}
                          </Badge>
                          <Select
                            value={order.status ?? "CONFIRMED"}
                            onValueChange={(v) =>
                              updateOrderStatus(order.id, v as OrderStatus)
                            }
                          >
                            <SelectTrigger className="h-8 w-32 text-[11px]">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="PENDING">PENDING</SelectItem>
                              <SelectItem value="CONFIRMED">CONFIRMED</SelectItem>
                              <SelectItem value="SHIPPED">SHIPPED</SelectItem>
                              <SelectItem value="DELIVERED">DELIVERED</SelectItem>
                              <SelectItem value="CANCELLED">CANCELLED</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="text-xs text-slate-600">
                        <strong className="text-slate-900">
                          {order.shippingAddress.fullName || "Customer"}
                        </strong>{" "}
                        • {order.shippingAddress.phone} •{" "}
                        {order.shippingAddress.street}, {order.shippingAddress.city}{" "}
                        {order.shippingAddress.postalCode}
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-slate-200 text-xs font-semibold">
                        <span>{order.items.length} product(s)</span>
                        <span className="font-mono text-slate-900">
                          {formatPrice(order.totalINR)}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </CardContent>
            </Card>
          )}

          {/* 4. ACTIVE CARTS */}
          {section === "carts" && (
            <Card className="border-slate-200">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">
                  Active Shopping Carts ({cart.length} line items)
                </CardTitle>
                <CardDescription>
                  Live items currently added to patron bags ({settings.memberName} •{" "}
                  {settings.memberEmail}).
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {cart.length === 0 ? (
                  <p className="text-sm text-slate-500 py-8 text-center">
                    No active items in shopping bags right now.
                  </p>
                ) : (
                  cart.map((item) => {
                    const product = products.find((p) => p.id === item.productId);
                    if (!product) return null;
                    return (
                      <div
                        key={`${item.productId}-${item.variantId}`}
                        className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 bg-slate-50/60"
                      >
                        <img
                          src={product.images[0].url}
                          alt={product.name}
                          className="w-11 h-11 rounded-lg object-cover shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-semibold text-slate-900 truncate">
                            {product.name}
                          </p>
                          <p className="text-[11px] text-slate-500">
                            Patron: {settings.memberName} • Qty: {item.quantity}
                          </p>
                        </div>
                        <span className="font-mono text-xs font-bold text-slate-900">
                          {formatPrice(product.priceINR * item.quantity)}
                        </span>
                      </div>
                    );
                  })
                )}
              </CardContent>
            </Card>
          )}

          {/* 5. PAYMENTS */}
          {section === "payments" && (
            <Card className="border-slate-200">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Payment Models Control</CardTitle>
                <CardDescription>
                  Activate or deactivate checkout payment options in real time.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {paymentMethods.map((method) => (
                  <div
                    key={method.id}
                    className="flex items-center justify-between gap-3 p-4 rounded-xl border border-slate-200 bg-slate-50/60"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-xs font-bold text-slate-900">{method.label}</p>
                        <Badge
                          className={
                            method.active
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-200 text-[9px]"
                              : "bg-slate-200 text-slate-600 text-[9px]"
                          }
                        >
                          {method.active ? "ACTIVE" : "INACTIVE"}
                        </Badge>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        {method.description}
                      </p>
                    </div>
                    <Switch
                      checked={method.active}
                      onCheckedChange={() => togglePaymentMethod(method.id)}
                    />
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {/* 6. HEADER & IMAGES */}
          {section === "header" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <Card className="lg:col-span-6 border-slate-200">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Header &amp; Launch Settings</CardTitle>
                  <CardDescription>
                    Update logo, top announcement bar, and launch date (15 January 2027).
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3.5">
                  <div className="space-y-1">
                    <Label>Header Logo URL</Label>
                    <Input
                      value={siteConfig.logoUrl}
                      onChange={(e) => updateSiteConfig({ logoUrl: e.target.value })}
                    />
                  </div>
                  <div className="space-y-1">
                    <Label>Top Announcement Text</Label>
                    <Input
                      value={siteConfig.announcementText}
                      onChange={(e) =>
                        updateSiteConfig({ announcementText: e.target.value })
                      }
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div className="space-y-1">
                      <Label>Launch Date Text</Label>
                      <Input
                        value={siteConfig.launchDateText}
                        onChange={(e) =>
                          updateSiteConfig({ launchDateText: e.target.value })
                        }
                      />
                    </div>
                    <div className="space-y-1">
                      <Label>Hero Badge Text</Label>
                      <Input
                        value={siteConfig.heroBadgeText}
                        onChange={(e) =>
                          updateSiteConfig({ heroBadgeText: e.target.value })
                        }
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="lg:col-span-6 border-slate-200">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Header &amp; Brand Images</CardTitle>
                  <CardDescription>
                    Add or remove images and set any image as the active Header Logo.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!newHeaderImage.trim()) return;
                      updateSiteConfig({
                        headerImages: [...siteConfig.headerImages, newHeaderImage.trim()],
                      });
                      setNewHeaderImage("");
                    }}
                    className="flex gap-2"
                  >
                    <Input
                      value={newHeaderImage}
                      onChange={(e) => setNewHeaderImage(e.target.value)}
                      placeholder="Paste image URL to add..."
                      className="text-xs"
                    />
                    <Button type="submit" size="sm" className="shrink-0">
                      <Plus className="h-3.5 w-3.5" />
                      <span>Add</span>
                    </Button>
                  </form>

                  <Separator />

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {siteConfig.headerImages.map((imgUrl, idx) => (
                      <div
                        key={`${imgUrl}-${idx}`}
                        className="rounded-xl border border-slate-200 p-2 bg-slate-50 space-y-2"
                      >
                        <img
                          src={imgUrl}
                          alt={`Header asset ${idx + 1}`}
                          className="w-full h-20 object-contain rounded-lg bg-white p-1"
                        />
                        <div className="flex items-center justify-between gap-1">
                          <Button
                            type="button"
                            size="sm"
                            variant={siteConfig.logoUrl === imgUrl ? "default" : "outline"}
                            className="h-7 text-[10px] flex-1"
                            onClick={() => updateSiteConfig({ logoUrl: imgUrl })}
                          >
                            {siteConfig.logoUrl === imgUrl ? "Active Logo" : "Use Logo"}
                          </Button>
                          <Button
                            type="button"
                            size="icon"
                            variant="ghost"
                            className="h-7 w-7 text-rose-500"
                            onClick={() =>
                              updateSiteConfig({
                                headerImages: siteConfig.headerImages.filter(
                                  (_, i) => i !== idx
                                ),
                              })
                            }
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
