import { FiShoppingBag } from "react-icons/fi";

export const ProductCardSkeleton = () => {
  return (
    <div
      className="bg-white rounded-[20px] border border-[#0000000f] p-3"
      aria-hidden="true"
    >
      <div className="relative overflow-hidden rounded-[16px] aspect-square mb-3 skeleton-shimmer flex items-center justify-center">
        <FiShoppingBag className="text-2xl text-black/[0.06]" />
      </div>

      <div className="h-2.5 w-14 rounded-full skeleton-shimmer mb-2" />
      <div className="h-4 w-4/5 rounded-md skeleton-shimmer mb-2" />

      <div className="flex items-center gap-1.5 my-2">
        <div className="flex items-center gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="w-3 h-3 rounded-full skeleton-shimmer" />
          ))}
        </div>
        <div className="h-2.5 w-8 rounded-full skeleton-shimmer" />
      </div>

      <div className="flex items-center gap-2 mt-2.5">
        <div className="h-5 w-20 rounded-md skeleton-shimmer" />
        <div className="h-3.5 w-12 rounded-md skeleton-shimmer" />
      </div>
    </div>
  );
};

export const ProductDetailsSkeleton = () => {
  return (
    <section
      className="container mt-10 lg:mt-24 py-10 animate-fadeIn"
      aria-busy="true"
      aria-label="جاري تحميل تفاصيل المنتج"
    >
      <div className="flex flex-col lg:flex-row py-5 gap-5 lg:gap-10">
        {/* Product gallery skeleton */}
        <div className="flex flex-[50%] flex-col-reverse lg:flex-row items-center gap-4">
          <div className="flex flex-row lg:flex-col gap-2">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="sm:w-[130px] w-[100px] sm:h-[130px] h-[100px] rounded-[20px] skeleton-shimmer border border-[#0000000a]"
              />
            ))}
          </div>
          <div className="w-full max-w-[440px] aspect-square lg:w-[440px] lg:h-[440px] rounded-[20px] skeleton-shimmer border border-[#0000000a] flex items-center justify-center">
            <FiShoppingBag className="text-5xl text-black/[0.06]" />
          </div>
        </div>

        {/* Product details skeleton */}
        <div className="flex flex-[50%] flex-col justify-center">
          <div className="h-5 w-24 rounded-full skeleton-shimmer mb-3" />
          <div className="h-8 sm:h-10 w-4/5 rounded-xl skeleton-shimmer mb-3" />

          <div className="flex items-center gap-2 my-1.5">
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="w-4 h-4 rounded-full skeleton-shimmer" />
              ))}
            </div>
            <div className="h-3.5 w-10 rounded-full skeleton-shimmer" />
          </div>

          <div className="flex items-center gap-3 py-3">
            <div className="h-9 w-28 rounded-lg skeleton-shimmer" />
            <div className="h-7 w-16 rounded-lg skeleton-shimmer" />
            <div className="h-6 w-14 rounded-full skeleton-shimmer" />
          </div>

          <div className="space-y-2.5 my-2">
            <div className="h-3.5 w-full rounded-md skeleton-shimmer" />
            <div className="h-3.5 w-11/12 rounded-md skeleton-shimmer" />
            <div className="h-3.5 w-3/4 rounded-md skeleton-shimmer" />
          </div>

          <hr className="container my-3 border border-[#0000000f]" />

          <div className="h-4 w-12 rounded-md skeleton-shimmer mb-2" />
          <div className="w-[37px] h-[37px] rounded-full skeleton-shimmer" />

          <hr className="container my-3 border border-[#0000000f]" />

          <div className="h-4 w-20 rounded-md skeleton-shimmer mb-2.5" />
          <div className="flex flex-wrap gap-2 my-1">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="h-9 w-16 rounded-[20px] skeleton-shimmer"
              />
            ))}
          </div>

          <hr className="container my-4 border border-[#0000000f]" />

          <div className="h-12 w-full rounded-lg skeleton-shimmer" />
        </div>
      </div>

      {/* Tabs skeleton */}
      <div className="flex justify-between my-6 border-b border-[#0000000f] pb-3 gap-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="flex-1 flex justify-center">
            <div className="h-5 w-28 rounded-full skeleton-shimmer" />
          </div>
        ))}
      </div>

      {/* Specifications skeleton */}
      <div className="bg-gray-50/80 rounded-2xl p-5 space-y-4">
        <div className="h-5 w-36 rounded-md skeleton-shimmer" />
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0"
            >
              <div className="h-4 w-24 rounded-md skeleton-shimmer" />
              <div className="h-4 w-40 rounded-md skeleton-shimmer" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
