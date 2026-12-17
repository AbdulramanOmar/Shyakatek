import { useEffect, useState } from "react";
import { AiFillEye, AiFillEyeInvisible, AiOutlineLoading3Quarters } from "react-icons/ai";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import axios from "axios";
import api from "../lib/api";

const Signup = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const queryClient = useQueryClient();

  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const persistSession = (token: string, user?: { role?: string }) => {
    localStorage.setItem("token", token);
    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("role", user.role || "user");
    }
    queryClient.clear();
  };

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const token = params.get("token");

    if (token) {
      persistSession(token);
      navigate("/", { replace: true });
    }
  }, [location, navigate]);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !password) {
      toast.error("يرجى ملء جميع الحقول");
      return;
    }

    setIsLoading(true);
    try {
      const response = await api.post("/auth/register", {
        name: name.trim(),
        email: email.trim(),
        password,
      });
      persistSession(response.data.token, response.data.user);
      toast.success("تم إنشاء الحساب بنجاح");
      navigate("/", { replace: true });
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        toast.error(error.response.data?.message || "فشل إنشاء الحساب");
      } else {
        toast.error("تعذر الاتصال بالخادم، يرجى المحاولة لاحقاً");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleLoginSuccess = async (credentialResponse: any) => {
    if (!credentialResponse?.credential) {
      toast.error("فشل التحقق من حساب Google");
      return;
    }

    setIsLoading(true);
    try {
      const response = await api.post("/auth/google", {
        token: credentialResponse.credential,
      });

      persistSession(response.data.token, response.data.user);
      toast.success("تم تسجيل الدخول عبر Google بنجاح");
      navigate("/", { replace: true });
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        toast.error(error.response.data?.message || "فشل تسجيل الدخول عبر Google");
      } else {
        toast.error("فشل تسجيل الدخول عبر Google");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-white mt-5 dark:bg-gray-900 px-4">
      <div className="w-full max-w-md shadow-lg p-6 bg-white dark:bg-gray-800 rounded-2xl">
        <h2 className="text-center text-2xl font-bold text-gray-800 dark:text-white mb-6">
          إنشاء حساب جديد
        </h2>
        <form className="space-y-4" onSubmit={handleSignup}>
          <div>
            <label className="block text-gray-700 dark:text-gray-300 mb-1">
              الاسم الكامل
            </label>
            <input
              type="text"
              placeholder="اسمك الكامل"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full p-2.5 border rounded-md focus:ring focus:ring-blue-300 dark:bg-gray-700 dark:text-white"
            />
          </div>
          <div>
            <label className="block text-gray-700 dark:text-gray-300 mb-1">
              البريد الإلكتروني
            </label>
            <input
              type="email"
              placeholder="example@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              dir="ltr"
              required
              className="w-full p-2.5 border rounded-md focus:ring focus:ring-blue-300 dark:bg-gray-700 dark:text-white"
            />
          </div>
          <div>
            <label className="block text-gray-700 dark:text-gray-300 mb-1">
              كلمة المرور
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                dir="ltr"
                required
                className="w-full p-2.5 border rounded-md pr-10 focus:ring focus:ring-blue-300 dark:bg-gray-700 dark:text-white"
              />
              <button
                type="button"
                className="absolute inset-y-0 right-3 flex items-center text-gray-500 dark:text-gray-400"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <AiFillEyeInvisible className="text-xl" />
                ) : (
                  <AiFillEye className="text-xl" />
                )}
              </button>
            </div>
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="w-full p-2.5 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-60 flex items-center justify-center gap-2 dark:bg-blue-500 dark:hover:bg-blue-600"
          >
            {isLoading && <AiOutlineLoading3Quarters className="animate-spin" />}
            إنشاء الحساب
          </button>
          <div className="flex justify-center">
            <GoogleLogin
              onSuccess={handleLoginSuccess}
              onError={() => toast.error("فشل تسجيل الدخول عبر Google")}
            />
          </div>
        </form>
        <p className="text-center text-sm text-gray-600 dark:text-gray-400 mt-4">
          لديك حساب بالفعل؟{" "}
          <Link
            to="/login"
            className="text-blue-600 dark:text-blue-400 hover:underline"
          >
            سجل الدخول
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
