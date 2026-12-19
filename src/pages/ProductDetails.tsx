import { useParams } from "react-router-dom";
import { useProduct, useAddProductReview } from "../lib/queries";
import { toast } from "react-toastify";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import star from "../assets/star.png";
import halfStar from "../assets/half-star.png";
import { FaCheck } from "react-icons/fa6";
import { useDispatch } from "react-redux";
import { addItem } from "../store/cart/cartSlice";
import riyal from "../assets/riyal.svg";
import { useState, useEffect, useRef } from "react";
import TestimenioalsCard from "../components/TestimenioalsCard";
import { ProductDetailsSkeleton } from "../components/ProductSkeleton";

const productDetailNavabr = [
  { id: 1, title: "مواصفات المنتج" },
  { id: 2, title: "التقييمات و المراجعات" },
  { id: 3, title: "الأسئلة الشائعة" },
];

const normalizeArrayField = <T,>(raw: unknown): T[] => {
  if (Array.isArray(raw)) return raw;
  if (typeof raw === "string") {
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }
  return [];
};

const ProductDetails = () => {
  const { id } = useParams<{ id: string }>();
  const [productDetail, setProductDetail] = useState<number>(1);
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [selectedImage, setSelectedImage] = useState<string>("");
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [mainImgLoaded, setMainImgLoaded] = useState<boolean>(false);
  const mainImgRef = useRef<HTMLImageElement | null>(null);
  const dispatch = useDispatch();
  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    setProductDetail(1);
    setOpenIndex(0);
    setSelectedImage("");
    setSelectedSize("");
    setMainImgLoaded(false);
  }, [id]);

  const [rating, setRating] = useState<number>(5);
  const [comment, setComment] = useState<string>("");
  const { mutate: addReview, isPending: isAddingReview } = useAddProductReview();
  const isLoggedIn = !!localStorage.getItem("token");

  const submitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) {
      toast.error("يرجى كتابة تعليق");
      return;
    }
    if (id) {
      addReview(
        { id, reviewData: { rating, comment } },
        {
          onSuccess: () => {
            toast.success("تم إضافة التقييم بنجاح");
            setComment("");
            setRating(5);
          },
          onError: (err: any) => {
            toast.error(err.response?.data?.message || "فشل إضافة التقييم");
          },
        }
      );
    }
  };

  const { data: product, isLoading, isError } = useProduct(id || "");

  const activeMainImage = selectedImage || product?.image || "/shop.png";

  useEffect(() => {
    if (mainImgRef.current?.complete && mainImgRef.current.naturalWidth > 0) {
      setMainImgLoaded(true);
    } else {
      setMainImgLoaded(false);
    }
  }, [activeMainImage]);

  if (isLoading) {
    return <ProductDetailsSkeleton />;
  }

  if (isError || !product) {
    return (
      <section className="container text-center py-20 mt-10 lg:mt-24">
        <h2 className="text-2xl font-bold text-red-500">المنتج غير موجود</h2>
        <p className="mt-2 text-gray-500">عذرًا، لا يمكن العثور على المنتج المطلوب.</p>
      </section>
    );
  }

  const reviewScore = product.review || 5;
  let stars = Array.from({ length: Math.floor(reviewScore) }, (_, i) => i);
  let halfStars = reviewScore % 1 !== 0;
  let discountPrice = product.discount
    ? product.price - (product.price * product.discount) / 100
    : product.price;

  const faqs = normalizeArrayField<{ question?: string; answer?: string }>(product.faq).filter(
    (item) => item && (item.question || item.answer)
  );
  const specifications = normalizeArrayField<{ key?: string; value?: string }>(
    product.specifications
  ).filter((item) => item && (item.key || item.value));

  const galleryImages =
    product.images?.length > 0
      ? [product.image, ...product.images.filter((img: string) => img && img !== product.image)].slice(0, 4)
      : [product.image].filter(Boolean);

  return (
    <section className="container mt-10 lg:mt-24 py-10 animate-fadeIn">
      <div className="flex flex-col lg:flex-row py-5 gap-5 lg:gap-10">
        {/* صور المنتج */}
        <div className="flex flex-[50%] flex-col-reverse lg:flex-row items-center gap-4">
          <div className="flex flex-row lg:flex-col gap-2">
            {(galleryImages.length > 0 ? galleryImages : [product.image || "/shop.png"]).slice(0, 3).map((img: string, index: number) => (
              <img
                key={index}
                src={img}
                alt={product.title}
                onClick={() => setSelectedImage(img)}
                className={`sm:w-[130px] w-[100px] sm:h-[130px] h-[100px] object-cover rounded-[20px] cursor-pointer border bg-primary transition-opacity ${
                  activeMainImage === img ? "border-black opacity-100" : "border-primary hover:opacity-80"
                }`}
              />
            ))}
          </div>
          <div className="relative w-full max-w-[440px] aspect-square lg:w-[440px] lg:h-[440px] rounded-[20px] overflow-hidden bg-primary">
            {!mainImgLoaded && (
              <div className="absolute inset-0 skeleton-shimmer z-0" />
            )}
            <img
              ref={mainImgRef}
              src={activeMainImage}
              alt={product.title}
              onLoad={() => setMainImgLoaded(true)}
              onError={(e) => {
                e.currentTarget.src = "/shop.png";
                setMainImgLoaded(true);
              }}
              className={`relative z-10 w-full h-full object-cover transition-opacity duration-300 ${
                mainImgLoaded ? "opacity-100" : "opacity-0"
              }`}
            />
          </div>
        </div>

        {/* تفاصيل المنتج */}
        <div className="flex flex-[50%] flex-col">
          <h2 className="md:text-4xl text-2xl font-bold">{product.title}</h2>
          <div className="flex items-center gap-2 my-1">
            {stars.map((_, index) => (
              <img src={star} alt="نجمة" key={index} />
            ))}
            {halfStars && <img src={halfStar} alt="نصف نجمة" />}
            <p className="text-gray">
              <span className="text-black font-bold">{product.review}/</span>5
            </p>
          </div>

          {/* السعر والتخفيض */}
          <div className="flex items-center py-3">
            <span className="text-3xl font-bold">{discountPrice}</span>
            <img src={riyal} className="w-6" alt="ريال" />
            {product.discount && (
              <>
                <span className="text-3xl font-bold mx-2 text-gray line-through">
                  {product.price}
                </span>
                <span className="text-[#FF3333] px-3 rounded-3xl py-[2px] bg-[#ff33331b]">
                  %{product.discount}
                </span>
              </>
            )}
          </div>

          {/* وصف المنتج */}
          <p className="text-gray leading-relaxed text-justify">
            {product.description}
          </p>

          <hr className="container my-2 border border-[#0000000f]" />

          {/* اللون */}
          <h3 className="font-bold">اللون</h3>
          <span
          style={{ backgroundColor: product.color }}
            className={`w-[37px] h-[37px] mt-2 flex items-center justify-center rounded-full bg-${product.color}`}
          >
            {product.color && <FaCheck className="text-white" />}
  
          </span>

          <hr className="container my-2 border border-[#0000000f]" />

          {/* الأحجام المتاحة */}
          <h3 className="font-bold">اختر الحجم</h3>
          {(() => {
            const availableSizes: string[] =
              Array.isArray(product.sizes) && product.sizes.length > 0
                ? product.sizes
                : product.size
                ? [product.size]
                : [];
            const activeSize =
              selectedSize && availableSizes.includes(selectedSize)
                ? selectedSize
                : availableSizes[0] || "";

            return (
              <>
                <div className="flex flex-wrap gap-2 my-2">
                  {availableSizes.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSelectedSize(s)}
                      className={`px-4 py-1.5 rounded-[20px] text-sm font-bold transition-all cursor-pointer border ${
                        activeSize === s
                          ? "bg-black text-white border-black"
                          : "bg-primary text-black border-transparent hover:border-gray-300"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>

                <hr className="container border my-3 border-[#0000000f]" />

                {/* زر الشراء */}
                <div className="flex items-center gap-5 mt-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (!activeSize) {
                        toast.error("يرجى اختيار الحجم");
                        return;
                      }
                      dispatch(
                        addItem({
                          quantity: 1,
                          ...product,
                          size: activeSize,
                          price: Math.round(discountPrice * 100) / 100,
                          id: product._id || product.id,
                        })
                      );
                      toast.success(`تمت إضافة المنتج (الحجم: ${activeSize}) إلى السلة`);
                    }}
                    className="bg-black cursor-pointer flex-[100%] text-white py-3 px-6 rounded-lg hover:scale-105 transition-all"
                  >
                    أضف إلى السلة
                  </button>
                </div>
              </>
            );
          })()}
        </div>
      </div>

      {/* التنقل بين الأقسام */}
      <ul className="flex justify-between my-5">
        {productDetailNavabr.map((el) => {
          const count =
            el.id === 2
              ? product.reviews?.length || 0
              : el.id === 3
              ? faqs.length
              : 0;
          return (
            <li
              key={el.id}
              onClick={() => setProductDetail(el.id)}
              className={`cursor-pointer px-4 flex-[33%] text-center py-2 ${
                productDetail === el.id
                  ? "border-b-black border-b-2 font-bold text-black"
                  : "text-gray-500 border-primary border-b-2"
              }`}
            >
              {el.title}
              {count > 0 && (
                <span className="mr-1.5 text-xs bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full">
                  {count}
                </span>
              )}
            </li>
          );
        })}
      </ul>

      {/* محتوى كل قسم */}
      <div className="mb-10">
        {productDetail === 1 && (
          <div className="space-y-6">
            <p className="text-gray-600 lg:text-lg leading-relaxed">{product.description}</p>
            {specifications.length > 0 && (
              <div className="bg-gray-50 rounded-2xl p-5">
                <h3 className="font-bold text-lg mb-4">تفاصيل المواصفات</h3>
                <div className="divide-y divide-gray-200">
                  {specifications.map((spec, i) => (
                    <div key={i} className="flex justify-between py-2.5 text-sm sm:text-base">
                      <span className="font-bold text-gray-700">{spec.key}</span>
                      <span className="text-gray-600">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {productDetail === 2 && (
          <div className="flex flex-col gap-8">
            {/* نموذج إضافة تقييم */}
            <div className="bg-gray-50 p-6 rounded-2xl">
              <h3 className="text-xl font-bold mb-4">أضف تقييمك</h3>
              {isLoggedIn ? (
                <form onSubmit={submitReview} className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold mb-2">التقييم</label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((num) => (
                        <button
                          type="button"
                          key={num}
                          onClick={() => setRating(num)}
                          className="focus:outline-none"
                        >
                          <img
                            src={num <= rating ? star : halfStar}
                            className="w-6 h-6 object-contain"
                            alt={`Star ${num}`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2">رأيك بالمنتج</label>
                    <textarea
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      rows={3}
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-black resize-none"
                      placeholder="اكتب تقييمك هنا..."
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    disabled={isAddingReview || !comment.trim()}
                    className="bg-black text-white px-6 py-3 rounded-xl font-bold hover:bg-gray-800 disabled:opacity-50 transition-colors flex items-center justify-center gap-2"
                  >
                    {isAddingReview ? (
                      <AiOutlineLoading3Quarters className="animate-spin" />
                    ) : (
                      "إرسال التقييم"
                    )}
                  </button>
                </form>
              ) : (
                <p className="text-gray-500 py-4">
                  يرجى <a href="/login" className="text-black font-bold hover:underline">تسجيل الدخول</a> لتتمكن من إضافة تقييم لهذا المنتج.
                </p>
              )}
            </div>

            {/* المراجعات السابقة */}
            <h3 className="text-xl font-bold border-b pb-2">مراجعات العملاء</h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {product.reviews && product.reviews.length > 0 ? (
                product.reviews.map((review: any, i: number) => (
                  <TestimenioalsCard
                    key={i}
                    name={review.user}
                    rating={review.rating}
                    review={review.comment}
                  />
                ))
              ) : (
                <p className="text-gray-500">لا توجد مراجعات لهذا المنتج حتى الآن. كن أول من يقيم!</p>
              )}
            </div>
          </div>
        )}

        {productDetail === 3 && (
          <div className="mt-5">
            {faqs.length > 0 ? (
              faqs.map((faq, i) => (
                <div key={i} className="border-b border-gray-200 py-3">
                  {/* زر فتح السؤال */}
                  <button
                    type="button"
                    onClick={() => toggleFAQ(i)}
                    className="flex justify-between items-center w-full text-right text-lg font-bold p-3 bg-gray-100 hover:bg-gray-200 rounded-md transition-all cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <span className="text-black text-3xl leading-none">
                      {openIndex === i ? "−" : "+"}
                    </span>
                  </button>

                  {/* الإجابة */}
                  <div
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      openIndex === i
                        ? "max-h-[500px] opacity-100"
                        : "max-h-0 opacity-0"
                    }`}
                  >
                    <p className="p-3 text-gray-600 leading-relaxed whitespace-pre-line">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center text-gray-500 py-6">
                لا توجد أسئلة شائعة لهذا المنتج.
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductDetails;
