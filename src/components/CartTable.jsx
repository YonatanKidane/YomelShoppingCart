import React from "react";
import { useSelector } from "react-redux";

const Cart = () => {
  const cartItems = useSelector((state) => state.cart.items);
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-4 text-emerald-700">🛒 Your Cart</h2>
      <div className="overflow-x-auto rounded-lg shadow-lg">
        <table className="min-w-full border border-gray-300 bg-white">
          <thead className="bg-gradient-to-r from-teal-500 to-emerald-500 text-white">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-semibold">#</th>
              <th className="px-4 py-3 text-left text-sm font-semibold">
                Title
              </th>
              <th className="px-4 py-3 text-left text-sm font-semibold">
                Price
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {cartItems.map((item, idx) => (
              <tr
                key={idx}
                className="hover:bg-teal-50 transition duration-200"
              >
                <td className="px-4 py-2 text-center text-gray-700">
                  {idx + 1}
                </td>
                <td className="px-4 py-2 text-gray-800">{item.title}</td>
                <td className="px-4 py-2 text-emerald-600 font-medium">
                  ${item.price.toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="bg-gray-100 font-bold">
              <td colSpan="2" className="px-4 py-3 text-right text-gray-700">
                Total:
              </td>
              <td className="px-4 py-3 text-teal-700">${total.toFixed(2)}</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
};

export default Cart;
