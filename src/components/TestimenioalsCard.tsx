import star from "../assets/star.png";
import vertified from "../assets/vertifed.png";
type TestimenioalsCardProps = {
  name: string;
  review: string;
  rating?: number;
};

const TestimenioalsCard = ({ name, review, rating = 5 }: TestimenioalsCardProps) => {
  let stars = Array.from({ length: Math.floor(rating) }, (_, i) => i)
  return (
    <div className="border border-[#0000000f] min-w-[320px]  rounded-[20px] p-5 my-5">
      <div className="flex items-center gap-1 my-1">
        {stars.map((_, index: React.Key) => (
          <img src={star} alt="" key={index} />
        ))}
      </div>
      <h3 className="flex text-2xl my-3 font-bold items-center gap-2">
        {name} <img src={vertified} alt="" />
      </h3>
      <p className="text-gray my-5">‘‘{review}‘‘
      </p>
    </div>
  );
};

export default TestimenioalsCard;
