import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  products: [
    {
      id: 1,
      title: "Wireless Mouse",
      description:
        "TLogitech M220 Silent Wireless Mouse, 2.4 GHz with USB Receiver, 1000 DPI Optical Tracking, 18-Month Battery, Ambidextrous, Compatible with PC, Mac, Laptop - Pink.",
      price: 19.99,
      image: "/images/wireless-mouse.jpg",
    },
    {
      id: 2,
      title: "Running Shoe",
      description:
        "THIS MEN'S SHOE IS FOR: The Glycerin 21 is perfect for runners seeking super-soft cushioning for supreme comfort. The plush internal fit and soft, stable transitions keep runners surrounded by super-softness. ",
      price: 29.99,
      image: "/images/running-shoe.jpg",
    },
    {
      id: 3,
      title: "Sunglasses",
      description:
        "KALIYADI Polarized Sunglasses for Men, Lightweight Sun Glasses with UV Protection for Driving Fishing Golf.",
      price: 39.99,
      image: "/images/sunglass.jpg",
    },
    {
      id: 4,
      title: "Smart Watch",
      description:
        "Smart Watch, Fitness Tracker with Heart Rate Monitor, Blood Oxygen, Sleep Tracking, 1.5 Inch Touchscreen Smartwatch for Android iOS Swimming Waterproof Pedometer Step Calories Tracker for Women Men.",
      price: 49.99,
      image: "/images/smart-watch.jpg",
    },
  ],
};

const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    addProduct: (state, action) => {
      state.products.push(action.payload);
    },
  },
});

export const { addProduct } = productSlice.actions;
export default productSlice.reducer;
