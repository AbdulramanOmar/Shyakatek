import { FaTwitter, FaFacebookF, FaInstagram, FaGithub } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-primary text-gray-600 pb-8 pt-[150px]">
      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* معلومات الشركة */}
        <div>
          <h2 className="text-2xl font-bold text-black mb-2">شياكتك</h2>
          <p className="text-sm">
            لدينا ملابس تناسب ذوقك وتجعلك فخورًا بارتدائها. من النساء إلى
            الرجال.
          </p>
          <div className="flex space-x-2 mt-4">
            <Link to="#" className="text-black">
              <FaTwitter />
            </Link>
            <Link to="#" className="text-black">
              <FaFacebookF />
            </Link>
            <Link to="#" className="text-black">
              <FaInstagram />
            </Link>
            <Link to="#" className="text-black">
              <FaGithub />
            </Link>
          </div>
        </div>

        {/* روابط الشركة */}
        <div>
          <h3 className="text-black font-bold mb-2">الشركة</h3>
          <ul className="space-y-2">
            <li>
              <Link to="/about" className="hover:text-black">
                من نحن
              </Link>
            </li>
            <li>
              <Link to="/features" className="hover:text-black">
                المميزات
              </Link>
            </li>
            <li>
              <Link to="/work" className="hover:text-black">
                أعمالنا
              </Link>
            </li>
            <li>
              <Link to="/jobs" className="hover:text-black">
                وظائف
              </Link>
            </li>
          </ul>
        </div>

        {/* قسم المساعدة */}
        <div>
          <h3 className="text-black font-bold mb-2">المساعدة</h3>
          <ul className="space-y-2">
            <li>
              <Link to="/support" className="hover:text-black">
                دعم العملاء
              </Link>
            </li>
            <li>
              <Link to="/shipping" className="hover:text-black">
                تفاصيل التوصيل
              </Link>
            </li>
            <li>
              <Link to="/terms" className="hover:text-black">
                الشروط والأحكام
              </Link>
            </li>
            <li>
              <Link to="/privacy" className="hover:text-black">
                سياسة الخصوصية
              </Link>
            </li>
          </ul>
        </div>

        {/* قسم الأسئلة الشائعة */}
        <div>
          <h3 className="text-black font-bold mb-2">الأسئلة الشائعة</h3>
          <ul className="space-y-2">
            <li>
              <Link to="/account" className="hover:text-black">
                الحساب
              </Link>
            </li>
            <li>
              <Link to="/delivery" className="hover:text-black">
                إدارة التوصيل
              </Link>
            </li>
            <li>
              <Link to="/orders" className="hover:text-black">
                الطلبات
              </Link>
            </li>
            <li>
              <Link to="/payment" className="hover:text-black">
                الدفع
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* حقوق الطبع وطرق الدفع */}
      <div className="mt-8 container flex items-center justify-between text-center border-t pt-4 text-sm">
        <p>شياكتك © 2000-2023, جميع الحقوق محفوظة</p>
        <div className="flex justify-center space-x-4 mt-2">
          <img
            src="/Badge.png"
            alt="Visa"
            className="h-8 w-[40px]  shadow-sm"
          />
          <img
            src="/Badge (1).png"
            alt="MasterCard"
            className="h-8 w-[40px] shadow-sm"
          />
          <img
            src="/Badge (2).png"
            alt="PayPal"
            className="h-8 shadow-sm w-[40px]"
          />
          <img
            src="/Badge (3).png"
            alt="Apple Pay"
            className="h-8 shadow-sm w-[40px]"
          />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
