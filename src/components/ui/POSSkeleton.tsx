import Skeleton from "./Skeleton";

export default function POSSkeleton() {
    return (
        <div className="flex h-screen overflow-hidden ml-25" style={{ backgroundColor: "#f0f0f0" }}>
            {/* LEFT: Menu Panel */}
            <div className="flex-1 flex flex-col px-6 pt-6 pb-4 overflow-hidden min-w-0">

                {/* Header */}
                <div className="flex items-center justify-between mb-5">
                    <div className="flex flex-col gap-2">
                        <Skeleton className="w-32 h-5" />
                        <Skeleton className="w-24 h-3" />
                    </div>
                    <Skeleton className="w-60 h-9" />
                </div>

                {/* Category Tabs */}
                <div className="flex gap-4 mb-5 border-b border-gray-700 pb-2">
                    {Array.from({ length: 6 }).map((_, i) => (
                        <Skeleton key={i} className="w-16 h-4" />
                    ))}
                </div>

                {/* Sub header */}
                <div className="flex items-center justify-between mb-4">
                    <Skeleton className="w-28 h-4" />
                    <Skeleton className="w-20 h-7" />
                </div>

                {/* Menu Grid */}
                <div className="grid grid-cols-3 gap-6 overflow-hidden flex-1 pr-1 pb-2 items-start content-start">
                    {Array.from({ length: 6 }).map((_, i) => (
                        <div key={i} className="rounded-2xl px-3 pb-3 flex flex-col items-center relative mt-12" style={{ backgroundColor: "#e0e0e0" }}>
                            {/* Image placeholder */}
                            <div className="absolute -top-10 w-24 h-24 rounded-full animate-pulse" style={{ backgroundColor: "#2a3347" }} />
                            <div className="h-16" />
                            <Skeleton className="w-3/4 h-4 mb-2" />
                            <Skeleton className="w-1/2 h-4 mb-1" />
                            <Skeleton className="w-2/3 h-3 mb-4" />
                        </div>
                    ))}
                </div>
            </div>

            {/* RIGHT: Cart Panel */}
            <div className="w-[400px] flex-shrink-0 flex flex-col px-5 py-6" style={{ backgroundColor: "#e8e8e8" }}>

                {/* Order Header */}
                <Skeleton className="w-36 h-5 mb-4" />

                {/* Order Type Tabs */}
                <div className="flex gap-1.5 mb-5">
                    {Array.from({ length: 3 }).map((_, i) => (
                        <Skeleton key={i} className="flex-1 h-8" />
                    ))}
                </div>

                {/* Table Header */}
                <div className="grid grid-cols-3 gap-2 px-1 mb-3">
                    <Skeleton className="h-3 w-10" />
                    <Skeleton className="h-3 w-8 mx-auto" />
                    <Skeleton className="h-3 w-10 ml-auto" />
                </div>

                {/* Cart Items */}
                <div className="flex-1 flex flex-col gap-5">
                    {Array.from({ length: 4 }).map((_, i) => (
                        <div key={i} className="flex flex-col gap-2">
                            <div className="flex items-center gap-2">
                                <Skeleton className="w-9 h-9 rounded-xl flex-shrink-0" />
                                <div className="flex-1 flex flex-col gap-1">
                                    <Skeleton className="w-3/4 h-3" />
                                    <Skeleton className="w-1/2 h-3" />
                                </div>
                                <Skeleton className="w-8 h-8 rounded-lg" />
                                <Skeleton className="w-16 h-3" />
                            </div>
                            <Skeleton className="w-full h-9 rounded-lg" />
                        </div>
                    ))}
                </div>

                {/* Summary */}
                <div className="mt-4 pt-4 border-t border-gray-700">
                    <div className="flex justify-between mb-2">
                        <Skeleton className="w-16 h-3" />
                        <Skeleton className="w-8 h-3" />
                    </div>
                    <div className="flex justify-between mb-4">
                        <Skeleton className="w-20 h-4" />
                        <Skeleton className="w-24 h-4" />
                    </div>
                    <Skeleton className="w-full h-12 rounded-xl" />
                </div>
            </div>
        </div>
    );
}