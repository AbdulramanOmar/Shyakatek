import type { Key } from "react";
import riyal from "../assets/riyal.svg";
import { Link } from "react-router-dom";
import { FaPlus, FaRegWindowMinimize } from "react-icons/fa";
import { FaTrashCan } from "react-icons/fa6";
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../store/index';
import { removeItem  , incres , decres} from '../store/cart/cartSlice';
const Cart = () => {
  const cart = useSelector((state: RootState) => state.cart);
  const dispatch = useDispatch();

  if (!cart.items || cart.items.length === 0) {
    return (
      <section className="container py-20 px-[10px] mt-10 lg:mt-24 text-center">
        <div className="max-w-md mx-auto bg-white border border-gray-100 rounded-2xl p-10 shadow-sm">
          <h2 className="text-2xl font-bold mb-3">سلة المشتريات فارغة</h2>
          <p className="text-gray-500 mb-6 text-sm">
            لم تقم بإضافة أي منتجات إلى السلة بعد.
          </p>
          <Link
            to="/shop"
            className="inline-block bg-black text-white font-bold px-8 py-3 rounded-xl hover:bg-gray-800 transition-colors"
          >
            تصفح المتجر
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="container py-5 px-[10px] mt-10 lg:mt-24">
      <h2 className="text-3xl lg:text-4xl font-bold my-5"> سلة المشتريات </h2>
      <div className="flex gap-5 flex-col lg:flex-row">
        <div className=" rounded-[20px] border border-[#0000000f] p-5 flex-col flex-[60%] flex ">
          {cart.items.map(
            (
              cartItem: {
                cartItemId?: string;
                id: string;
                title: string;
                price: number;
                image: string;
                color: string;
                size: string;
                quantity: number;
              },
              i: Key
            ) => {
              const itemKey =
                cartItem.cartItemId ||
                `${cartItem.id}::${cartItem.size || ""}::${cartItem.color || ""}`;
              return (
                <div
                  key={itemKey || i}
                  className="flex relative items-center pb-3 gap-5 my-3 border-b-2 border-b-[#0000000f]"
                >
                  <div>
                    <img
                      className="w-[120px] rounded-[20px]"
                      src={cartItem.image}
                      alt={cartItem.title}
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold"> {cartItem.title} </h3>
                    <h5>
                      {" "}
                      <span className="font-bold">الحجم</span>: {cartItem.size}{" "}
                    </h5>
                    <h5>
                      {" "}
                      <span className="font-bold">اللون</span>: {cartItem.color}{" "}
                    </h5>
                    <div className="flex items-center">
                      <h4 className="text-xl font-bold my-3"> {cartItem.price} </h4>
                      <img src={riyal} className="w-6" alt="riyal" />
                    </div>
                  </div>
                  <div className="bg-primary absolute left-3 bottom-3  flex-[25%] justify-center flex py-3 px-5 items-center rounded-lg gap-5">
                    <FaPlus onClick={() => dispatch(incres(itemKey))} className="cursor-pointer" />
                    <span>{cartItem.quantity}</span>
                    <FaRegWindowMinimize className="-mt-3 cursor-pointer" onClick={() => dispatch(decres(itemKey))} />
                  </div>
                  <FaTrashCan onClick={() => dispatch(removeItem(itemKey))} className="absolute left-3 top-3 text-[#FF3333] cursor-pointer" />
                </div>
              );
            }
          )}
        </div>
        <div className=" border p-5 flex-[40%] rounded-[20px] border-[#0000000f]">
          <h2 className="text-2xl lg:text-3xl font-bold my-5"> ملخص الطلب </h2>
         
          <hr className="container border border-[#0000000f] my-3 " />

          <h3 className="flex items-center justify-between">
            <span className="text-gray-500 text-xl"> الإجمالي </span>
            <span className="flex items-center text-xl font-bold">
              {" "}
              {Number(cart.totalPrice || 0).toFixed(2)} <img src={riyal} className="w-6" alt="riyal" />
            </span>
          </h3>
          <Link
            to="/checkout"
            className="bg-black block text-center w-full transition-all duration-300 hover:bg-gray-800 text-white font-bold px-5 py-3 mt-5 rounded-lg"
          >
            الانتقال إلى الدفع
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Cart;
