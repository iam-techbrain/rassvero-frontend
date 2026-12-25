import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  CreditCard,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  Truck,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { OrderRecord } from "@/types/store";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

type BagView = "bag" | "checkout" | "confirmed";

export function CartSheet() {
  const {
    products,
    cart,
    isCartOpen,
    setCartOpen,
    updateQuantity,
    removeFromCart,
    subtotalINR,
    discountINR,
    totalINR,
    promoCode,
    applyPromoCode,
    removePromoCode,
    formatPrice,
    settings,
    paymentMethods,
    placeOrder,
  } = useStore();

  const [view, setView] = useState<BagView>("bag");
  const [promoInput, setPromoInput] = useState("");
  const [paymentMethod, setPaymentMethod] =
    useState<OrderRecord["paymentMethod"]>("UPI");
  const [address, setAddress] = useState(settings.defaultAddress);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  const handleClose = (open: boolean) => {
    setCartOpen(open);
    if (!open && view === "confirmed") {
      setTimeout(() => setView("bag"), 300);
    }
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const order = placeOrder(paymentMethod, address);
    setConfirmedOrder(order);
    setView("confirmed");
  };

  return (
    <Sheet open={isCartOpen} onOpenChange={handleClose}>
      <SheetContent side="right" className="p-0 flex flex-col">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5" />
            <span>
              {view === "bag" && "Shopping Bag"}
              {view === "checkout" && "Secure Checkout"}
              {view === "confirmed" && "Allocation Confirmed"}
            </span>
          </SheetTitle>
          <SheetDescription>
            {view === "bag" && "Complimentary Priority Shipping on all Inaugural Drop orders."}
            {view === "checkout" && "Safe & seamless checkout • 7-day doorstep returns."}
            {view === "confirmed" && "Your serialized Rassvero pieces are being prepared."}
          </SheetDescription>
        </SheetHeader>

        {/* STEP 1: BAG */}
        {view === "bag" && (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16">
                  <div className="h-14 w-14 rounded-full bg-[#F4F5F7] flex items-center justify-center mb-4">
                    <ShoppingBag className="h-6 w-6 text-[#555B68]" />
                  </div>
                  <h4 className="font-serif text-xl text-[#111317] mb-1">
                    Your Bag is Empty
                  </h4>
                  <p className="text-xs text-[#555B68] max-w-xs mb-6">
                    Explore our solid perfumes, Swiss horology, and Italian leather pieces to
                    begin.
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setCartOpen(false);
                      document
                        .getElementById("showcase")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    Explore Collection
                  </Button>
                </div>
              ) : (
                cart.map((item) => {
                  const product = products.find((p) => p.id === item.productId);
                  if (!product) return null;
                  const variant =
                    product.variants.find((v) => v.id === item.variantId) ||
                    product.variants[0];
                  const unitPrice = product.priceINR + variant.priceOffset;

                  return (
                    <Card
                      key={`${item.productId}-${item.variantId}`}
                      className="rounded-2xl bg-[#FBFBFC] shadow-none"
                    >
                      <CardContent className="p-3.5 flex gap-3.5">
                        <img
                          src={product.images[0].url}
                          alt={product.name}
                          className="w-20 h-20 rounded-xl object-cover bg-[#F4F5F7] shrink-0"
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
                                onClick={() => removeFromCart(item.productId, item.variantId)}
                                aria-label="Remove item"
                                className="h-6 w-6 text-[#8E95A5] hover:text-red-500"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </Button>
                            </div>
                            <p className="text-[11px] text-[#555B68] truncate">
                              {variant.label}
                            </p>
                          </div>

                          <div className="flex items-center justify-between mt-2">
                            <div className="flex items-center border border-[rgba(17,19,23,0.14)] rounded-md bg-white">
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                onClick={() =>
                                  updateQuantity(
                                    item.productId,
                                    item.variantId,
                                    item.quantity - 1
                                  )
                                }
                                className="h-7 w-7 rounded-none"
                              >
                                <Minus className="h-3 w-3" />
                              </Button>
                              <span className="px-2.5 font-mono text-xs font-bold">
                                {item.quantity}
                              </span>
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                onClick={() =>
                                  updateQuantity(
                                    item.productId,
                                    item.variantId,
                                    item.quantity + 1
                                  )
                                }
                                className="h-7 w-7 rounded-none"
                              >
                                <Plus className="h-3 w-3" />
                              </Button>
                            </div>

                            <span className="font-mono text-sm font-bold text-[#111317]">
                              {formatPrice(unitPrice * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t border-[rgba(17,19,23,0.1)] bg-white p-6 space-y-4">
                {/* Promo Code */}
                {promoCode ? (
                  <Alert className="py-2.5 px-3.5 bg-[#F0F4F8] border-transparent flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#111317]">
                      <Tag className="h-3.5 w-3.5" />
                      <span>
                        VIP Code <span className="font-mono">{promoCode}</span> (25% Off)
                      </span>
                    </div>
                    <Button
                      type="button"
                      variant="link"
                      size="sm"
                      onClick={removePromoCode}
                      className="h-auto p-0 text-[11px] text-[#555B68]"
                    >
                      Remove
                    </Button>
                  </Alert>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (applyPromoCode(promoInput)) setPromoInput("");
                    }}
                    className="flex gap-2"
                  >
                    <Input
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Voucher code (try NEWYEAR2027)"
                      className="h-10 text-xs font-mono uppercase"
                    />
                    <Button type="submit" variant="outline" className="h-10 px-4 text-xs">
                      Apply
                    </Button>
                  </form>
                )}

                <Separator />

                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between text-[#555B68]">
                    <span>Subtotal</span>
                    <span className="font-mono font-medium text-[#111317]">
                      {formatPrice(subtotalINR)}
                    </span>
                  </div>
                  {discountINR > 0 && (
                    <div className="flex justify-between text-emerald-700 font-medium">
                      <span>VIP Patron Privilege (25%)</span>
                      <span className="font-mono">-{formatPrice(discountINR)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#555B68]">
                    <span className="inline-flex items-center gap-1">
                      <Truck className="h-3.5 w-3.5" /> Priority Shipping
                    </span>
                    <span className="font-mono font-semibold text-[#111317]">
                      COMPLIMENTARY
                    </span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-[rgba(17,19,23,0.08)] text-sm font-bold text-[#111317]">
                    <span>Total</span>
                    <span className="font-mono text-base">{formatPrice(totalINR)}</span>
                  </div>
                </div>

                <Button
                  className="w-full h-11 rounded-xl text-xs uppercase tracking-[0.12em]"
                  onClick={() => {
                    setAddress(settings.defaultAddress);
                    setView("checkout");
                  }}
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            )}
          </>
        )}

        {/* STEP 2: CHECKOUT */}
        {view === "checkout" && (
          <form
            onSubmit={handleCheckoutSubmit}
            className="flex-1 flex flex-col overflow-hidden"
          >
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setView("bag")}
                className="px-2 text-xs text-[#555B68]"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Back to Bag
              </Button>

              <div className="space-y-3">
                <Label className="block text-[#111317]">1. Delivery Coordinates</Label>
                <div className="space-y-2.5">
                  <Input
                    required
                    placeholder="Full Name"
                    value={address.fullName}
                    onChange={(e) =>
                      setAddress({ ...address, fullName: e.target.value })
                    }
                    className="h-10 text-xs"
                  />
                  <Input
                    required
                    placeholder="Phone Number"
                    value={address.phone}
                    onChange={(e) =>
                      setAddress({ ...address, phone: e.target.value })
                    }
                    className="h-10 text-xs"
                  />
                  <Input
                    required
                    placeholder="Street Address"
                    value={address.street}
                    onChange={(e) =>
                      setAddress({ ...address, street: e.target.value })
                    }
                    className="h-10 text-xs"
                  />
                  <div className="grid grid-cols-2 gap-2.5">
                    <Input
                      required
                      placeholder="City"
                      value={address.city}
                      onChange={(e) =>
                        setAddress({ ...address, city: e.target.value })
                      }
                      className="h-10 text-xs"
                    />
                    <Input
                      required
                      placeholder="Postal Code"
                      value={address.postalCode}
                      onChange={(e) =>
                        setAddress({ ...address, postalCode: e.target.value })
                      }
                      className="h-10 text-xs"
                    />
                  </div>
                </div>
              </div>

              <Separator />

              <div className="space-y-3">
                <Label className="block text-[#111317]">2. Payment Method</Label>
                <div className="grid grid-cols-2 gap-2.5">
                  {paymentMethods
                    .filter((m) => m.active)
                    .map((method) => (
                      <Button
                        key={method.id}
                        type="button"
                        variant={paymentMethod === method.id ? "default" : "outline"}
                        onClick={() => setPaymentMethod(method.id)}
                        className="justify-start h-auto py-3 px-3.5 rounded-xl text-xs"
                      >
                        <CreditCard className="h-3.5 w-3.5" />
                        <span>{method.id === "COD" ? "Cash on Delivery" : method.id}</span>
                      </Button>
                    ))}
                </div>
              </div>
            </div>

            <div className="border-t border-[rgba(17,19,23,0.1)] bg-white p-6 space-y-3">
              <div className="flex justify-between text-sm font-bold text-[#111317]">
                <span>Payable Total</span>
                <span className="font-mono text-base">{formatPrice(totalINR)}</span>
              </div>
              <Button
                type="submit"
                className="w-full h-11 rounded-xl text-xs uppercase tracking-[0.12em]"
              >
                Confirm &amp; Place Order
              </Button>
            </div>
          </form>
        )}

        {/* STEP 3: ORDER CONFIRMED */}
        {view === "confirmed" && confirmedOrder && (
          <div className="flex-1 overflow-y-auto px-6 py-8 flex flex-col items-center text-center">
            <div className="h-14 w-14 rounded-full bg-[#111317] text-white flex items-center justify-center mb-4">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <Badge className="mb-3 font-mono">{confirmedOrder.id}</Badge>
            <h4 className="font-serif text-2xl font-semibold text-[#111317] mb-2">
              Thank You, {confirmedOrder.shippingAddress.fullName}
            </h4>
            <Alert className="mb-6 text-left">
              <AlertDescription>
                Your order has been registered with climate-sealed packaging and serialized
                authenticity certificates.
              </AlertDescription>
            </Alert>

            <Card className="w-full rounded-2xl bg-[#FBFBFC] shadow-none mb-6">
              <CardContent className="p-4 text-left space-y-2.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#555B68]">Payment Method</span>
                  <span className="font-semibold text-[#111317]">
                    {confirmedOrder.paymentMethod}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#555B68]">Destination</span>
                  <span className="font-semibold text-[#111317] text-right">
                    {confirmedOrder.shippingAddress.city},{" "}
                    {confirmedOrder.shippingAddress.postalCode}
                  </span>
                </div>
                <Separator />
                <div className="flex justify-between font-bold text-[#111317]">
                  <span>Total Paid</span>
                  <span className="font-mono">{formatPrice(confirmedOrder.totalINR)}</span>
                </div>
              </CardContent>
            </Card>

            <Button
              className="w-full rounded-xl"
              onClick={() => {
                setCartOpen(false);
                setView("bag");
              }}
            >
              Continue Exploring Rassvero
            </Button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
