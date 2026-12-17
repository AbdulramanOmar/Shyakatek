
import { Link } from "react-router-dom";
import { FiChevronLeft } from "react-icons/fi";

interface TypesProps {
  categoryCounts?: Record<string, number>;
}

const CATEGORY_CARDS = [
  {
    name: "الكلاسيكية",
    subtitle: "قمصان وإطلالات يومية أنيقة",
    image: "/images/home/cat-classic.jpg",
    imageClass: "object-cover object-bottom",
  },
  {
    name: "الرسمية",
    subtitle: "بدل وبليزرات للمناسبات والعمل",
    image: "/images/home/cat-formal.jpg",
    imageClass: "object-cover object-bottom",
  },
  {
    name: "الكاجوال",
    subtitle: "معاطف وكنزات مريحة وعصرية",
    image: "/images/home/card-casual-style.jpg",
    imageClass: "object-cover object-bottom",
  },
  {
    name: "الرياضية",
    subtitle: "جاكيتات وأحذية بأسلوب عصري",
    image: "/images/home/cat-sport.jpg",
    imageClass: "object-cover object-bottom",
  },
];

const Types = ({ categoryCounts = {} }: TypesProps) => {
  return (
    <section className="container py-10 ">
      <div className="text-center mb-8">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-black">
          تصفح حسب الفئة
        </h2>
        <p className="text-sm text-gray-500 mt-1.5">
          اختر الفئة المناسبة لذوقك وتصفح أحدث القطع المتوفرة
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {CATEGORY_CARDS.map((cat) => {
          const count = categoryCounts[cat.name] || 0;
          return (
            <Link
              key={cat.name}
              to={`/shop?category=${encodeURIComponent(cat.name)}`}
              className="group relative rounded-[20px] bg-primary border border-black/5 overflow-hidden h-[320px] flex flex-col justify-between transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
            >
              <img
                src={cat.image}
                alt={cat.name}
                className={`absolute inset-0 w-full h-full ${cat.imageClass} group-hover:scale-105 transition-transform duration-500`}
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#F0F0F0] via-[#F0F0F0]/75 to-transparent h-32 pointer-events-none" />

              <div className="relative z-10 p-5 text-center">
                <h3 className="text-lg font-extrabold text-black">
                  {cat.name}
                </h3>
                <p className="text-xs text-gray-600 font-medium mt-0.5">
                  {count > 0 ? `${count} منتج` : cat.subtitle}
                </p>
              </div>

              <div className="relative z-10 p-4 flex justify-end">
                <span className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center text-black group-hover:bg-black group-hover:text-white transition-colors">
                  <FiChevronLeft className="text-base" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
};

export default Types;
