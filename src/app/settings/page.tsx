"use client";

import { useState, useEffect } from "react";
import { Plus, PenLine, Settings2 } from "lucide-react";
import { menuItems, categories, Category } from "@/data/menu";
import Image from "next/image";
import clsx from "clsx";
import SettingsSkeleton from "@/components/ui/SettingsSkeleton";

export default function SettingsPage() {
    const [activeCategory, setActiveCategory] = useState<Category>("Hot Dishes");
    const [showAddDish, setShowAddDish] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const [addCategory, setAddCategory] = useState("Hot Dishes");
    const [isLoading, setIsLoading] = useState(true);

    const filtered = menuItems.filter((m) => m.category === activeCategory);

    const handleSave = () => {
        setShowSuccess(true);
        setTimeout(() => {
            setShowSuccess(false);
            setShowAddDish(false);
        }, 1500);
    };

    useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) return <SettingsSkeleton />;

    return (
        <div className="flex h-screen overflow-hidden ml-[104px]" style={{ backgroundColor: "var(--bg-base)" }}>
            <div className="flex-1 flex flex-col p-6 overflow-hidden h-screen bg-[#252836]">
                <h1 className="text-white font-bold text-2xl mb-6">Settings</h1>
                <div className="rounded-2xl p-6 flex-1 flex flex-col overflow-hidden min-h-0" style={{ backgroundColor: "#1F1D2B" }}>
                    <div className="flex items-center justify-between mb-5">
                        <h2 className="text-white font-bold text-base">Products Management</h2>
                        <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-gray-300 text-xs border border-gray-600 hover:border-gray-400 transition-all bg-[#252d3d]">
                            <Settings2 size={13} />
                            Manage Categories
                        </button>
                    </div>

                    <div className="flex gap-1 mb-5 border-b border-gray-700">
                        {categories.map((cat) => (
                            <button key={cat} onClick={() => setActiveCategory(cat)}
                                className={clsx("pb-2.5 px-3 text-xs font-semibold transition-all whitespace-nowrap",
                                    activeCategory === cat ? "border-b-2 border-[#FFCA40] text-[#FFCA40]" : "text-gray-500 hover:text-gray-300")}>
                                {cat}
                            </button>
                        ))}
                    </div>
                    <div className="grid grid-cols-4 gap-4 overflow-y-auto flex-1 pb-4 pr-2 content-start custom-scrollbar">
                        <button
                            onClick={() => setShowAddDish(true)}
                            className="rounded-2xl flex flex-col items-center justify-center gap-2 border-2 border-dashed transition-all min-h-[220px]"
                            style={{ borderColor: "#FFCA40", color: "#FFCA40" }} >
                            <Plus size={24} />
                            <span className="text-xs font-semibold">Add new dish</span>
                        </button>
                        {filtered.map((item) => (
                            <div
                                key={item.id}
                                className="rounded-2xl overflow-hidden flex flex-col border border-[#393C49] bg-[#1F1D2B] h-[300px]">
                                <div className="flex-none flex items-center justify-center py-4">
                                    <div className="relative w-24 h-24 rounded-full overflow-hidden">
                                        <Image src={item.image} alt={item.name} fill className="object-cover" unoptimized />
                                    </div>
                                </div>
                                <div className="px-3 flex-1 flex flex-col items-center justify-start min-h-0">
                                    <p className="text-white text-sm font-semibold text-center leading-tight mb-2 h-10 line-clamp-2">
                                        {item.name}
                                    </p>
                                    <p className="text-gray-400 text-xs text-center">
                                        Rp.{item.price.toLocaleString("id-ID")} • {item.stock} Bowls
                                    </p>
                                </div>
                                <button
                                    className="flex-none flex items-center justify-center gap-2 py-3 text-xs font-semibold text-[#FFCA40] w-full bg-[#393333] hover:bg-[#4a4235] transition-colors"
                                >
                                    <PenLine size={13} />
                                    Edit dish
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <div
                className="fixed inset-0 transition-all duration-300"
                style={{
                    left: "104px",
                    backgroundColor: showAddDish ? "rgba(0,0,0,0.6)" : "rgba(0,0,0,0)",
                    pointerEvents: showAddDish ? "auto" : "none",
                    zIndex: 40,
                }}
                onClick={() => setShowAddDish(false)}
            />
            <div
                className="fixed inset-y-0 right-0 w-[400px] flex flex-col px-6 py-6 transition-transform duration-300 ease-in-out"
                style={{
                    backgroundColor: "#1F1D2B",
                    transform: showAddDish ? "translateX(0)" : "translateX(100%)",
                    zIndex: 50,
                }}
            >
                <h2 className="text-white font-bold text-xl mb-5">Add New Dish</h2>

                {/* Category tabs */}
                <div className="flex gap-2 mb-5 flex-wrap">
                    {["Hot Dishes", "Cold Dishes", "Soup", "Grill"].map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setAddCategory(cat)}
                            className={clsx(
                                "px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all",
                                addCategory === cat
                                    ? "text-white border-transparent"
                                    : "text-gray-400 border-gray-600"
                            )}
                            style={addCategory === cat ? { backgroundColor: "#FFCA40" } : {}}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Add Picture */}
                <button
                    className="w-full rounded-2xl border-2 border-dashed flex flex-col items-center justify-center gap-2 py-8 mb-5 transition-all"
                    style={{ borderColor: "#FFCA40" }}
                >
                    <Plus size={24} style={{ color: "#FFCA40" }} />
                    <span className="text-xs font-semibold" style={{ color: "#FFCA40" }}>Add Picture</span>
                </button>

                {/* Form */}
                <div className="flex flex-col gap-4 flex-1">
                    <div>
                        <label className="text-white text-xs font-semibold mb-1 block">Product Name</label>
                        <input placeholder="click here..." className="w-full px-4 py-3 rounded-xl text-gray-400 text-xs outline-none" style={{ backgroundColor: "#252d3d" }} />
                    </div>
                    <div>
                        <label className="text-white text-xs font-semibold mb-1 block">Price</label>
                        <input placeholder="click here..." className="w-full px-4 py-3 rounded-xl text-gray-400 text-xs outline-none" style={{ backgroundColor: "#252d3d" }} />
                    </div>
                    <div className="flex gap-3">
                        <div className="flex-1">
                            <label className="text-white text-xs font-semibold mb-1 block">Stock</label>
                            <input placeholder="click here..." className="w-full px-4 py-3 rounded-xl text-gray-400 text-xs outline-none" style={{ backgroundColor: "#252d3d" }} />
                        </div>
                        <div className="flex-1">
                            <label className="text-white text-xs font-semibold mb-1 block">Item</label>
                            <input placeholder="click here..." className="w-full px-4 py-3 rounded-xl text-gray-400 text-xs outline-none" style={{ backgroundColor: "#252d3d" }} />
                        </div>
                    </div>
                </div>

                {/* Save */}
                <button
                    onClick={handleSave}
                    className="w-full py-3 rounded-xl font-bold text-sm text-white mt-4"
                    style={{ backgroundColor: "#FFCA40" }}
                >
                    Save
                </button>
            </div>

            {/* Success Modal */}
            {showSuccess && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" style={{ zIndex: 100 }}>
                    <div className="bg-white rounded-2xl px-20 py-0 flex flex-col items-center gap-1" style={{ borderColor: "#FFCA40" }}>
                        <p className="font-bold text-lg mt-2 z-10" style={{ color: "#FFCA40" }}>Create Success</p>
                        <img className="-mt-5" src="/assets/success.gif" alt="Order Success" width={120} height={80} />
                    </div>
                </div>
            )}
        </div>
    );
}