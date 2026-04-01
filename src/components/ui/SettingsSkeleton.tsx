import Skeleton from "./Skeleton";

export default function SettingsSkeleton() {
  return (
    <div className="flex h-screen overflow-hidden ml-[104px]" style={{ backgroundColor: "#f0f0f0" }}>
      <div className="flex-1 flex flex-col p-6 overflow-hidden min-h-0">
        
        {/* Header */}
        <Skeleton className="w-24 h-7 mb-6" />

        {/* Card */}
        <div className="rounded-2xl p-6 flex-1 flex flex-col overflow-hidden min-h-0" style={{ backgroundColor: "#e0e0e0" }}>
          
          {/* Card Header */}
          <div className="flex items-center justify-between mb-5">
            <Skeleton className="w-40 h-5" />
            <Skeleton className="w-36 h-8 rounded-xl" />
          </div>

          {/* Category Tabs */}
          <div className="flex gap-4 mb-5 border-b border-gray-300 pb-2">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="w-16 h-4" />
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-4 gap-4 overflow-hidden flex-1 content-start">
            {/* Add new dish */}
            <div className="rounded-2xl border-2 border-dashed border-gray-400 flex flex-col items-center justify-center gap-2 min-h-[200px]">
              <Skeleton className="w-8 h-8 rounded-full" />
              <Skeleton className="w-20 h-3" />
            </div>

            {/* Menu items */}
            {Array.from({ length: 7 }).map((_, i) => (
              <div key={i} className="rounded-2xl overflow-hidden flex flex-col" style={{ backgroundColor: "#d4d4d4" }}>
                <div className="flex items-center justify-center py-4">
                  <Skeleton className="w-24 h-24 rounded-full" />
                </div>
                <div className="px-3 pb-2">
                  <Skeleton className="w-3/4 h-4 mx-auto mb-2" />
                  <Skeleton className="w-1/2 h-3 mx-auto" />
                </div>
                <Skeleton className="w-full h-9 rounded-none" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}