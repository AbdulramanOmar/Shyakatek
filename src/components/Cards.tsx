import { Link } from "react-router-dom";
import ProductCard from "./ProductCard";
import { ProductCardSkeleton } from "./ProductSkeleton";
import { FiArrowLeft } from "react-icons/fi";

interface ProductCardProps {
  _id: string;
  title: string;
  price: number;
  image: string;
  review: number;
  discount?: number;
  category?: string;
  soldCount?: number;
}

interface CardProps {
  title: string;
  subtitle?: string;
  products: ProductCardProps[];
  viewAllLink?: string;
  emptyMessage?: string;
  isLoading?: boolean;
  skeletonCount?: number;
}

const Cards = ({
  title,
  subtitle,
  products,
  viewAllLink = "/shop",
  emptyMessage = "لا توجد منتجات في هذا القسم حالياً",
  isLoading = false,
  skeletonCount = 4,
}: CardProps) => {
  return (
    <section className="container py-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-black">
            {title}
          </h2>
          {subtitle && (
            <p className="text-sm text-gray-500 mt-1">{subtitle}</p>
          )}
        </div>
        <Link
          to={viewAllLink}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-black hover:bg-black hover:text-white bg-primary px-4 py-2 rounded-full transition-colors w-fit"
        >
          عرض الكل
          <FiArrowLeft />
        </Link>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {Array.from({ length: skeletonCount }).map((_, i) => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
      ) : !products || products.length === 0 ? (
        <div className="bg-primary border border-dashed border-black/15 rounded-[20px] py-12 text-center text-sm text-gray-500">
          {emptyMessage}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {products.slice(0, 4).map((product) => (
            <ProductCard key={product._id} {...product} />
          ))}
        </div>
      )}
    </section>
  );
};

export default Cards;
