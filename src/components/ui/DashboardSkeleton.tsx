import Skeleton from "./Skeleton";

export default function DashboardSkeleton() {
  return (
    <div className="flex h-screen overflow-hidden" style={{ backgroundColor: "#f0f0f0" }}>
      <div className="flex-1 flex flex-col p-6 overflow-hidden min-w-0 ml-[104px]">
        
        {/* Header */}
        <div className="mb-6 flex flex-col gap-2">
          <Skeleton className="w-36 h-7" />
          <Skeleton className="w-24 h-4" />
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="rounded-2xl p-5" style={{ backgroundColor: "#e0e0e0" }}>
              <div className="flex items-center justify-between mb-4">
                <Skeleton className="w-9 h-9 rounded-xl" />
                <Skeleton className="w-16 h-6 rounded-lg" />
              </div>
              <Skeleton className="w-3/4 h-6 mb-2" />
              <Skeleton className="w-1/2 h-4" />
            </div>
          ))}
        </div>

        {/* Order Report */}
        <div className="rounded-2xl p-5 flex-1 flex flex-col min-h-0" style={{ backgroundColor: "#e0e0e0" }}>
          <div className="flex items-center justify-between mb-5">
            <Skeleton className="w-28 h-5" />
            <Skeleton className="w-24 h-8 rounded-xl" />
          </div>

          {/* Table Header */}
          <div className="grid grid-cols-4 pb-3 mb-1 border-b border-gray-300">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="w-20 h-3" />
            ))}
          </div>

          {/* Table Rows */}
          <div className="flex flex-col flex-1 overflow-hidden">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="grid grid-cols-4 items-center py-3 border-b border-gray-300/50">
                <div className="flex items-center gap-3">
                  <Skeleton className="w-8 h-8 rounded-full flex-shrink-0" />
                  <Skeleton className="w-20 h-3" />
                </div>
                <Skeleton className="w-32 h-3" />
                <Skeleton className="w-20 h-3" />
                <Skeleton className="w-16 h-6 rounded-full" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div className="w-72 flex-shrink-0 flex flex-col gap-4 p-4" style={{ backgroundColor: "#f0f0f0" }}>
        {/* Most Ordered */}
        <div className="rounded-2xl p-4" style={{ backgroundColor: "#e0e0e0" }}>
          <div className="flex items-center justify-between mb-4">
            <Skeleton className="w-24 h-4" />
            <Skeleton className="w-16 h-6 rounded-lg" />
          </div>
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="flex items-center gap-3 mb-3">
              <Skeleton className="w-10 h-10 rounded-full flex-shrink-0" />
              <div className="flex flex-col gap-1 flex-1">
                <Skeleton className="w-full h-3" />
                <Skeleton className="w-2/3 h-3" />
              </div>
            </div>
          ))}
          <Skeleton className="w-full h-9 rounded-xl mt-2" />
        </div>

        {/* Chart */}
        <div className="rounded-2xl p-4" style={{ backgroundColor: "#e0e0e0" }}>
          <div className="flex items-center justify-between mb-4">
            <Skeleton className="w-32 h-4" />
            <Skeleton className="w-16 h-6 rounded-lg" />
          </div>
          <div className="flex items-center gap-4">
            <Skeleton className="w-28 h-28 rounded-full flex-shrink-0" />
            <div className="flex flex-col gap-3 flex-1">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="flex items-center gap-2">
                  <Skeleton className="w-3 h-3 rounded-full flex-shrink-0" />
                  <div className="flex flex-col gap-1 flex-1">
                    <Skeleton className="w-16 h-3" />
                    <Skeleton className="w-20 h-3" />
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