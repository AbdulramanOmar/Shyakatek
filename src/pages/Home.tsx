import { useState } from "react";
import { Link } from "react-router-dom";
import { FiChevronLeft, FiTag, FiStar, FiTrendingUp, FiClock } from "react-icons/fi";
import { useHomeSections } from "../lib/queries";
import Cards from "../components/Cards";
import Hero from "../components/Hero";
import Newsletter from "../components/Newsletter";
import Testimenioals from "../components/Testimenioals";
import Types from "../components/Types";
import ProductCard from "../components/ProductCard";

type ShowcaseTab = "bestSellers" | "newArrivals" | "highestRated" | "specialOffers";

const SHOWCASE_TABS: { id: ShowcaseTab; label: string; link: string }[] = [
  { id: "bestSellers", label: "الأكثر مبيعاً", link: "/shop" },
  { id: "newArrivals", label: "وصل حديثاً", link: "/shop?sortBy=createdAt&sortOrder=desc" },
  { id: "highestRated", label: "الأعلى تقييماً", link: "/shop?sortBy=review&sortOrder=desc" },
  { id: "specialOffers", label: "عروض خاصة", link: "/shop?hasDiscount=true" },
];

export default function Home() {
  const { data, isLoading } = useHomeSections();
  const [activeTab, setActiveTab] = useState<ShowcaseTab>("bestSellers");

  const bestSellers = data?.bestSellers || [];
  const highestRated = data?.highestRated || [];
  const newArrivals = data?.newArrivals || [];
  const specialOffers = data?.specialOffers || [];
  const categoryCounts = data?.categoryCounts || {};

  const tabProducts =
    activeTab === "bestSellers"
      ? bestSellers
      : activeTab === "newArrivals"
      ? newArrivals
      : activeTab === "highestRated"
      ? highestRated
      : specialOffers;

  const activeTabConfig = SHOWCASE_TABS.find((t) => t.id === activeTab)!;

  return (
    <main className="bg-white">
      {/* 1. Main Hero Banner */}
      <Hero />

      {/* 2. Two-Column Split Promo Cards (Reference Style) */}
      <section className="container py-8 sm:py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {/* Promo Card 1 - Classic Collection */}
          <Link
            to={`/shop?category=${encodeURIComponent("الكلاسيكية")}`}
            className="group relative rounded-[20px] overflow-hidden bg-primary border border-black/5 min-h-[240px] sm:min-h-[260px] flex items-center transition-all duration-300 hover:shadow-lg"
          >
            <img
              src="/images/home/promo-classic.jpg"
              alt="تشكيلة القمصان الكلاسيكية"
              className="absolute inset-0 w-full h-full object-cover object-left group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-[#F0F0F0] via-[#F0F0F0]/90 to-transparent w-3/4 pointer-events-none" />
            <div className="relative z-10 p-6 sm:p-8 max-w-[65%]">
              <span className="inline-block text-[11px] font-bold text-gray-500 tracking-wide mb-2">
                تشكيلة الموسم
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-black leading-snug">
                قمصان كلاسيكية بتفاصيل فاخرة
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 mt-1.5">
                خامات قطنية فاخرة وتصاميم تليق بكل مناسبة
              </p>
              <span className="inline-flex items-center gap-1 text-xs font-extrabold text-black mt-4 group-hover:gap-2 transition-all">
                اكتشف المزيد
                <FiChevronLeft />
              </span>
            </div>
          </Link>

          {/* Promo Card 2 - Exclusive Discounts */}
          <Link
            to="/shop?hasDiscount=true"
            className="group relative rounded-[20px] overflow-hidden bg-primary border border-black/5 min-h-[240px] sm:min-h-[260px] flex items-center transition-all duration-300 hover:shadow-lg"
          >
            <img
              src="/images/home/promo-offers.jpg"
              alt="عروض وخصومات شياكتك"
              className="absolute inset-0 w-full h-full object-cover object-left group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-[#F0F0F0] via-[#F0F0F0]/90 to-transparent w-3/4 pointer-events-none" />
            <div className="relative z-10 p-6 sm:p-8 max-w-[65%]">
              <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-[#FF3333] bg-[#ff33331b] px-3 py-0.5 rounded-full mb-2">
                <FiTag /> خصم يصل إلى 30%
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-black leading-snug">
                عروض وخصومات حصرية على المختارات
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 mt-1.5">
                تسوق أفضل القطع الرجالية بأسعار استثنائية
              </p>
              <span className="inline-flex items-center gap-1 text-xs font-extrabold text-black mt-4 group-hover:gap-2 transition-all">
                تسوق العروض
                <FiChevronLeft />
              </span>
            </div>
          </Link>
        </div>
      </section>

  {!isLoading && (
        
          <Cards
            title="الأكثر مبيعاً"
            subtitle="القطع الأكثر طلباً وشراءً من عملائنا"
            products={bestSellers}
            viewAllLink="/shop"
            emptyMessage="لا توجد مبيعات مسجلة حتى الآن"
          />)}
          
      {/* 3. Shop by Category (4 Clean Studio Cards with Real Counts) */}
      <Types categoryCounts={categoryCounts} />

      {/* 4. Wide Full-Width Editorial Capsule Banner */}
      <section className="container py-6">
        <Link
          to="/shop"
          className="group relative block rounded-[24px] overflow-hidden bg-primary border border-black/5 min-h-[280px] sm:min-h-[340px] transition-all duration-300 hover:shadow-xl"
        >
          <img
            src="/images/home/banner-collection.jpg"
            alt="تشكيلة الأناقة المتكاملة"
            className="absolute inset-0 w-full h-full object-cover object-left group-hover:scale-[1.02] transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-[#F0F0F0] via-[#F0F0F0]/90 to-transparent sm:w-3/5 pointer-events-none" />

          <div className="relative z-10 p-7 sm:p-12 max-w-lg flex flex-col justify-center min-h-[280px] sm:min-h-[340px]">
            <span className="inline-block w-fit text-[11px] font-extrabold text-black bg-white px-3.5 py-1 rounded-full mb-3 border border-black/5">
              أناقة متكاملة لكل يوم
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-black leading-tight">
              تشكيلة الأناقة الرجالية — 5 قطع أساسية
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mt-3 leading-relaxed">
              كل ما تحتاجه لإطلالة متناسقة من البليزر والقميص الفاخر حتى الإكسسوارات اليومية في مكان واحد.
            </p>
            <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-white bg-black w-fit px-5 py-2.5 rounded-lg mt-5 group-hover:gap-2.5 transition-all">
              استكشف التشكيلة
              <FiChevronLeft />
            </span>
          </div>
        </Link>
      </section>
  {!isLoading && (
        
             <Cards
            title="الأعلى تقييماً"
            subtitle="منتجات نالت أعلى تقييمات وإعجاب المتسوقين"
            products={highestRated}
            viewAllLink="/shop?sortBy=review&sortOrder=desc"
            emptyMessage="لا توجد منتجات مقيمة حتى الآن"
          />)}
      {/* 5. Three-Column Lifestyle & Collection Cards */}
      <section className="container py-8 sm:py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {/* Card 1: Formal Offers */}
          <Link
            to={`/shop?category=${encodeURIComponent("الرسمية")}`}
            className="group relative rounded-[20px] overflow-hidden min-h-[340px] sm:min-h-[380px] bg-black flex flex-col justify-start transition-all duration-300 hover:shadow-lg"
          >
            <img
              src="/images/home/cat-formal.jpg"
              alt="البدلات الرسمية"
              className="absolute inset-0 w-full h-full object-cover object-bottom group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black via-black/75 to-transparent h-3/5 pointer-events-none" />
            <div className="relative z-10 p-6 text-center text-white">
              <span className="inline-block text-[11px] font-bold text-gray-300 mb-1.5">
                إطلالات العمل والمناسبات
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold">
                البدلات والملابس الرسمية
              </h3>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-white mt-3 group-hover:gap-2 transition-all">
                تصفح القسم <FiChevronLeft />
              </span>
            </div>
          </Link>

          {/* Card 2: Casual Winter/Everyday */}
          <Link
            to={`/shop?category=${encodeURIComponent("الكاجوال")}`}
            className="group relative rounded-[20px] overflow-hidden min-h-[340px] sm:min-h-[380px] bg-black flex flex-col justify-start transition-all duration-300 hover:shadow-lg"
          >
            <img
              src="/images/home/card-casual-style.jpg"
              alt="الأناقة الكاجوال"
              className="absolute inset-0 w-full h-full object-cover object-bottom group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black via-black/70 to-transparent h-1/2 pointer-events-none" />
            <div className="relative z-10 p-6 text-center text-white">
              <span className="inline-block text-[11px] font-bold bg-[#FF3333] text-white px-2.5 py-0.5 rounded-full mb-1.5">
                خصم يصل إلى 25%
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold">
                الأناقة الكاجوال والمعاطف
              </h3>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-white mt-3 group-hover:gap-2 transition-all">
                اكتشف المزيد <FiChevronLeft />
              </span>
            </div>
          </Link>

          {/* Card 3: Special Offers & Accessories */}
          <Link
            to="/shop?hasDiscount=true"
            className="group relative rounded-[20px] overflow-hidden min-h-[340px] sm:min-h-[380px] bg-black flex flex-col justify-start transition-all duration-300 hover:shadow-lg"
          >
            <img
              src="/images/home/card-accessories.jpg"
              alt="عروض وإكسسوارات شياكتك"
              className="absolute inset-0 w-full h-full object-cover object-bottom group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black via-black/70 to-transparent h-1/2 pointer-events-none" />
            <div className="relative z-10 p-6 text-center text-white">
              <span className="inline-block text-[11px] font-bold bg-[#FF3333] text-white px-2.5 py-0.5 rounded-full mb-1.5">
                أقوى العروض
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold">
                عروض وتخفيضات شياكتك
              </h3>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-white mt-3 group-hover:gap-2 transition-all">
                تسوق التخفيضات <FiChevronLeft />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* 6. Interactive Tabbed Showcase (Reference Bottom Tabs + Real Backend Sections) */}
      <section className="container py-10 sm:py-14">
        <div className="text-center mb-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-black">
            تسوق مختاراتنا المميزة
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-7 mt-4 border-b border-[#0000000f] pb-3">
            {SHOWCASE_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`text-sm font-bold pb-2 -mb-[13px] border-b-2 transition-colors cursor-pointer ${
                  activeTab === tab.id
                    ? "border-black text-black"
                    : "border-transparent text-gray-400 hover:text-black"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="bg-primary rounded-[20px] h-[340px] animate-pulse"
              />
            ))}
          </div>
        ) : tabProducts.length === 0 ? (
          <div className="bg-primary border border-dashed border-black/15 rounded-[20px] py-12 text-center text-sm text-gray-500">
            لا توجد منتجات متوفرة في هذا التبويب حالياً
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
              {tabProducts.slice(0, 8).map((product: any) => (
                <ProductCard key={product._id} {...product} />
              ))}
            </div>
            <div className="text-center mt-8">
              <Link
                to={activeTabConfig.link}
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full border border-black/15 text-sm font-bold text-black hover:bg-black hover:text-white hover:border-black transition-colors"
              >
                عرض جميع {activeTabConfig.label}
                <FiChevronLeft />
              </Link>
            </div>
          </>
        )}
      </section>

      <hr className="container border border-[#0000000f]" />

      {/* 7. Real Dedicated Sections: Best Sellers, Highest Rated, Special Offers */}
      {!isLoading && (
        <>
          {specialOffers.length > 0 && (
            <>
              <Cards
                title="عروض وخصومات"
                subtitle="اغتنم الخصومات الحصرية قبل نفاد الكمية"
                products={specialOffers}
                viewAllLink="/shop?hasDiscount=true"
              />
              <hr className="container border border-[#0000000f]" />
            </>
          )}
        </>
      )}

      {/* Store Trust / Value Strip */}
      <section className="container py-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 bg-primary border border-black/5 rounded-[20px] p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-black text-white flex items-center justify-center shrink-0">
              <FiTrendingUp />
            </div>
            <div>
              <p className="text-xs sm:text-sm font-extrabold text-black">أحدث الصيحات</p>
              <p className="text-[11px] text-gray-600">تشكيلات متجددة أسبوعياً</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-black text-white flex items-center justify-center shrink-0">
              <FiStar />
            </div>
            <div>
              <p className="text-xs sm:text-sm font-extrabold text-black">جودة مضمونة</p>
              <p className="text-[11px] text-gray-600">خامات مختارة بعناية فائقة</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-black text-white flex items-center justify-center shrink-0">
              <FiTag />
            </div>
            <div>
              <p className="text-xs sm:text-sm font-extrabold text-black">عروض مستمرة</p>
              <p className="text-[11px] text-gray-600">خصومات وعروض موسمية</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-black text-white flex items-center justify-center shrink-0">
              <FiClock />
            </div>
            <div>
              <p className="text-xs sm:text-sm font-extrabold text-black">توصيل ودفع مرن</p>
              <p className="text-[11px] text-gray-600">دفع إلكتروني أو عند الاستلام</p>
            </div>
          </div>
        </div>
      </section>

      <Testimenioals />
      <Newsletter />
    </main>
  );
}
