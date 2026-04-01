"use client";

import { useState, useEffect } from "react";
import { Search, ChevronDown, ChevronUp, Trash2, ArrowLeft, CreditCard, Wallet } from "lucide-react";
import { menuItems, categories, Category, MenuItem } from "@/data/menu";
import Image from "next/image";
import clsx from "clsx";
import POSSkeleton from "@/components/ui/POSSkeleton";

type OrderItem = { item: MenuItem; qty: number; note: string };
type OrderType = "Dine In" | "Take It" | "Delivery";
type PaymentMethod = "Credit Card" | "Paypal" | "Cash";

const defaultCart: OrderItem[] = [
  { item: menuItems[0], qty: 2, note: "Please, just a little bit spicy only." },
  { item: menuItems[1], qty: 1, note: "" },
  { item: menuItems[4], qty: 2, note: "" },
  { item: menuItems[3], qty: 1, note: "" },
  { item: menuItems[2], qty: 1, note: "" },
  { item: menuItems[5], qty: 1, note: "" },
];

export default function POSPage() {
  const [activeCategory, setActiveCategory] = useState<Category>("Hot Dishes");
  const [orderType, setOrderType] = useState<OrderType>("Dine In");
  const [cart, setCart] = useState<OrderItem[]>(defaultCart);
  const [search, setSearch] = useState("");
  const [showPayment, setShowPayment] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("Credit Card");
  const [tableNo, setTableNo] = useState("001");
  const [showDineIn, setShowDineIn] = useState(false);
  const [dineInOption, setDineInOption] = useState("Dine In");
  const [isLoading, setIsLoading] = useState(true);


  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const filtered = menuItems.filter(
    (m) => m.category === activeCategory &&
      m.name.toLowerCase().includes(search.toLowerCase())
  );

  const addToCart = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.item.id === item.id);
      if (existing) return prev.map((c) => c.item.id === item.id ? { ...c, qty: c.qty + 1 } : c);
      return [...prev, { item, qty: 1, note: "" }];
    });
  };

  const updateQty = (id: number, delta: number) => {
    setCart((prev) => prev
      .map((c) =>
        c.item.id === id ? { ...c, qty: c.qty + delta } : c
      )
      .filter((c) => c.qty > 0));
  };

  const removeFromCart = (id: number) => {
    setCart((prev) => prev.filter((c) => c.item.id !== id));
  };

  const subtotal = cart.reduce((sum, c) => sum + c.item.price * c.qty, 0);
  const formatRp = (n: number) => `Rp. ${n.toLocaleString("id-ID")}`;

  const handleConfirm = () => {
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      setShowPayment(false);
      setCart(defaultCart);
    }, 2000);
  };

  if (isLoading) return <POSSkeleton />;



  return (
    <div className="flex h-screen overflow-hidden ml-[104px]" style={{ backgroundColor: "#252836" }}>
      <div className="flex-1 flex flex-col px-6 pt-6 pb-4 overflow-hidden min-w-0">

        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <h1 className="text-white font-extrabold text-xl tracking-tight">Made Resto</h1>
            <p className="text-xs mt-0.5 text-gray-500">Tuesday, 2 Feb 2021</p>
          </div>
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search for food, coffee, etc..."
              className="pl-9 pr-4 py-2.5 rounded-md text-xs outline-none w-60 border-1 border-gray-700 focus:border-gray-500 transition-all"
              style={{ backgroundColor: "#252d3d", color: "#fff" }}
            />
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex gap-1 mb-5 border-b border-gray-700">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={clsx(
                "pb-2.5 px-2 text-xs font-semibold transition-all whitespace-nowrap",
                activeCategory === cat
                  ? "border-b-2 border-yellow-300 text-[#FFCA40]"
                  : "text-gray-500 hover:text-gray-300"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Sub header */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-white font-bold text-sm">Choose Dishes</h2>
          <div className="relative">
            <button
              onClick={() => setShowDineIn(!showDineIn)}
              className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-md text-gray-400 border-1  "
              style={{ backgroundColor: "#252d3d" }}
            >
              <ChevronDown size={12} /> {dineInOption}
            </button>
            {showDineIn && (
              <div className="absolute right-0 top-full mt-1 rounded-lg overflow-hidden z-10" style={{ backgroundColor: "#252d3d" }}>
                {["Dine In", "Take It", "Delivery"].map((opt) => (
                  <button
                    key={opt}
                    onClick={() => { setDineInOption(opt); setShowDineIn(false); }}
                    className="block w-full px-4 py-2 text-xs text-gray-300 hover:text-white hover:bg-white/10 text-left"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-3 gap-6 overflow-y-auto flex-1 pr-1 pb-2 items-start content-start">
          {filtered.map((item) => (
            <button
              key={item.id}
              onClick={() => addToCart(item)}
              className="rounded-2xl px-3 pb-3 text-center flex flex-col items-center relative mt-12"
              style={{ backgroundColor: "#1F1D2B" }}
            >
              <div className="relative w-30 h-30 rounded-full overflow-hidden absolute -top-10">
                <Image src={item.image} alt={item.name} fill className="object-cover" unoptimized />
              </div>
              <div className="h-0 -mt-5" />
              <p className="text-white text-[14px] font-medium leading-tight mb-2">{item.name}</p>
              <p className="text-white text-[14px] font-medium mb-1">{formatRp(item.price)}</p>
              <p className="text-gray-300 text-[12px] mb-4">{item.stock} Bowls available</p>
            </button>
          ))}
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="w-[400px] flex-shrink-0 flex flex-col px-5 py-6" style={{ backgroundColor: "#151c2c" }}>

        {!showPayment ? (
          <>
            <div className="mb-4">
              <h2 className="text-white font-extrabold text-base">Orders #34562</h2>
            </div>
            <div className="flex gap-1.5 mb-5 p-1 rounded-xl">
              {(["Dine In", "Take It", "Delivery"] as OrderType[]).map((type) => (
                <button
                  key={type}
                  onClick={() => setOrderType(type)}
                  className={clsx(
                    "px-2 py-1.5 rounded-lg text-xs font-medium transition-all border",
                    orderType === type
                      ? "bg-yellow-400 text-white shadow-md border-transparent"
                      : "text-yellow-400 border-gray-500"
                  )}
                >
                  {type}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-[5fr_1fr_2fr] gap-2 px-1 mb-2">
              <p className="text-gray-400 text-xs">Item</p>
              <p className="text-gray-400 text-xs text-center">Qty</p>
              <p className="text-gray-400 text-xs text-right">Price</p>
            </div>
            <div className="flex-1 overflow-y-auto flex flex-col gap-5 pr-0.5">
              {cart.map((c) => (
                <div key={c.item.id} className="flex flex-col gap-3">
                  <div className="grid grid-cols-[5fr_1fr_1.7fr] gap-2 items-center">
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="relative w-9 h-9 rounded-xl overflow-hidden flex-shrink-0">
                        <Image src={c.item.image} alt={c.item.name} fill className="object-cover" unoptimized />
                      </div>
                      <div className="min-w-0">
                        <p className="text-white text-xs font-semibold truncate">{c.item.name}</p>
                        <p className="text-gray-400 text-xs">{formatRp(c.item.price)}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 justify-center">
                      <div className="px-4 py-3 rounded-lg text-white text-xs" style={{ backgroundColor: "#252d3d" }}>
                        {c.qty}
                      </div>
                      <div className="flex flex-col gap-2.5">
  <button onClick={() => updateQty(c.item.id, 1)}>
    <img src="/assets/arrow_up.svg" alt="up" style={{ width: "8px", height: "8px", minWidth: "8px", minHeight: "8px", display: "block", flexShrink: 0 }} />
  </button>
  <button onClick={() => updateQty(c.item.id, -1)}>
    <img src="/assets/arrow_down.svg" alt="down" style={{ width: "8px", height: "8px", minWidth: "8px", minHeight: "8px", display: "block", flexShrink: 0 }} />
  </button>
</div>
                    </div>
                    <div className="flex items-center gap-2 justify-end">
                      <p className="text-white text-[12px] font-medium">{formatRp(c.item.price * c.qty)}</p>
                    </div>
                  </div>
                  <div className="flex gap-2 items-center">
                    <input
                      placeholder="Order Note..."
                      className="w-full text-xs px-3 py-3.5 rounded-lg text-gray-400 outline-none"
                      style={{ backgroundColor: "#252d3d" }}
                    />
                    <button
                      onClick={() => removeFromCart(c.item.id)}
                      className="w-10 h-10 rounded-lg border flex items-center justify-center flex-shrink-0"
                      style={{ borderColor: "#FFCA40" }}
                    >
                      <Trash2 size={22} style={{ color: "#EA7C69" }} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-700">
              <div className="flex justify-between text-xs text-gray-400 mb-2">
                <span>Discount</span><span>Rp0</span>
              </div>
              <div className="flex justify-between text-white font-bold text-sm mb-4">
                <span>Sub total</span>
                <span className="text-[#FFCA40]">{formatRp(subtotal)}</span>
              </div>
              <button
                onClick={() => setShowPayment(true)}
                className="w-full py-3 rounded-xl font-bold text-sm text-black transition-all"
                style={{ backgroundColor: "#FFCA40" }}
              >
                Continue to Payment
              </button>
            </div>
          </>
        ) : null}
      </div>
      <div
        className="fixed inset-0 z-40 transition-all duration-300"
        style={{
          zIndex: 51,
          left: "0",
          backgroundColor: showPayment ? "rgba(0,0,0,0.6)" : "rgba(0,0,0,0)",
          pointerEvents: showPayment ? "auto" : "none",
        }}
        onClick={() => setShowPayment(false)}
      />

      {/* Payment Modal */}
      <div className="fixed inset-y-0 right-0 z-50 flex transition-transform duration-300 ease-in-out"
        style={{
          left: "350px",
          zIndex: 52,
          transform: showPayment ? "translateX(0)" : "translateX(100%)",
        }}>
        <div className="relative z-10 flex w-full" style={{ backgroundColor: "#1a1f2e" }}>
          <div className="w-[380px] flex-shrink-0 flex flex-col px-6 py-6 border-r border-gray-700" style={{ backgroundColor: "#1a1f2e" }}>
            <button onClick={() => setShowPayment(false)} className="flex items-center gap-2 text-gray-400 hover:text-white mb-5 text-sm">
              <ArrowLeft size={16} />
            </button>
            <div className="flex items-center justify-between mb-1">
              <div>
                <h2 className="text-white font-bold text-xl">Confirmation</h2>
                <p className="text-gray-400 text-xs">Orders #34562</p>
              </div>
              <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: "#FFCA40" }}>
                <span className="text-black font-bold text-lg">+</span>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto flex flex-col gap-5 pr-0.5 mt-4">
              {cart.map((c) => (
                <div key={c.item.id} className="flex flex-col gap-3">
                  <div className="grid grid-cols-[5fr_1fr_2fr] gap-2 items-center">
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="relative w-9 h-9 rounded-xl overflow-hidden flex-shrink-0">
                        <Image src={c.item.image} alt={c.item.name} fill className="object-cover" unoptimized />
                      </div>
                      <div className="min-w-0">
                        <p className="text-white text-xs font-semibold truncate">{c.item.name}</p>
                        <p className="text-gray-400 text-xs">{formatRp(c.item.price)}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 justify-center">
                      <div className="px-4 py-3 rounded-lg text-white text-xs" style={{ backgroundColor: "#252d3d" }}>
                        {c.qty}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 justify-end">
                      <p className="text-white text-[12px] font-medium">{formatRp(c.item.price * c.qty)}</p>
                    </div>
                  </div>
                  <div className="flex gap-2 items-center">
                    <input
                      placeholder="Order Note..."
                      className="w-full text-xs px-3 py-3.5 rounded-lg text-gray-400 outline-none"
                      style={{ backgroundColor: "#252d3d" }}
                    />
                    <button className="w-10 h-10 rounded-lg border flex items-center justify-center flex-shrink-0" style={{ borderColor: "#FFCA40" }}>
                      <Trash2 size={22} style={{ color: "#EA7C69" }} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 pt-4 border-t border-gray-700">
              <div className="flex justify-between text-xs text-gray-400 mb-2">
                <span>Discount</span><span>Rp0</span>
              </div>
              <div className="flex justify-between text-white font-bold text-sm">
                <span>Sub total</span>
                <span className="text-yellow-400">{formatRp(subtotal)}</span>
              </div>
            </div>
          </div>

          {/* Right: Payment */}
          <div className="flex-1 flex flex-col px-6 py-6">
            <div className="mb-5">
              <h2 className="text-white font-bold text-xl">Payment</h2>
              <p className="text-gray-400 text-xs">3 payment method available</p>
            </div>
            <div className="w-full h-px bg-gray-700 mb-5" />
            <p className="text-white text-sm font-semibold mb-3">Payment Method</p>
            <div className="flex gap-3 mb-5">
              {(["Credit Card", "Paypal", "Cash"] as PaymentMethod[]).map((method) => (
                <button
                  key={method}
                  onClick={() => setPaymentMethod(method)}
                  className={clsx(
                    "flex-1 flex flex-col items-center gap-1.5 py-3 rounded-xl border-2 transition-all",
                    paymentMethod === method ? "border-yellow-400 text-yellow-400" : "border-gray-600 text-gray-400"
                  )}
                  style={{ backgroundColor: "#252d3d" }}
                >
                  {method === "Paypal" ? (
                    <img src="/assets/paypal.svg" alt="Paypal" width={18} height={18} />
                  ) : method === "Cash" ? (
                    <Wallet size={18} />
                  ) : (
                    <CreditCard size={18} />
                  )}
                  <span className="text-xs">{method}</span>
                </button>
              ))}
            </div>
            <div className="flex flex-col gap-3 flex-1 overflow-y-auto">
              <div>
                <label className="text-gray-400 text-xs mb-1 block">Cardholder Name</label>
                <input defaultValue="Test Programmer" className="w-full px-4 py-3 rounded-xl text-white text-sm outline-none" style={{ backgroundColor: "#252d3d" }} />
              </div>
              <div>
                <label className="text-gray-400 text-xs mb-1 block">Card Number</label>
                <input defaultValue="2564 1421 0897 1244" className="w-full px-4 py-3 rounded-xl text-white text-sm outline-none" style={{ backgroundColor: "#252d3d" }} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-gray-400 text-xs mb-1 block">Expiration Date</label>
                  <input defaultValue="02/2023" className="w-full px-4 py-3 rounded-xl text-white text-sm outline-none" style={{ backgroundColor: "#252d3d" }} />
                </div>
                <div>
                  <label className="text-gray-400 text-xs mb-1 block">CVV</label>
                  <input type="password" placeholder="•••" className="w-full px-4 py-3 rounded-xl text-white text-sm outline-none" style={{ backgroundColor: "#252d3d" }} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-gray-400 text-xs mb-1 block">Order Type</label>
                  <div className="w-full px-4 py-3 rounded-xl text-white text-sm flex items-center gap-2" style={{ backgroundColor: "#252d3d" }}>
                    <ChevronDown size={14} className="text-gray-400" />
                    <span>{orderType}</span>
                  </div>
                </div>
                <div>
                  <label className="text-gray-400 text-xs mb-1 block">Table no.</label>
                  <input value={tableNo} onChange={(e) => setTableNo(e.target.value)} className="w-full px-4 py-3 rounded-xl text-white text-sm outline-none" style={{ backgroundColor: "#252d3d" }} />
                </div>
              </div>
            </div>
            <div className="flex gap-3 mt-4">
              <button
                onClick={() => setShowPayment(false)}
                className="flex-1 py-3 rounded-xl font-semibold text-sm border border-gray-600 text-gray-400 hover:text-white transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirm}
                className="flex-1 py-3 rounded-xl font-semibold text-sm text-black"
                style={{ backgroundColor: "#FFCA40" }}
              >
                Confirm Payment
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Success Modal */}
      {showSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" style={{ zIndex: 100 }}>
          <div className="bg-white rounded-2xl px-20 py-0 flex flex-col items-center gap-1" style={{ borderColor: "#FFCA40" }}>
            <p className="font-bold text-lg mt-2 z-10" style={{ color: "#FFCA40" }}>Order Success</p>
            <img className="-mt-5" src="/assets/success.gif" alt="Order Success" width={120} height={80} />
          </div>
        </div>
      )}
    </div>
  );
}