"use client";

import { useState, useEffect } from "react";
import { TrendingUp, TrendingDown, DollarSign, ShoppingBag, Users, SlidersHorizontal, ChevronDown } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { statsData, orderReportData, mostOrderedData, orderTypeData } from "@/data/dashboard";
import clsx from "clsx";
import Image from "next/image";
import DashboardSkeleton from "@/components/ui/DashboardSkeleton";

const statusStyle: Record<string, { bg: string; text: string }> = {
  Completed: { bg: "rgba(74, 222, 128, 0.15)", text: "#4ade80" },
  Preparing: { bg: "rgba(96, 165, 250, 0.15)", text: "#60a5fa" },
  Pending: { bg: "rgba(251, 146, 60, 0.15)", text: "#fb923c" },
};

const iconMap: Record<string, React.ReactNode> = {
  revenue: <DollarSign size={16} className="text-yellow-400" />,
  dish: <ShoppingBag size={16} className="text-yellow-400" />,
  customer: <Users size={16} className="text-yellow-400" />,
};

export default function DashboardPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [showPanel, setShowPanel] = useState(true);
  const [showAllOrders, setShowAllOrders] = useState(false);
  const [filterByPending, setFilterByPending] = useState(false);

  const statusOrder: Record<string, number> = { Pending: 0, Completed: 1, Preparing: 2 };
  const sortedOrders = filterByPending
    ? [...orderReportData].sort((a, b) => statusOrder[a.status] - statusOrder[b.status])
    : orderReportData;

  const formatRp = (n: number) => `Rp. ${n.toLocaleString("id-ID")}`;
  const displayedOrders = showAllOrders ? mostOrderedData : mostOrderedData.slice(0, 3);
  // console.log("sortedOrders:", sortedOrders);
  // console.log("filterByPending:", filterByPending);
   useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) return <DashboardSkeleton />;

  return (
    <div className="flex h-screen overflow-hidden" style={{ backgroundColor: "var(--bg-base)" }}>

      {/* Main Content */}
      <div className="flex-1 flex flex-col p-6 overflow-hidden min-w-0 ml-[104px]">

        {/* Header */}
        <div className="mb-6">
          <h1 className="text-white font-bold text-2xl">Dashboard</h1>
          <p className="text-gray-400 text-sm">Tuesday 2 Feb, 2021</p>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {statsData.map((stat) => (
            <div key={stat.id} className="rounded-2xl p-5" style={{ backgroundColor: "#1F1D2B" }}>
              <div className="flex items-center justify-between mb-4">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: "#252d3d" }}>
                  {iconMap[stat.icon]}
                </div>
                <span className={clsx("flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-lg",
                  stat.isPositive ? "text-green-400 bg-green-400/10" : "text-red-400 bg-red-400/10"
                )}>
                  {stat.isPositive ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
                  {stat.change}
                </span>
              </div>
              <p className="text-white font-bold text-xl mb-1">{stat.value}</p>
              <p className="text-gray-400 text-xs">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Order Report */}
        <div className="rounded-2xl p-5 flex-1 flex flex-col min-h-0" style={{ backgroundColor: "#1F1D2B" }}>
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-white font-bold text-base">Order Report</h2>
            <button
              onClick={() => setFilterByPending((prev) => !prev)}
              className={clsx(
                "flex items-center gap-2 px-3 py-2 rounded-md text-xs transition-all border-1",
                filterByPending ? "text-yellow-400" : "text-gray-300 hover:text-white"
              )}
              style={{ backgroundColor: "#252d3d" }}
            >
              <SlidersHorizontal size={13} />
              Filter Order
            </button>
          </div>

          {/* Table Header */}
          <div className="grid grid-cols-4 pb-3 mb-1 border-b border-gray-700/60">
            {["Customer", "Menu", "Total Payment", "Status"].map((h) => (
              <p key={h} className="text-gray-500 text-xs font-semibold uppercase tracking-wide">{h}</p>
            ))}
          </div>

          {/* Table Rows */}
          <div className="flex flex-col overflow-y-auto flex-1">
            {sortedOrders.map((order) => (
              <div key={order.id}
                className="grid grid-cols-4 items-center py-3 border-b border-gray-700/30 hover:bg-white/[0.03] rounded-xl px-1 transition-all">
                <div className="flex items-center gap-3">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-black flex-shrink-0"
                    style={{ backgroundColor: "#f5a623" }}
                  >
                    {order.avatar}
                  </div>
                  <span className="text-white text-sm">{order.customer}</span>
                </div>
                <p className="text-gray-300 text-xs pr-4 leading-snug">{order.menu}</p>
                <p className="text-white text-sm">{formatRp(order.total)}</p>
                <div>
                  <span
                    className="px-3 py-1 rounded-full text-xs font-semibold"
                    style={{
                      backgroundColor: statusStyle[order.status]?.bg,
                      color: statusStyle[order.status]?.text,
                    }}
                  >
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div className="w-92 flex-shrink-0 flex flex-col gap-4 p-4 overflow-hidden relative" style={{ backgroundColor: "var(--bg-base)" }}>

        {/* Most Ordered */}
        <div className="rounded-2xl p-4 transition-all duration-300" style={{
          backgroundColor: "#1F1D2B",
          position: showAllOrders ? "absolute" : "relative",
          top: showAllOrders ? "16px" : "auto",
          left: showAllOrders ? "16px" : "auto",
          right: showAllOrders ? "16px" : "auto",
          zIndex: 20
        }}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-bold text-sm">Most Ordered</h3>
            <button className="flex items-center gap-1 text-xs text-gray-400 px-2 py-1.5 rounded-lg" style={{ backgroundColor: "#252d3d" }}>
              <ChevronDown size={12} /> Today
            </button>
          </div>
          <div
            className="flex flex-col gap-4 mb-4 overflow-hidden transition-all duration-300"
            style={{ maxHeight: showAllOrders ? "500px" : "160px" }}
          >
            {mostOrderedData.map((item) => (
              <div key={item.id} className="flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                  <Image src={item.image} alt={item.name} fill className="object-cover" unoptimized />
                </div>
                <div>
                  <p className="text-white text-xs font-medium leading-tight">{item.name}</p>
                  <p className="text-gray-400 text-xs mt-0.5">{item.orders} dishes ordered</p>
                </div>
              </div>
            ))}
          </div>
          <button
            onClick={() => setShowAllOrders((prev) => !prev)}
            className="w-full py-2.5 rounded-xl text-sm font-semibold border transition-all hover:bg-yellow-400/10"
            style={{ borderColor: "#f5a623", color: "#f5a623" }}
          >
            {showAllOrders ? "Show Less" : "View All"}
          </button>
        </div>

        {/* Most Type of Order */}
        <div className="rounded-2xl p-4 sticky top-0" style={{ backgroundColor: "#1F1D2B" }}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-bold text-sm">Most Type of Order</h3>
            <button className="flex items-center gap-1 text-xs text-gray-400 px-2 py-1.5 rounded-lg" style={{ backgroundColor: "#252d3d" }}>
              <ChevronDown size={12} /> Today
            </button>
          </div>
          <div className="flex items-center gap-4">
            <ResponsiveContainer width={130} height={130}>
              <PieChart>
                <Pie
                  data={orderTypeData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={60}
                  dataKey="value"
                  startAngle={90}
                  endAngle={-270}
                  strokeWidth={0}
                >
                  {orderTypeData.map((_, index) => (
                    <Cell
                      key={index}
                      fill={index === 0 ? "#f5a623" : index === 1 ? "#c47d0e" : "#3d2800"}
                    />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-col gap-3">
              {orderTypeData.map((item, index) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: index === 0 ? "#f5a623" : index === 1 ? "#c47d0e" : "#3d2800" }} />
                  <div>
                    <p className="text-white text-xs font-medium">{item.name}</p>
                    <p className="text-gray-400 text-xs">{item.value} customers</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}