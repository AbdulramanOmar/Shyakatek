import { useState } from "react";
import { testimonials } from "../assets/Data";
import TestimenioalsCard from "./TestimenioalsCard";
import { FaArrowLeftLong, FaArrowRightLong } from "react-icons/fa6";

const Testimenioals = () => {
  const [testimonialsIndex, setTestimonialsIndex] = useState<number>(0);

  const handleNext = () => {
    if (testimonialsIndex < testimonials.length - 1) {
      setTestimonialsIndex(testimonialsIndex + 1);
    }
  };

  const handlePrev = () => {
    if (testimonialsIndex > 0) {
      setTestimonialsIndex(testimonialsIndex - 1);
    }
  };

  return (
    <section className="py-20 overflow-hidden">
      <div className="container px-[10px] mb-5 flex items-center justify-between">
        <h2 className="text-3xl font-bold my-5">آراء العملاء</h2>
        <div className="flex items-center gap-2">
          <button
            onClick={handlePrev}
            disabled={testimonialsIndex === 0}
            className="disabled:opacity-50"
          >
            <FaArrowRightLong className="text-3xl" />
          </button>
          <button
            onClick={handleNext}
            disabled={testimonialsIndex === testimonials.length - 3}
            className="disabled:opacity-50"
          >
            <FaArrowLeftLong className="text-3xl" />
          </button>
        </div>
      </div>
      <div
        className="flex items-center gap-5 transition-transform duration-500 mx-5 ease-in-out"
        style={{ transform: `translateX(${testimonialsIndex * 320}px)` }}
      >
        {testimonials.map((testimonial, i) => (
          <TestimenioalsCard key={i} {...testimonial} />
        ))}
      </div>
    </section>
  );
};

export default Testimenioals;
