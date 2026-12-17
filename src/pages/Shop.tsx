import { useState, useCallback, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useProducts } from "@/lib/queries";
import Fliters from "../components/Fliters";
import Products from "../components/Products";

export interface ShopFilters {
  search?: string;
  color?: string;
  size?: string;
  category?: string;
  hasDiscount?: boolean;
  minPrice?: number;
  maxPrice?: number;
  sortBy?: string;
  sortOrder?: string;
}

const buildFiltersFromParams = (params: URLSearchParams): ShopFilters => {
  const f: ShopFilters = {};
  const search = params.get("search");
  const category = params.get("category");
  const size = params.get("size");
  const color = params.get("color");
  const hasDiscount = params.get("hasDiscount");
  const sortBy = params.get("sortBy");
  const sortOrder = params.get("sortOrder");

  if (search) f.search = search;
  if (category) f.category = category;
  if (size) f.size = size;
  if (color) f.color = color;
  if (hasDiscount === "true") f.hasDiscount = true;
  if (sortBy) f.sortBy = sortBy;
  if (sortOrder) f.sortOrder = sortOrder;
  return f;
};

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState<ShopFilters>(() =>
    buildFiltersFromParams(searchParams)
  );

  useEffect(() => {
    setFilters(buildFiltersFromParams(searchParams));
    setPage(1);
  }, [searchParams]);

  const { data, isLoading, isError, refetch } = useProducts({
    page,
    limit: 12,
    ...filters,
  });

  const handleFiltersChange = useCallback((newFilters: ShopFilters) => {
    setFilters(newFilters);
    setPage(1);
  }, []);

  const handleResetFilters = useCallback(() => {
    setFilters({});
    setSearchParams({});
    setPage(1);
  }, [setSearchParams]);

  return (
    <div className="container px-[10px] py-10 flex lg:flex-row flex-col gap-5 mt-10 lg:mt-24">
      <Fliters
        onFiltersChange={handleFiltersChange}
        onReset={handleResetFilters}
        activeFilters={filters}
      />
      <div className="flex-1">
        {(filters.category || filters.hasDiscount || filters.search) && (
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4 bg-primary border border-black/5 rounded-2xl px-4 py-3">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
              {filters.category && (
                <span className="bg-black text-white px-3 py-1 rounded-full">
                  الفئة: {filters.category}
                </span>
              )}
              {filters.hasDiscount && (
                <span className="bg-[#FF3333] text-white px-3 py-1 rounded-full">
                  عروض وخصومات
                </span>
              )}
              {filters.search && (
                <span className="bg-white text-black px-3 py-1 rounded-full border border-black/10">
                  بحث: {filters.search}
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={handleResetFilters}
              className="text-xs font-bold text-red-600 hover:underline cursor-pointer"
            >
              عرض جميع المنتجات
            </button>
          </div>
        )}
        <Products
          products={data?.products || []}
          isLoading={isLoading}
          isError={isError}
          onRetry={refetch}
        />

        {/* Pagination */}
        {data && data.totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-8">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-5 py-2.5 rounded-xl border border-gray-200 text-sm font-bold disabled:opacity-40 hover:bg-gray-50 transition-colors"
            >
              السابق
            </button>

            {Array.from({ length: data.totalPages }).map((_, i) => {
              const pageNum = i + 1;
              // Show first, last, and pages around current
              if (
                pageNum === 1 ||
                pageNum === data.totalPages ||
                (pageNum >= page - 1 && pageNum <= page + 1)
              ) {
                return (
                  <button
                    key={i}
                    onClick={() => setPage(pageNum)}
                    className={`w-10 h-10 rounded-xl text-sm font-bold transition-colors ${
                      page === pageNum
                        ? "bg-black text-white"
                        : "border border-gray-200 hover:bg-gray-50"
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              }
              // Show dots
              if (pageNum === page - 2 || pageNum === page + 2) {
                return <span key={i} className="text-gray-400">...</span>;
              }
              return null;
            })}

            <button
              onClick={() => setPage((p) => Math.min(data.totalPages, p + 1))}
              disabled={page === data.totalPages}
              className="px-5 py-2.5 rounded-xl border border-gray-200 text-sm font-bold disabled:opacity-40 hover:bg-gray-50 transition-colors"
            >
              التالي
            </button>
          </div>
        )}

        {/* Results info */}
        {data && (
          <p className="text-center text-sm text-gray-400 mt-4">
            عرض {data.products.length} من {data.totalProducts} منتج
          </p>
        )}
      </div>
    </div>
  );
};

export default Shop;