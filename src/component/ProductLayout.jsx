// import React, { useEffect, useState } from "react";
// import { NavLink, Outlet } from "react-router-dom";

// /**
//  * ProductLayout:
//  * - fetches categories from FakeStoreAPI
//  * - renders category links + "All" link
//  * - renders Outlet where CategoryProducts (child route) shows products
//  */
// const ProductLayout = () => {
//   const [categories, setCategories] = useState([]);

//   useEffect(() => {
//     // FakeStore provides /products/categories endpoint
//     fetch("https://fakestoreapi.com/products/categories")
//       .then((res) => res.json())
//       .then(setCategories)
//       .catch((err) => console.error("Failed to fetch categories", err));
//   }, []);

//   const linkBase = "/products";

//   return (
//     <div className="container mx-auto p-6">
//       <div className="flex flex-col md:flex-row gap-6">
//         {/* sidebar / topbar of categories */}
//         <aside className="w-full md:w-64">
//           <div className="bg-white border rounded p-4 shadow-sm">
//             <h3 className="font-semibold mb-3">Categories</h3>

//             <nav className="flex flex-col gap-2">
//               <NavLink
//                 to={linkBase}
//                 end
//                 className={({ isActive }) =>
//                   `px-3 py-2 rounded ${isActive ? "bg-blue-500 text-white" : "hover:bg-gray-100"}`
//                 }
//               >
//                 All
//               </NavLink>

//               {categories.map((cat) => (
//                 <NavLink
//                   key={cat}
//                   to={`${linkBase}/${encodeURIComponent(cat)}`}
//                   className={({ isActive }) =>
//                     `px-3 py-2 rounded ${isActive ? "bg-blue-500 text-white" : "hover:bg-gray-100"}`
//                   }
//                 >
//                   {cat}
//                 </NavLink>
//               ))}
//             </nav>
//           </div>
//         </aside>

//         {/* main area where product list for selected category will render */}
//         <main className="flex-1">
//           <Outlet />
//         </main>
//       </div>
//     </div>
//   );
// };

// export default ProductLayout;
// 2
// import React, { useState } from "react";
// import { NavLink, Outlet } from "react-router-dom";
// import { useSelector, useDispatch } from "react-redux";
// import {
//   removeFromCart,
//   incrementQty,
//   decrementQty,
//   clearCart,
// } from "../redux/cartSlice";
// import { SnackbarProvider, useSnackbar } from "notistack";
// import { motion, AnimatePresence } from "framer-motion";
// import { RiShoppingCart2Line, RiDeleteBin5Fill } from "react-icons/ri";

// function InnerLayout() {
//   const cartItems = useSelector((state) => state.cart.cartItems);
//   const dispatch = useDispatch();
//   const { enqueueSnackbar } = useSnackbar();
//   const [cartOpen, setCartOpen] = useState(false);

//   const totalPrice = cartItems.reduce(
//     (sum, item) => sum + item.price * item.quantity,
//     0
//   );
//   console.log(motion);
//   return (
//     <div className="min-h-screen flex flex-col">
//       <header className="bg-white shadow px-4 py-3 flex items-center justify-between">
//         <div className="flex space-x-4">
//           <NavLink
//             to="/products"
//             end
//             className={({ isActive }) =>
//               `px-3 py-1 rounded ${
//                 isActive ? "bg-blue-500 text-white" : "hover:bg-gray-100"
//               }`
//             }
//           >
//             All
//           </NavLink>
//           <NavLink
//             to="/products/men's clothing"
//             className={({ isActive }) =>
//               `px-3 py-1 rounded ${
//                 isActive ? "bg-blue-500 text-white" : "hover:bg-gray-100"
//               }`
//             }
//           >
//             Men's
//           </NavLink>
//           <NavLink
//             to="/products/women's clothing"
//             className={({ isActive }) =>
//               `px-3 py-1 rounded ${
//                 isActive ? "bg-blue-500 text-white" : "hover:bg-gray-100"
//               }`
//             }
//           >
//             Women's
//           </NavLink>
//           <NavLink
//             to="/products/jewelery"
//             className={({ isActive }) =>
//               `px-3 py-1 rounded ${
//                 isActive ? "bg-blue-500 text-white" : "hover:bg-gray-100"
//               }`
//             }
//           >
//             Jewelery
//           </NavLink>
//           <NavLink
//             to="/products/electronics"
//             className={({ isActive }) =>
//               `px-3 py-1 rounded ${
//                 isActive ? "bg-blue-500 text-white" : "hover:bg-gray-100"
//               }`
//             }
//           >
//             Electronics
//           </NavLink>
//         </div>

