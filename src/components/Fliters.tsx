import RangeSlider from "react-range-slider-input";
import "react-range-slider-input/dist/style.css";
import fliterImg from "../assets/fliter.png";
import { IoIosArrowUp, IoIosArrowDown } from "react-icons/io";
import { useState, useEffect } from "react";
import { RxCross2 } from "react-icons/rx";
import { useFilterOptions } from "@/lib/queries";
import type { ShopFilters } from "@/pages/Shop";

const COLOR_NAMES: Record<string, string> = {
  black: "أسود",
  white: "أبيض",
  red: "أحمر",
  blue: "أزرق",
  green: "أخضر",
  orange: "برتقالي",
  purple: "بنفسجي",
  pink: "وردي",
  gray: "رمادي",
  brown: "بني",
  yellow: "أصفر",
};

interface FlitersProps {
  onFiltersChange: (filters: ShopFilters) => void;
  onReset: () => void;
  activeFilters: ShopFilters;
}

const Fliters = ({ onFiltersChange, onReset, activeFilters }: FlitersProps) => {
  const [openFilter, setOpenFilter] = useState(false);
  const { data: filterOptions } = useFilterOptions();

  const [selectedSize, setSelectedSize] = useState<string>(activeFilters.size || "");
  const [selectedColor, setSelectedColor] = useState<string>(activeFilters.color || "");
  const [selectedCategory, setSelectedCategory] = useState<string>(activeFilters.category || "");
  const [onlyOffers, setOnlyOffers] = useState<boolean>(!!activeFilters.hasDiscount);
  const [priceRange, setPriceRange] = useState<[number, number]>([
    activeFilters.minPrice || 0,
    activeFilters.maxPrice || 1000,
  ]);

  const [openSections, setOpenSections] = useState({
    category: true,
    size: true,
    price: true,
    color: true,
  });

  useEffect(() => {
    setSelectedSize(activeFilters.size || "");
    setSelectedColor(activeFilters.color || "");
    setSelectedCategory(activeFilters.category || "");
    setOnlyOffers(!!activeFilters.hasDiscount);
  }, [activeFilters]);

  // Update price range when filter options load
  useEffect(() => {
    if (filterOptions && !activeFilters.minPrice && !activeFilters.maxPrice) {
      setPriceRange([filterOptions.minPrice, filterOptions.maxPrice]);
    }
  }, [filterOptions]);

  const toggleSection = (section: keyof typeof openSections) => {
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const handleApplyFilters = () => {
    const filters: ShopFilters = {};
    if (activeFilters.search) filters.search = activeFilters.search;
    if (activeFilters.sortBy) filters.sortBy = activeFilters.sortBy;
    if (activeFilters.sortOrder) filters.sortOrder = activeFilters.sortOrder;
    if (selectedCategory) filters.category = selectedCategory;
    if (onlyOffers) filters.hasDiscount = true;
    if (selectedSize) filters.size = selectedSize;
    if (selectedColor) filters.color = selectedColor;
    if (filterOptions) {
      if (priceRange[0] > filterOptions.minPrice) filters.minPrice = priceRange[0];
      if (priceRange[1] < filterOptions.maxPrice) filters.maxPrice = priceRange[1];
    }
    onFiltersChange(filters);
    setOpenFilter(false);
  };

  const handleReset = () => {
    setSelectedSize("");
    setSelectedColor("");
    setSelectedCategory("");
    setOnlyOffers(false);
    if (filterOptions) {
      setPriceRange([filterOptions.minPrice, filterOptions.maxPrice]);
    }
    onReset();
    setOpenFilter(false);
  };

  const hasActiveFilters =
    selectedSize ||
    selectedColor ||
    selectedCategory ||
    onlyOffers ||
    activeFilters.search ||
    (filterOptions && (priceRange[0] > filterOptions.minPrice || priceRange[1] < filterOptions.maxPrice));

  const FilterContent = ({ isMobile = false }: { isMobile?: boolean }) => (
    <>
      <div className="flex min-w-[200px] items-center justify-between cursor-pointer">
        <h3 className="font-bold">الفلاتر</h3>
        {isMobile ? (
          <RxCross2 className="text-3xl font-bold cursor-pointer" onClick={() => setOpenFilter(false)} />
        ) : (
          <img src={fliterImg} className="w-8" alt="" />
        )}
      </div>

      {/* Categories */}
      <div className="my-3">
        <div
          className="flex items-center justify-between cursor-pointer"
          onClick={() => toggleSection("category")}
        >
          <h3 className="font-bold">الفئات</h3>
          {openSections.category ? <IoIosArrowUp /> : <IoIosArrowDown />}
        </div>
        {openSections.category && (
          <div className="flex flex-wrap gap-2 items-center py-3">
            {(filterOptions?.categories || ["الكلاسيكية", "الرسمية", "الكاجوال", "الرياضية"]).map(
              (cat: string) => (
                <span
                  key={cat}
                  onClick={() =>
                    setSelectedCategory(selectedCategory === cat ? "" : cat)
                  }
                  className={`px-3 py-1 rounded-[20px] cursor-pointer transition-colors text-sm ${
                    selectedCategory === cat
                      ? "bg-black text-white"
                      : "bg-primary text-black hover:bg-gray-200"
                  }`}
                >
                  {cat}
                </span>
              )
            )}
          </div>
        )}
      </div>

      <label className="flex items-center gap-2 my-3 cursor-pointer text-sm font-bold">
        <input
          type="checkbox"
          checked={onlyOffers}
          onChange={(e) => setOnlyOffers(e.target.checked)}
          className="w-4 h-4 accent-black"
        />
        عروض وخصومات فقط
      </label>

      <hr className="border border-[#0000000f]" />

      {/* Sizes */}
      <div className="my-3">
        <div
          className="flex items-center justify-between cursor-pointer"
          onClick={() => toggleSection("size")}
        >
          <h3 className="font-bold">الأحجام</h3>
          {openSections.size ? <IoIosArrowUp /> : <IoIosArrowDown />}
        </div>
        {openSections.size && (
          <div className="flex flex-wrap gap-2 items-center py-3">
            {(filterOptions?.sizes || []).map((size: string) => (
              <span
                key={size}
                onClick={() => setSelectedSize(selectedSize === size ? "" : size)}
                className={`px-3 py-1 rounded-[20px] cursor-pointer transition-colors text-sm ${
                  selectedSize === size
                    ? "bg-black text-white"
                    : "bg-primary text-black hover:bg-gray-200"
                }`}
              >
                {size}
              </span>
            ))}
          </div>
        )}
      </div>

      <hr className="border border-[#0000000f]" />

      {/* Price */}
      <div className="my-3">
        <div
          className="flex items-center justify-between cursor-pointer"
          onClick={() => toggleSection("price")}
        >
          <h3 className="font-bold">الأسعار</h3>
          {openSections.price ? <IoIosArrowUp /> : <IoIosArrowDown />}
        </div>
        {openSections.price && (
          <div className="py-3">
            <RangeSlider
              min={filterOptions?.minPrice || 0}
              max={filterOptions?.maxPrice || 1000}
              value={priceRange}
              onInput={(value: [number, number]) => setPriceRange(value)}
              id="range-slider-yellow"
            />
            <div className="flex items-center justify-between mt-3 text-sm text-gray-600">
              <span>{priceRange[0]} ر.س</span>
              <span>{priceRange[1]} ر.س</span>
            </div>
          </div>
        )}
      </div>

      <hr className="border border-[#0000000f]" />

      {/* Colors */}
      <div className="my-3">
        <div
          className="flex items-center justify-between cursor-pointer"
          onClick={() => toggleSection("color")}
        >
          <h3 className="font-bold">الألوان</h3>
          {openSections.color ? <IoIosArrowUp /> : <IoIosArrowDown />}
        </div>
        {openSections.color && (
          <div className="flex flex-wrap gap-2 items-center py-3">
            {(filterOptions?.colors || []).map((color: string) => (
              <div
                key={color}
                onClick={() => setSelectedColor(selectedColor === color ? "" : color)}
                className={`flex flex-col items-center gap-1 cursor-pointer`}
                title={COLOR_NAMES[color] || color}
              >
                <span
                  className={`w-[37px] h-[37px] rounded-[50%] transition-all ${
                    selectedColor === color
                      ? "ring-2 ring-black ring-offset-2 scale-110"
                      : "border border-gray-300 hover:scale-105"
                  }`}
                  style={{ backgroundColor: color }}
                />
                <span className="text-[10px] text-gray-500">{COLOR_NAMES[color] || color}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <hr className="border border-[#0000000f]" />

      <div className="flex gap-2 mt-5">
        <button
          onClick={handleApplyFilters}
          className={`bg-black ${isMobile ? "w-full" : "lg:w-fit w-full"} transition-all duration-300 hover:scale-105 text-white font-bold px-5 py-3 rounded-lg text-sm`}
        >
          تطبيق الفلاتر
        </button>
        {hasActiveFilters && (
          <button
            onClick={handleReset}
            className="text-sm text-red-500 font-bold hover:underline px-3"
          >
            إعادة تعيين
          </button>
        )}
      </div>
    </>
  );

  return (
    <section>
      {/* Mobile trigger */}
      <div
        className="flex items-center mt-5 lg:hidden cursor-pointer"
        onClick={() => setOpenFilter(true)}
      >
        <h3 className="font-bold text-2xl ml-5">الفلاتر</h3>
        <img src={fliterImg} className="w-8" alt="" />
        {hasActiveFilters && (
          <span className="mr-2 w-5 h-5 bg-black text-white rounded-full text-xs flex items-center justify-center">
            !
          </span>
        )}
      </div>

      {/* Desktop sidebar */}
      <div className="lg:max-w-[300px] hidden lg:block w-full border border-[#0000000f] rounded-[20px] p-5 sticky top-28">
        <FilterContent />
      </div>

      {/* Mobile modal */}
      {openFilter && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center z-50">
          <div className="w-full max-w-[400px] bg-white border mt-20 border-[#0000000f] rounded-[20px] p-5 max-h-[80vh] overflow-y-auto">
            <FilterContent isMobile />
          </div>
        </div>
      )}
    </section>
  );
};

export default Fliters;
