import { Link } from "react-router-dom";
import star from "../assets/star.png";
import halfStar from "../assets/half-star.png";
import riyal from "../assets/riyal.svg";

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

const ProductCard = ({
  _id,
  title,
  price,
  image,
  review,
  discount,
  category,
  soldCount,
}: ProductCardProps) => {
  const safeReview = Number(review || 0);
  const stars = Array.from({ length: Math.floor(safeReview) }, (_, i) => i);
  const halfStars = safeReview % 1 !== 0;
  const discountPrice = discount
    ? Math.round((price - (price * discount) / 100) * 100) / 100
    : price;

  return (
    <div className="group bg-white rounded-[20px] border border-[#0000000f] p-3 hover:shadow-lg hover:border-black/20 transition-all duration-300">
      <Link to={`/product/${_id}`} className="block">
        <div className="relative overflow-hidden rounded-[16px] bg-primary aspect-square mb-3">
          <img
            src={image || "/shop.png"}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            alt={title}
          />
          {discount && discount > 0 ? (
            <span className="absolute top-2.5 right-2.5 bg-[#FF3333] text-white text-[11px] font-extrabold px-2.5 py-1 rounded-full shadow-xs">
              خصم %{discount}
            </span>
          ) : null}
          {soldCount && soldCount > 0 ? (
            <span className="absolute top-2.5 left-2.5 bg-black/85 text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
              بيع {soldCount}×
            </span>
          ) : null}
        </div>

        {category && (
          <p className="text-[11px] font-bold text-gray-500 mb-1">{category}</p>
        )}

        <h2 className="text-sm sm:text-base font-bold text-black line-clamp-1 group-hover:text-gray-700">
          {title}
        </h2>

        <div className="flex items-center gap-1.5 my-1.5">
          <div className="flex items-center gap-0.5">
            {stars.map((_, index) => (
              <img src={star} alt="" key={index} className="w-3.5 h-3.5" />
            ))}
            {halfStars && <img src={halfStar} alt="" className="w-3.5 h-3.5" />}
          </div>
          <p className="text-xs text-gray-500">
            <span className="text-black font-bold">{safeReview}</span>/5
          </p>
        </div>

        {discount && discount > 0 ? (
          <div className="flex items-center gap-2 mt-2">
            <span className="text-base sm:text-lg font-extrabold text-black flex items-center gap-1">
              {discountPrice}
              <img src={riyal} className="w-4 h-4" alt="riyal" />
            </span>
            <span className="text-xs sm:text-sm font-bold text-gray-400 line-through">
              {price}
            </span>
          </div>
        ) : (
          <p className="flex items-center gap-1 mt-2 text-base sm:text-lg font-extrabold text-black">
            <span>{price}</span>
            <img src={riyal} className="w-4 h-4" alt="riyal" />
          </p>
        )}
      </Link>
    </div>
  );
};

export default ProductCard;