//         <button
//           className="relative"
//           onClick={() => setCartOpen((prev) => !prev)}
//         >
//           <RiShoppingCart2Line size={24} />
//           {cartItems.length > 0 && (
//             <span className="absolute -top-1 -right-1 bg-red-600 text-white rounded-full text-xs px-1">
//               {cartItems.length}
//             </span>
//           )}
//         </button>
//       </header>

//       <main className="flex-1 p-4">
//         <Outlet />
//       </main>

//       {/* Cart Drawer */}
//       <AnimatePresence>
//         {cartOpen && (
//           <motion.div
//             initial={{ x: "100%" }}
//             animate={{ x: 0 }}
//             exit={{ x: "100%" }}
//             transition={{ type: "spring", stiffness: 300, damping: 30 }}
//             className="fixed top-0 right-0 h-full w-full sm:w-80 bg-white shadow-lg z-50 flex flex-col"
//           >
//             {/* Header */}
//             <div className="p-4 border-b flex justify-between items-center">
//               <h2 className="text-lg font-semibold">Cart</h2>
//               <button onClick={() => setCartOpen(false)} className="text-xl">
//                 ×
//               </button>
//             </div>

//             {/* Items list (scrollable vertically) */}
//             <div className="flex-1 overflow-y-auto px-4 py-2 space-y-4">
//               {cartItems.length === 0 ? (
//                 <p className="text-gray-500">Your cart is empty</p>
//               ) : (
//                 cartItems.map((item) => (
//                   <motion.div
//                     key={item.id}
//                     initial={{ opacity: 0, y: 20 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     exit={{ opacity: 0, y: 20 }}
//                     className="flex items-start gap-3"
//                   >
//                     <img
//                       src={item.image}
//                       alt={item.title}
//                       className="w-16 h-16 object-contain flex-shrink-0"
//                     />

//                     <div className="flex-1 min-w-0">
//                       <h3 className="text-sm font-semibold truncate">
//                         {item.title}
//                       </h3>
//                       <p className="text-gray-700">${item.price.toFixed(2)}</p>
//                       <div className="flex items-center gap-2 mt-2">
//                         <button
//                           className="px-2 py-1 bg-gray-200 rounded"
//                           onClick={() => dispatch(decrementQty(item.id))}
//                         >
//                           –
//                         </button>
//                         <span className="px-1">{item.quantity}</span>
//                         <button
//                           className="px-2 py-1 bg-gray-200 rounded"
//                           onClick={() => dispatch(incrementQty(item.id))}
//                         >
//                           +
//                         </button>
//                       </div>
//                     </div>

//                     <button
//                       className="text-red-600 hover:text-red-800 flex-shrink-0"
//                       onClick={() => {
//                         dispatch(removeFromCart(item.id));
//                         enqueueSnackbar(`${item.title} removed from cart`, {
//                           variant: "error",
//                         });
//                       }}
//                       aria-label="Remove item"
//                     >
//                       <RiDeleteBin5Fill size={20} />
//                     </button>
//                   </motion.div>
//                 ))
//               )}
//             </div>

//             {/* Footer: total and clear / checkout */}
//             {cartItems.length > 0 && (
//               <div className="border-t p-4">
//                 <div className="mb-4 flex justify-between font-semibold">
//                   <span>Total:</span>
//                   <span>${totalPrice.toFixed(2)}</span>
//                 </div>
//                 <button
//                   className="w-full py-2 bg-red-500 text-white rounded hover:bg-red-600 mb-2"
//                   onClick={() => {
//                     dispatch(clearCart());
//                     enqueueSnackbar("Cart cleared", { variant: "warning" });
//                   }}
//                 >
//                   Clear Cart
//                 </button>
//                 <button className="w-full py-2 bg-green-500 text-white rounded hover:bg-green-600">
//                   Checkout
//                 </button>
//               </div>
//             )}
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }

// export default function ProductLayoutWithSnackbar() {
//   return (
//     <SnackbarProvider maxSnack={3}>
//       <InnerLayout />
//     </SnackbarProvider>
//   );
// }


