import ProductCard from "./ProductCard";
import { FiShoppingBag } from "react-icons/fi";

interface ProductCardProps {
  _id?: string;
  id?: string;
  title: string;
  price: number;
  image: string;
  review: number;
  discount?: number;
}

interface ProductsProps {
  products: ProductCardProps[];
  isLoading?: boolean;
  isError?: boolean;
  onRetry?: () => void;
}

// Skeleton loader for product cards
const ProductSkeleton = () => (
  <div className="min-w-[172px] max-w-[172px] lg:max-w-[300px] mb-5 animate-pulse">
    <div className=" w-[170px] h-[170px]  md:min-w-[300px] md:h-[300px] aspect-square bg-gray-200 rounded-[20px] mb-2" />
    <div className="h-5 bg-gray-200 rounded-lg w-3/4 mb-2" />
    <div className="h-4 bg-gray-200 rounded-lg w-1/2 mb-2" />
    <div className="h-6 bg-gray-200 rounded-lg w-1/3" />
  </div>
);

const Products = ({ products, isLoading, isError, onRetry }: ProductsProps) => {
  if (isLoading) {
    return (
      <section className="py-5 lg:py-10">
        <div className="grid grid-cols-2 md:grid-cols-3  gap-1">
          {Array.from({ length: 8 }).map((_, i) => (
            <ProductSkeleton key={i} />
          ))}
        </div>
      </section>
    );
  }

  if (isError) {
    return (
      <section className="py-5 lg:py-10">
        <div className="text-center py-20">
          <p className="text-red-500 text-lg mb-4">حدث خطأ في تحميل المنتجات</p>
          {onRetry && (
            <button
              onClick={onRetry}
              className="bg-black text-white px-8 py-3 rounded-xl text-sm font-bold hover:bg-gray-800 transition-colors"
            >
              إعادة المحاولة
            </button>
          )}
        </div>
      </section>
    );
  }

  if (!products || products.length === 0) {
    return (
      <section className="py-5 lg:py-10">
        <div className="text-center py-20">
          <FiShoppingBag className="text-5xl text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 text-lg font-bold">لا توجد منتجات مطابقة</p>
          <p className="text-gray-400 text-sm mt-2">جرب تغيير الفلاتر أو البحث مرة أخرى</p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-5 lg:py-10">
      <div className="grid grid-cols-2 md:grid-cols-3  gap-5">
        {products.map((product) => (
          <ProductCard key={product._id || product.id} {...product} _id={product._id || ""} />
        ))}
      </div>
    </section>
  );
};

export default Products;
