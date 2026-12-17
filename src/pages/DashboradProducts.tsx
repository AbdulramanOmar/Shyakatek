import { useState, useRef } from "react";
import { useProducts, useAddProduct, useUpdateProduct, useDeleteProduct } from "@/lib/queries";
import { toast } from "react-toastify";
import { FiEdit2, FiTrash2, FiPlus, FiX, FiImage, FiSearch } from "react-icons/fi";
import { IoClose } from "react-icons/io5";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface FAQ {
  question: string;
  answer: string;
}

interface Specification {
  key: string;
  value: string;
}

interface Product {
  _id: string;
  title: string;
  description: string;
  price: number;
  discount: number;
  review: number;
  image: string;
  images: string[];
  color: string;
  category?: string;
  size: string;
  sizes?: string[];
  faq: FAQ[];
  specifications: Specification[];
  createdAt: string;
}

const SIZES = ["صغير", "متوسط", "كبير", "كبير جدا", "S", "M", "L", "XL", "XXL"];
const CATEGORIES = ["الكلاسيكية", "الرسمية", "الكاجوال", "الرياضية"];
const COLORS = [
  { name: "أسود", value: "black" },
  { name: "أبيض", value: "white" },
  { name: "أحمر", value: "red" },
  { name: "أزرق", value: "blue" },
  { name: "أخضر", value: "green" },
  { name: "برتقالي", value: "orange" },
  { name: "بنفسجي", value: "purple" },
  { name: "وردي", value: "pink" },
  { name: "رمادي", value: "gray" },
  { name: "بني", value: "brown" },
];