import React, { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import {
  removeFromCart,
  incrementQty,
  decrementQty,
  clearCart,
} from "../redux/cartSlice";
import { SnackbarProvider, useSnackbar } from "notistack";
import { motion, AnimatePresence } from "framer-motion";
import { RiShoppingCart2Line, RiDeleteBin5Fill } from "react-icons/ri";

function InnerLayout() {
  const cartItems = useSelector((state) => state.cart.cartItems);
  const dispatch = useDispatch();
  const { enqueueSnackbar } = useSnackbar();
  const [cartOpen, setCartOpen] = useState(false);

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

console.log(motion)
  return (
  <div  className="m-auto container">
    <div  className="min-h-screen flex flex-col">
      <header className="bg-white shadow px-4 py-3 flex items-center justify-between">
        <div className="w-[100%] flex justify-center">
          <nav className="flex flex-wrap  gap-2">
          <NavLink
            to="/products"
            end
            className={({ isActive }) =>
              `px-3 py-1 rounded ${
                isActive ? "bg-blue-500 text-white rounded-4xl font-medium" : ""
              }`
            }
          >
            All
          </NavLink>
          <NavLink
            to="/products/men's clothing"
            className={({ isActive }) =>
              `px-3 py-1 rounded ${
                isActive ? "bg-blue-500 text-white  rounded-4xl font-medium" : ""
              }`
            }
          >
            Men's
          </NavLink>
          <NavLink
            to="/products/women's clothing"
            className={({ isActive }) =>
              `px-3 py-1 rounded ${
                isActive ? "bg-blue-500 text-white  rounded-4xl font-medium" : ""
              }`
            }
          >
            Women's
          </NavLink>
          <NavLink
            to="/products/jewelery"
            className={({ isActive }) =>
              `px-3 py-1 rounded ${
                isActive ? "bg-blue-500 text-white  rounded-4xl font-medium" : ""
              }`
            }
          >
            Jewelery
          </NavLink>
          <NavLink
            to="/products/electronics"
            className={({ isActive }) =>
              `px-3 py-1 rounded ${
                isActive ? "bg-blue-500 text-white  rounded-4xl font-medium" : " "
              }`
            }
          >
            Electronics
          </NavLink>
        </nav>
        </div>

        <button
          className="relative ml-2"
          onClick={() => setCartOpen((prev) => !prev)}
        >
         
          <RiShoppingCart2Line color="blue" size={24}  className="cursor-pointer"/>
          {cartItems.length > 0 && (
            <span className="absolute -top-1 -right-1 bg-black text-white rounded-full text-xs px-1">
              {cartItems.length}
            </span>
          )}
        </button>
      </header>

      <main className="flex-1 p-4">
        <Outlet />
      </main>

      {/* Cart Drawer */}
      <AnimatePresence>
        {cartOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 ,opacity:1,scale:1}}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 40 ,duration:2}}
            className="fixed inset-y-0 right-0 bg-white shadow-lg z-50 flex flex-col w-full sm:max-w-sm md:max-w-md"
          >
            {/* Header */}
            <div className="p-4 border-b flex justify-between items-center">
              <h2 className="text-lg font-semibold">Cart</h2>
              <button
                onClick={() => setCartOpen(false)}
                className="text-xl"
              >
                ×
              </button>
            </div>

            {/* Items list */}
            <div className="flex-1 overflow-x-hidden overflow-y-auto px-4 py-2 space-y-4">
              {cartItems.length === 0 ? (
                <p className="text-gray-500">Your cart is empty</p>
              ) : (
                cartItems.map((item) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="flex items-start gap-3"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-16 h-16 object-contain flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-semibold truncate">
                        {item.title}
                      </h3>
                      <p className="text-gray-700">
                        ${item.price.toFixed(2)}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          className="px-2 py-1 bg-gray-200 rounded"
                          onClick={() => dispatch(decrementQty(item.id))}
                        >
                          –
                        </button>
                        <span className="px-1">{item.quantity}</span>
                        <button
                          className="px-2 py-1 bg-gray-200 rounded"
                          onClick={() => dispatch(incrementQty(item.id))}
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <button
                      className="text-red-600 hover:text-red-800 flex-shrink-0"
                      onClick={() => {
                        dispatch(removeFromCart(item.id));
                        enqueueSnackbar(`${item.title} removed from cart`, {
                          variant: "error",
                        });
                      }}
                      aria-label="Remove item"
                    >
                      <RiDeleteBin5Fill size={20} />
                    </button>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer */}
            {cartItems.length > 0 && (
              <div className="border-t p-4">
                <div className="mb-4 flex justify-between font-semibold">
                  <span>Total:</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
                <button
                  className="w-full py-2 bg-blue-500 text-white rounded hover:bg-blue-600 mb-2"
                  onClick={() => {
                    dispatch(clearCart());
                    enqueueSnackbar("Cart cleared", { variant: "warning" });
                  }}
                >
                  Clear Cart
                </button>
              
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
    </div>
  );
}

export default function ProductLayoutWithSnackbar() {
  return (
    <SnackbarProvider maxSnack={3}>
      <InnerLayout />
    </SnackbarProvider>
  );
}
