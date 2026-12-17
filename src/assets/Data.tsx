import { LuLayoutDashboard } from "react-icons/lu";
import { FiShoppingBag } from "react-icons/fi";
import { BsBoxSeam } from "react-icons/bs";
import { FaUser } from "react-icons/fa";
import { GiTakeMyMoney } from "react-icons/gi";
import { FaMoneyBills } from "react-icons/fa6";
export const navbarLinks = [
  {
    title: "الرئيسية",
    href: "/",
  },
  {
    title: "المتجر",
    href: "/shop",
  },
  {
    title: "من نحن",
    href: "/about",
  },
];

export const sidebarLinks = [
  {
    title: "لوحة التحكم",
    href: "/dashboard",
    icon: <LuLayoutDashboard className="text-2xl text-black" />,
  },
  {
    title: "المنتجات",
    href: "/dashboard/products",
    icon: <BsBoxSeam className="text-2xl text-black" />,
  },
  {
    title: " الطلبات ",
    href: "/dashboard/orders",
    icon: <FiShoppingBag className="text-2xl text-black" />,
  },
  {
    title: " المدفوعات ",
    href: "/dashboard/payments",
    icon: <FaMoneyBills className="text-2xl text-black" />,
  },
  {
    title: " الموظفين ",
    href: "/dashboard/staff",
    icon: <FaUser className="text-2xl text-black" />,
  },
];

export const stateCards = [
  {
    titleState: "الايرادات",
    numbers: 7500.45,
    icon: <GiTakeMyMoney className="text-3xl text-black" />,
  },
  {
    titleState: "الطلبات",
    numbers: 500,
    icon: <FiShoppingBag className="text-3xl text-black" />,
  },
  {
    titleState: "المنتجات",
    numbers: 35,
    icon: <BsBoxSeam className="text-3xl text-black" />,
  },
  {
    titleState: "المستخدمين",
    numbers: 150,
    icon: <FaUser className="text-3xl text-black" />,
  },
];
export const products = [
  {
    id: "1",
    title: "منتج 1",
    price: 150,
    image: "/shop.png",
    review: 4,
    color: "black",
    size: "small",
    description:
      "هذا وصف منتج 1. منتج عالي الجودة ومناسب لجميع الاستخدامات.هذا وصف منتج 1. منتج عالي الجودة ومناسب لجميع الاستخدامات.هذا وصف منتج 1. منتج عالي الجودة ومناسب لجميع الاستخدامات.هذا وصف منتج 1. منتج عالي الجودة ومناسب لجميع الاستخدامات.هذا وصف منتج 1. منتج عالي الجودة ومناسب لجميع الاستخدامات.هذا وصف منتج 1. منتج عالي الجودة ومناسب لجميع الاستخدامات.",
    faq: [
      {
        question: "هل هذا المنتج متوفر بألوان مختلفة؟",
        answer: "نعم، يتوفر بعدة ألوان.",
      },
      {
        question: "ما هي سياسة الإرجاع؟",
        answer: "يمكنك إرجاع المنتج خلال 14 يومًا من تاريخ الشراء.",
      },
    ],
    reviews: [
      { user: "أحمد", rating: 5, comment: "منتج ممتاز جدًا!" },
      { user: "سارة", rating: 4, comment: "جيد لكن السعر مرتفع قليلًا." },
    ],
  },
  {
    id: "2",
    title: "منتج 2",
    price: 220,
    image: "/shop.png",
    review: 5,
    color: "black",
    size: "X-large",
    discount: 30,
    description: "هذا وصف منتج 2. منتج رائع بخصم خاص!",
    faq: [
      { question: "هل يأتي مع ضمان؟", answer: "نعم، الضمان لمدة سنة واحدة." },
    ],
    reviews: [{ user: "محمد", rating: 5, comment: "أفضل منتج اشتريته!" }],
  },
  {
    id: "3",
    title: "منتج 3",
    price: 100,
    color: "black",
    image: "/shop.png",
    review: 3.5,
    size: "medium",
    description: "هذا وصف منتج 3. منتج بجودة متوسطة.",
    faq: [
      {
        question: "هل يمكن استبدال المنتج إذا كان به عيب؟",
        answer: "نعم، يمكنك استبداله خلال 30 يومًا.",
      },
    ],
    reviews: [
      { user: "نور", rating: 3, comment: "منتج عادي لكن السعر مناسب." },
    ],
  },
  {
    id: "4",
    title: "منتج 4",
    price: 180,
    discount: 25,
    image: "/shop.png",
    review: 4.5,
    color: "black",
    size: "large",
    description: "هذا وصف منتج 4. منتج ممتاز بسعر جيد.",
    faq: [
      {
        question: "هل يمكن شراء المنتج بدون حساب؟",
        answer: "نعم، يمكنك الشراء كضيف.",
      },
    ],
    reviews: [{ user: "علي", rating: 4, comment: "منتج جيد وسعر مناسب." }],
  },
];

export const testimonials = [
  {
    id: "1",
    name: "محمد",
    rating: 5,
    review:
      "موقع شياكتك رائع! المنتجات أنيقة جدًا، جودة ممتازة، وخدمة التوصيل سريعة. تجربة تسوق ممتعة وسأكررها بالتأكيد، شكرًا لكم!",
  },
  {
    id: "2",
    name: "علي",
    rating: 5,
    review:
      "شياكتك هو متجري المفضل! كل شيء مثالي من الجودة إلى الأسعار، والتوصيل كان سريعًا جدًا. أنصح الجميع به!",
  },
  {
    id: "3",
    name: "عبدالله",
    rating: 5,
    review:
      "المقاسات دقيقة والتصميمات عصرية جدًا. متجر رائع يقدم تجربة تسوق استثنائية، التوصيل كان أسرع مما توقعت، أنصح الجميع!",
  },
  {
    id: "4",
    name: "سارة",
    rating: 5,
    review:
      "أفضل متجر تعاملت معه! الخامات رائعة، الأسعار مناسبة، وخدمة العملاء متعاونة جدًا. تجربة تسوق ممتعة ومريحة بكل المقاييس.",
  },
  {
    id: "5",
    name: "نور",
    rating: 5,
    review:
      "أحببت كل شيء في هذا المتجر! المنتجات أنيقة، الأسعار جيدة، والتوصيل سريع جدًا. تجربة تستحق التكرار بكل تأكيد!",
  },
  {
    id: "6",
    name: "زياد",
    review:
      "أفضل موقع للأزياء! شياكتك يقدم ملابس أنيقة بجودة عالية جدًا، والخدمة ممتازة. سعيد جدًا بتجربتي وسأكررها قريبًا!",
  },
  {
    id: "7",
    name: "طارق",
    rating: 5,
    review:
      "استلمت طلبي بسرعة، وكانت المنتجات أجمل من الصور. المتجر يقدم تجربة تسوق فريدة، أنصح الجميع بتجربته! لانه من افضل المتاجر التي تعاملت معها",
  },
];
