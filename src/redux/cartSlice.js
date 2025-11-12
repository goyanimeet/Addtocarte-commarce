// src/redux/cartSlice.js
// import { createSlice } from "@reduxjs/toolkit";

// const initialState = {
//   cartItems: [], // { id, name, price, quantity }
// };

// const cartSlice = createSlice({
//   name: "cart",
//   initialState,
//   reducers: {
//     addToCart: (state, action) => {
//       const itemIndex = state.cartItems.findIndex(item => item.id === action.payload.id);
//       if (itemIndex >= 0) {
//         state.cartItems[itemIndex].quantity += 1; // increment if already in cart
//       } else {
//         state.cartItems.push({ ...action.payload, quantity: 1 });
//       }
//     },
//     removeFromCart: (state, action) => {
//       state.cartItems = state.cartItems.filter(item => item.id !== action.payload);
//     },
//     incrementQty: (state, action) => {
//       const item = state.cartItems.find(item => item.id === action.payload);
//       if (item) item.quantity += 1;
//     },
//     decrementQty: (state, action) => {
//       const item = state.cartItems.find(item => item.id === action.payload);
//       if (item && item.quantity > 1) item.quantity -= 1;
//     },
//     clearCart: (state) => {
//       state.cartItems = [];
//     }
//   },
// });

// export const { addToCart, removeFromCart, incrementQty, decrementQty, clearCart } = cartSlice.actions;

// export default cartSlice.reducer;




// src/redux/cartSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cartItems: [], // { id, title, price, quantity }
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const itemIndex = state.cartItems.findIndex(item => item.id === action.payload.id);
      if (itemIndex >= 0) {
        state.cartItems[itemIndex].quantity += 1;
      } else {
        state.cartItems.push({ ...action.payload, quantity: 1 });
      }
    },
    removeFromCart: (state, action) => {
      state.cartItems = state.cartItems.filter(item => item.id !== action.payload);
    },
    incrementQty: (state, action) => {  
      const item = state.cartItems.find(item => item.id === action.payload);
      if (item) item.quantity += 1;
    },
    decrementQty: (state, action) => {
      const item = state.cartItems.find(item => item.id === action.payload);
      if (item && item.quantity > 1) item.quantity -= 1;
    },
    updateQty: (state, action) => {
      const { id, quantity } = action.payload;
      const item = state.cartItems.find(item => item.id === id);
      if (item && quantity > 0) item.quantity = quantity;
    },
    clearCart: (state) => {
      state.cartItems = [];
    }
  },
});

export const { addToCart, removeFromCart, incrementQty, decrementQty, updateQty, clearCart } = cartSlice.actions;

export default cartSlice.reducer;