const DashboradProducts = () => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const { data, isLoading, isError, refetch } = useProducts({ page, limit: 10, search });
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const addMutation = useAddProduct();
  const updateMutation = useUpdateProduct();
  const deleteMutation = useDeleteProduct();

  const handleSearch = () => {
    setSearch(searchInput);
    setPage(1);
  };

  const handleAdd = () => {
    setEditingProduct(null);
    setModalOpen(true);
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteMutation.mutateAsync(id);
      toast.success("تم حذف المنتج بنجاح");
      setDeleteConfirm(null);
    } catch {
      toast.error("فشل في حذف المنتج");
    }
  };

  // Stars display
  const renderStars = (rating: number) => {
    const full = Math.floor(rating);
    const half = rating % 1 !== 0;
    return (
      <div className="flex items-center gap-0.5">
        {Array.from({ length: full }).map((_, i) => (
          <span key={i} className="text-yellow-500 text-sm">★</span>
        ))}
        {half && <span className="text-yellow-500 text-sm">☆</span>}
        <span className="text-xs text-gray-500 mr-1">{rating}</span>
      </div>
    );
  };

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3 flex-1">
            <div className="relative flex-1 max-w-md">
              <input
                type="text"
                placeholder="بحث عن منتج..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                className="w-full pr-4 pl-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-slate-900 focus:bg-white transition-colors"
              />
              <FiSearch
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 cursor-pointer hover:text-slate-800"
                onClick={handleSearch}
              />
            </div>
            {data?.totalProducts !== undefined && (
              <span className="hidden md:inline-flex px-3 py-1.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold">
                {data.totalProducts} منتج
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={handleAdd}
            className="flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-slate-800 transition-colors justify-center cursor-pointer shadow-xs"
          >
            <FiPlus className="text-lg" />
            إضافة منتج جديد
          </button>
        </div>

        {/* Table */}
        {isLoading ? (
          <div className="space-y-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-16 bg-slate-100 rounded-xl animate-pulse" />
            ))}
          </div>
        ) : isError ? (
          <div className="text-center py-16">
            <p className="text-red-500 text-lg font-bold mb-4">حدث خطأ في تحميل المنتجات</p>
            <button
              type="button"
              onClick={() => refetch()}
              className="bg-slate-900 text-white px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-slate-800 cursor-pointer"
            >
              إعادة المحاولة
            </button>
          </div>
        ) : !data || !data.products || data.products.length === 0 ? (
          <div className="text-center py-16 bg-slate-50/70 rounded-xl border border-dashed border-slate-200">
            <FiImage className="text-5xl text-slate-300 mx-auto mb-4" />
            <p className="text-slate-600 text-base font-bold">لا توجد منتجات</p>
            <button
              type="button"
              onClick={handleAdd}
              className="mt-4 bg-slate-900 text-white px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-slate-800 cursor-pointer"
            >
              أضف منتجك الأول
            </button>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/60">
                    <th className="text-right py-3.5 px-4 text-xs font-bold text-slate-500">الصورة</th>
                    <th className="text-right py-3.5 px-4 text-xs font-bold text-slate-500">الاسم</th>
                    <th className="text-right py-3.5 px-4 text-xs font-bold text-slate-500">الفئة</th>
                    <th className="text-right py-3.5 px-4 text-xs font-bold text-slate-500">السعر</th>
                    <th className="text-right py-3.5 px-4 text-xs font-bold text-slate-500">التقييم</th>
                    <th className="text-right py-3.5 px-4 text-xs font-bold text-slate-500">اللون</th>
                    <th className="text-right py-3.5 px-4 text-xs font-bold text-slate-500">الحجم</th>
                    <th className="text-right py-3.5 px-4 text-xs font-bold text-slate-500">الأسئلة</th>
                    <th className="text-right py-3.5 px-4 text-xs font-bold text-slate-500">الإجراءات</th>
                  </tr>
                </thead>
                <tbody>
                  {data.products.map((product: Product) => (
                    <tr key={product._id} className="border-b border-slate-100 hover:bg-slate-50/60 transition-colors">
                      <td className="py-3.5 px-4">
                        <img
                          src={product.image}
                          alt={product.title}
                          className="w-12 h-12 rounded-xl object-cover border border-slate-200"
                        />
                      </td>
                      <td className="py-3.5 px-4">
                        <p className="font-bold text-sm text-slate-900">{product.title}</p>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="inline-block px-2.5 py-1 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-100">
                          {product.category || "الكلاسيكية"}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="flex flex-col">
                          {product.discount > 0 ? (
                            <>
                              <span className="font-extrabold text-sm text-slate-900">
                                {(product.price * (1 - product.discount / 100)).toFixed(0)} ر.س
                              </span>
                              <span className="text-xs text-slate-400 line-through">{product.price} ر.س</span>
                            </>
                          ) : (
                            <span className="font-extrabold text-sm text-slate-900">{product.price} ر.س</span>
                          )}
                        </div>
                      </td>
                      <td className="py-3.5 px-4">{renderStars(product.review)}</td>
                      <td className="py-3.5 px-4">
                        <span className="inline-flex items-center gap-1.5">
                          <span
                            className="w-4 h-4 rounded-full border border-slate-200"
                            style={{ backgroundColor: product.color }}
                          />
                          <span className="text-xs font-medium text-slate-700">{product.color}</span>
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="flex flex-wrap gap-1 max-w-[160px]">
                          {(product.sizes && product.sizes.length > 0
                            ? product.sizes
                            : [product.size]
                          )
                            .filter(Boolean)
                            .map((s) => (
                              <span
                                key={s}
                                className="bg-slate-100 text-slate-700 text-[11px] font-bold px-2.5 py-0.5 rounded-full"
                              >
                                {s}
                              </span>
                            ))}
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="text-xs font-bold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-full">
                          {product.faq?.length || 0}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleEdit(product)}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
                            title="تعديل"
                          >
                            <FiEdit2 />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteConfirm(product._id)}
                            className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                            title="حذف"
                          >
                            <FiTrash2 />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {data.totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-6">
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold disabled:opacity-40 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  السابق
                </button>
                {Array.from({ length: data.totalPages }).map((_, i) => (
                  <button
                    type="button"
                    key={i}
                    onClick={() => setPage(i + 1)}
                    className={`w-9 h-9 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                      page === i + 1
                        ? "bg-slate-900 text-white"
                        : "border border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.min(data.totalPages, p + 1))}
                  disabled={page === data.totalPages}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold disabled:opacity-40 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  التالي
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-xl">
            <h3 className="text-lg font-bold text-slate-900 mb-2">تأكيد الحذف</h3>
            <p className="text-slate-600 text-sm mb-6">هل أنت متأكد من حذف هذا المنتج؟ لا يمكن التراجع عن هذا الإجراء.</p>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => handleDelete(deleteConfirm)}
                disabled={deleteMutation.isPending}
                className="flex-1 bg-red-600 text-white py-2.5 rounded-xl text-sm font-bold hover:bg-red-700 disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
              >
                {deleteMutation.isPending && <AiOutlineLoading3Quarters className="animate-spin" />}
                حذف
              </button>
              <button
                type="button"
                onClick={() => setDeleteConfirm(null)}
                className="flex-1 border border-slate-200 py-2.5 rounded-xl text-sm font-bold hover:bg-slate-50 cursor-pointer"
              >
                إلغاء
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add/Edit Modal */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        {modalOpen && (
          <ProductModal
            product={editingProduct}
            onClose={() => setModalOpen(false)}
            addMutation={addMutation}
            updateMutation={updateMutation}
          />
        )}
      </Dialog>
    </div>
  );
};

// =================== Product Modal ===================

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  addMutation: any;
  updateMutation: any;
}

const ProductModal = ({ product, onClose, addMutation, updateMutation }: ProductModalProps) => {
  const isEditing = !!product;
  const mainImageRef = useRef<HTMLInputElement>(null);
  const additionalImagesRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState({
    title: product?.title || "",
    description: product?.description || "",
    price: product?.price?.toString() || "",
    discount: product?.discount?.toString() || "0",
    color: product?.color || "black",
    category: product?.category || "الكلاسيكية",
  });

  const [selectedSizes, setSelectedSizes] = useState<string[]>(() => {
    if (product?.sizes && product.sizes.length > 0) return product.sizes;
    if (product?.size) return [product.size];
    return [];
  });
  const [customSize, setCustomSize] = useState("");

  const [mainImagePreview, setMainImagePreview] = useState<string>(product?.image || "");
  const [mainImageFile, setMainImageFile] = useState<File | null>(null);
  const [additionalPreviews, setAdditionalPreviews] = useState<string[]>(product?.images || []);
  const [additionalFiles, setAdditionalFiles] = useState<File[]>([]);
  const [faq, setFaq] = useState<FAQ[]>(product?.faq || []);
  const [specifications, setSpecifications] = useState<Specification[]>(product?.specifications || []);
  const [activeTab, setActiveTab] = useState<"basic" | "media" | "specs" | "faq">("basic");

  const toggleSize = (sizeVal: string) => {
    setSelectedSizes((prev) =>
      prev.includes(sizeVal)
        ? prev.filter((s) => s !== sizeVal)
        : [...prev, sizeVal]
    );
  };

  const handleAddCustomSize = () => {
    const trimmed = customSize.trim();
    if (!trimmed) return;
    if (!selectedSizes.includes(trimmed)) {
      setSelectedSizes((prev) => [...prev, trimmed]);
    }
    setCustomSize("");
  };

  const handleMainImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setMainImageFile(file);
      setMainImagePreview(URL.createObjectURL(file));
    }
  };

  const handleAdditionalImages = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []).slice(0, 3);
    setAdditionalFiles(files);
    setAdditionalPreviews(files.map((f) => URL.createObjectURL(f)));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.title || !form.price || !form.description || !form.color || selectedSizes.length === 0) {
      toast.error("يرجى ملء جميع الحقول المطلوبة واختيار مقاس واحد على الأقل");
      return;
    }

    if (!isEditing && !mainImageFile && !mainImagePreview) {
      toast.error("يرجى رفع صورة المنتج الرئيسية");
      return;
    }

    const cleanFaq = faq
      .map((item) => ({
        question: item.question.trim(),
        answer: item.answer.trim(),
      }))
      .filter((item) => item.question && item.answer);

    const cleanSpecifications = specifications
      .map((item) => ({
        key: item.key.trim(),
        value: item.value.trim(),
      }))
      .filter((item) => item.key && item.value);

    const formData = new FormData();
    formData.append("title", form.title);
    formData.append("description", form.description);
    formData.append("price", form.price);
    formData.append("discount", form.discount || "0");
    formData.append("color", form.color);
    formData.append("category", form.category);
    formData.append("size", selectedSizes[0]);
    formData.append("sizes", JSON.stringify(selectedSizes));
    formData.append("faq", JSON.stringify(cleanFaq));
    formData.append("specifications", JSON.stringify(cleanSpecifications));

    if (mainImageFile) {
      formData.append("image", mainImageFile);
    }

    if (additionalFiles.length > 0) {
      additionalFiles.forEach((file) => {
        formData.append("images", file);
      });
    }

    try {
      if (isEditing) {
        await updateMutation.mutateAsync({ id: product._id, formData });
        toast.success("تم تحديث المنتج بنجاح");
      } else {
        await addMutation.mutateAsync(formData);
        toast.success("تم إضافة المنتج بنجاح");
      }
      onClose();
    } catch (error: any) {
      toast.error(
        error?.response?.data?.message ||
          (isEditing ? "فشل في تحديث المنتج" : "فشل في إضافة المنتج")
      );
    }
  };

  const isSubmitting = addMutation.isPending || updateMutation.isPending;

  const tabs = [
    { id: "basic" as const, label: "معلومات أساسية" },
    { id: "media" as const, label: "الصور" },
    { id: "specs" as const, label: "المواصفات" },
    { id: "faq" as const, label: "أسئلة شائعة" },
  ];

  return (
    <DialogContent className="max-w-2xl h-[90vh] max-h-[90vh] flex flex-col p-0 gap-0 border-none bg-white rounded-2xl overflow-hidden [&>button:last-child]:hidden">
      {/* Header */}
      <DialogHeader className="flex flex-row items-center justify-between p-5 border-b border-gray-100 m-0">
        <DialogTitle className="text-lg font-bold">
          {isEditing ? "تعديل المنتج" : "إضافة منتج جديد"}
        </DialogTitle>
        <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-xl transition-colors">
          <IoClose className="text-xl" />
        </button>
      </DialogHeader>

        {/* Tabs */}
        <div className="flex border-b border-gray-100 px-5">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-3 text-sm font-bold border-b-2 transition-colors ${
                activeTab === tab.id
                  ? "border-black text-black"
                  : "border-transparent text-gray-400 hover:text-gray-600"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-5">
          <div style={{ display: activeTab === "basic" ? "block" : "none" }}>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold mb-1.5">عنوان المنتج *</label>
                <input
                  type="text"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-black transition-colors"
                  placeholder="أدخل عنوان المنتج"
                />
              </div>
              <div>
                <label className="block text-sm font-bold mb-1.5">وصف المنتج *</label>
                <textarea
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-black transition-colors resize-none"
                  placeholder="أدخل وصف المنتج"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold mb-1.5">السعر (ر.س) *</label>
                  <input
                    type="number"
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-black transition-colors"
                    placeholder="0"
                    min="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-1.5">نسبة الخصم %</label>
                  <input
                    type="number"
                    value={form.discount}
                    onChange={(e) => setForm({ ...form, discount: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-black transition-colors"
                    placeholder="0"
                    min="0"
                    max="100"
                  />
                </div>
              </div>
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold mb-1.5">الفئة *</label>
                    <select
                      value={form.category}
                      onChange={(e) => setForm({ ...form, category: e.target.value })}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-black transition-colors bg-white"
                    >
                      {CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-1.5">اللون *</label>
                    <select
                      value={form.color}
                      onChange={(e) => setForm({ ...form, color: e.target.value })}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-black transition-colors bg-white"
                    >
                      {COLORS.map((c) => (
                        <option key={c.value} value={c.value}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold mb-2">
                    الأحجام المتاحة * ({selectedSizes.length} مختار)
                  </label>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {Array.from(new Set([...SIZES, ...selectedSizes])).map((s) => {
                      const isSelected = selectedSizes.includes(s);
                      return (
                        <button
                          key={s}
                          type="button"
                          onClick={() => toggleSize(s)}
                          className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                            isSelected
                              ? "bg-slate-900 text-white border-slate-900"
                              : "bg-white text-slate-700 border-slate-200 hover:border-slate-400"
                          }`}
                        >
                          {s}
                        </button>
                      );
                    })}
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={customSize}
                      onChange={(e) => setCustomSize(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          handleAddCustomSize();
                        }
                      }}
                      placeholder="إضافة مقاس مخصص (مثال: 42)"
                      className="flex-1 px-4 py-2 border border-gray-200 rounded-xl text-xs focus:outline-none focus:border-black"
                    />
                    <button
                      type="button"
                      onClick={handleAddCustomSize}
                      className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold cursor-pointer"
                    >
                      إضافة مقاس
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div style={{ display: activeTab === "media" ? "block" : "none" }}>
            <div className="space-y-6">
              {/* Main Image */}
              <div>
                <label className="block text-sm font-bold mb-3">الصورة الرئيسية *</label>
                <div
                  onClick={() => mainImageRef.current?.click()}
                  className="border-2 border-dashed border-gray-200 rounded-2xl p-6 text-center cursor-pointer hover:border-black transition-colors group"
                >
                  {mainImagePreview ? (
                    <div className="relative inline-block">
                      <img
                        src={mainImagePreview}
                        alt="Preview"
                        className="w-40 h-40 object-cover rounded-xl mx-auto"
                      />
                      <div className="absolute inset-0 bg-black/40 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="text-white text-xs font-bold">تغيير</span>
                      </div>
                    </div>
                  ) : (
                    <div className="py-6">
                      <FiImage className="text-4xl text-gray-300 mx-auto mb-3" />
                      <p className="text-sm text-gray-500">اضغط لرفع الصورة الرئيسية</p>
                      <p className="text-xs text-gray-400 mt-1">PNG, JPG, WEBP (حد أقصى 5MB)</p>
                    </div>
                  )}
                </div>
                <input
                  ref={mainImageRef}
                  type="file"
                  accept="image/*"
                  onChange={handleMainImageChange}
                  className="hidden"
                />
              </div>

              {/* Additional Images */}
              <div>
                <label className="block text-sm font-bold mb-3">صور إضافية (حتى 3 صور)</label>
                <div
                  onClick={() => additionalImagesRef.current?.click()}
                  className="border-2 border-dashed border-gray-200 rounded-2xl p-6 text-center cursor-pointer hover:border-black transition-colors"
                >
                  {additionalPreviews.length > 0 ? (
                    <div className="flex items-center justify-center gap-4 flex-wrap">
                      {additionalPreviews.map((src, i) => (
                        <img
                          key={i}
                          src={src}
                          alt={`Preview ${i + 1}`}
                          className="w-28 h-28 object-cover rounded-xl"
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="py-4">
                      <FiPlus className="text-3xl text-gray-300 mx-auto mb-2" />
                      <p className="text-sm text-gray-500">اضغط لرفع صور إضافية</p>
                    </div>
                  )}
                </div>
                <input
                  ref={additionalImagesRef}
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleAdditionalImages}
                  className="hidden"
                />
              </div>
            </div>
          </div>

          <div style={{ display: activeTab === "specs" ? "block" : "none" }}>
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-bold">المواصفات</label>
                <button
                  type="button"
                  onClick={() => setSpecifications([...specifications, { key: "", value: "" }])}
                  className="flex items-center gap-1 text-sm text-black font-bold hover:underline"
                >
                  <FiPlus />
                  إضافة مواصفة
                </button>
              </div>
              {specifications.length === 0 && (
                <p className="text-sm text-gray-400 text-center py-8">لا توجد مواصفات. اضغط "إضافة مواصفة" لإضافة واحدة.</p>
              )}
              {specifications.map((spec, index) => (
                <div key={index} className="flex items-center gap-3">
                  <input
                    type="text"
                    value={spec.key}
                    onChange={(e) => {
                      setSpecifications(
                        specifications.map((item, i) =>
                          i === index ? { ...item, key: e.target.value } : item
                        )
                      );
                    }}
                    placeholder="المفتاح (مثال: الخامة)"
                    className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-black"
                  />
                  <input
                    type="text"
                    value={spec.value}
                    onChange={(e) => {
                      setSpecifications(
                        specifications.map((item, i) =>
                          i === index ? { ...item, value: e.target.value } : item
                        )
                      );
                    }}
                    placeholder="القيمة (مثال: قطن)"
                    className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-black"
                  />
                  <button
                    type="button"
                    onClick={() => setSpecifications(specifications.filter((_, i) => i !== index))}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                  >
                    <FiX />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: activeTab === "faq" ? "block" : "none" }}>
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-bold">الأسئلة الشائعة</label>
                <button
                  type="button"
                  onClick={() => setFaq([...faq, { question: "", answer: "" }])}
                  className="flex items-center gap-1 text-sm text-black font-bold hover:underline"
                >
                  <FiPlus />
                  إضافة سؤال
                </button>
              </div>
              {faq.length === 0 && (
                <p className="text-sm text-gray-400 text-center py-8">لا توجد أسئلة شائعة. اضغط "إضافة سؤال" لإضافة واحد.</p>
              )}
              {faq.map((item, index) => (
                <div key={index} className="bg-gray-50 rounded-xl p-4 space-y-3 relative">
                  <button
                    type="button"
                    onClick={() => setFaq(faq.filter((_, i) => i !== index))}
                    className="absolute top-3 left-3 p-1 text-red-500 hover:bg-red-50 rounded-lg"
                  >
                    <FiX />
                  </button>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">السؤال</label>
                    <input
                      type="text"
                      value={item.question}
                      onChange={(e) => {
                        setFaq(
                          faq.map((f, i) =>
                            i === index ? { ...f, question: e.target.value } : f
                          )
                        );
                      }}
                      placeholder="أدخل السؤال"
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-black bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">الإجابة</label>
                    <textarea
                      value={item.answer}
                      onChange={(e) => {
                        setFaq(
                          faq.map((f, i) =>
                            i === index ? { ...f, answer: e.target.value } : f
                          )
                        );
                      }}
                      rows={2}
                      placeholder="أدخل الإجابة"
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-black bg-white resize-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </form>

      {/* Footer */}
      <div className="p-5 border-t border-gray-100 flex gap-3">
        <button
          type="submit"
          onClick={handleSubmit}
          disabled={isSubmitting}
          className="flex-1 bg-black text-white py-3 rounded-xl text-sm font-bold hover:bg-gray-800 disabled:opacity-50 flex items-center justify-center gap-2 transition-colors"
        >
          {isSubmitting && <AiOutlineLoading3Quarters className="animate-spin" />}
          {isEditing ? "تحديث المنتج" : "إضافة المنتج"}
        </button>
        <button
          type="button"
          onClick={onClose}
          className="px-6 py-3 border border-gray-200 rounded-xl text-sm font-bold hover:bg-gray-50 transition-colors"
        >
          إلغاء
        </button>
      </div>
    </DialogContent>
  );
};

export default DashboradProducts;