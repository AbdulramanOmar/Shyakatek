import Cards from "@/components/Cards";
import Types from "@/components/Types";
import { useProducts } from "@/lib/queries";

const About = () => {
    const { data } = useProducts({ limit: 8 });
    const fetchedProducts = data?.products || [];

    const highestRated = fetchedProducts.slice(4, 8).length > 0 ? fetchedProducts.slice(4, 8) : fetchedProducts.slice(0, 4);
  
  return (
    <section className="py-20  mt-10 lg:mt-24">
      <div className=" container flex md:flex-row flex-col  items-center gap-5">
        <div className="flex-1">
          <h1 className="text-xl md:text-3xl font-bold ">عن شياكتك</h1>
          <p className="my-4 text-[#333]">
            في <span className="font-bold">شياكتك</span>، نؤمن أن الأناقة ليست
            مجرد ملابس… بل أسلوب حياة يعكس شخصيتك وثقتك بنفسك.
          </p>

          <p className="mb-4 text-[#333]">
            نحن متجر إلكتروني متخصص في تقديم أحدث صيحات الموضة الرجالية بعناية،
            حيث نختار لك قطعًا تجمع بين الجودة العالية
          </p>

          <p className="mb-2 font-semibold text-[#333]">نحرص في شياكتك على:</p>

          <ul className="list-disc text-[#333] pr-5 mb-4 space-y-1">
            <li>توفير ملابس عصرية تناسب مختلف الأذواق</li>
            <li>استخدام خامات مريحة وعالية الجودة</li>
            <li>تقديم تجربة تسوق سهلة وسريعة</li>
            <li>متابعة أحدث ترندات الموضة العالمية</li>
          </ul>

          
        </div>
        <div className="flex-1 ">
          <img src="/myshaikat.webp" className="rounded-2xl" alt="" />
        </div>
      </div>
       <Cards title="الأعلي تقييماً" products={highestRated} />
       <Types />
    </section>
  );
};

export default About;
