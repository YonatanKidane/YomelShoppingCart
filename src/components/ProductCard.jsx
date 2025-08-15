import React from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";

const ProductCard = ({ product: { id, title, description, price, image } }) => {
  const dispatch = useDispatch();

  const handleAdd = () => {
    dispatch(addToCart({ id, title, price, image }));
  };

  return (
    <div className="border p-4 rounded shadow-md flex flex-col gap-2">
      <img
        src={image}
        alt={title}
        className="h-40 w-full object-cover rounded"
      />

      <h2 className="text-xl font-bold">{title}</h2>
      <p className="text-gray-700">{description}</p>
      <p className="font-semibold">${price.toFixed(2)}</p>

      <button
        className="mt-auto bg-blue-500 text-white px-4 py-2 rounded"
        onClick={handleAdd}
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
