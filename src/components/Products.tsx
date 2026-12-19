import ProductCard from "./ProductCard";
import { ProductCardSkeleton } from "./ProductSkeleton";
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

const Products = ({ products, isLoading, isError, onRetry }: ProductsProps) => {
  if (isLoading) {
    return (
      <section className="py-5 lg:py-10">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
          {Array.from({ length: 6 }).map((_, i) => (
            <ProductCardSkeleton key={i} />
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
