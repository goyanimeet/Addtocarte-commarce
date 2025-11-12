// import React, { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";

// import {
//   addToCart,
//   removeFromCart,
//   incrementQty,
//   decrementQty,
//   updateQty,
//   clearCart,
// } from "../redux/cartSlice";
// import { RiDeleteBin5Fill, RiShoppingCart2Line } from "react-icons/ri";
// import { SnackbarProvider, useSnackbar } from "notistack";
// import { motion, AnimatePresence } from "framer-motion";

// import { RiSearchLine } from "react-icons/ri";
// const ProductPage = () => {
//   const [products, setProducts] = useState([]);
//   const [cartOpen, setCartOpen] = useState(false);
//   const [search, setSearch] = useState("");
//   const [sortOrder, setSortOrder] = useState("asc");
//   console.log(motion);

//   const cartItems = useSelector((state) => state.cart.cartItems);
//   const dispatch = useDispatch();
//   const { enqueueSnackbar } = useSnackbar();

//   // Fetch products
//   useEffect(() => {
//     fetch("https://fakestoreapi.com/products")
//       .then((res) => res.json())
//       .then((data) => setProducts(data))
//       .catch((err) => console.error(err));
//   }, []);

//   // Add to cart
//   const handleAdd = (product) => {
//     dispatch(addToCart(product));
//     enqueueSnackbar(`${product.title} added to cart`, { variant: "success" });
//   };

//   // Update qty
//   const handleUpdate = (id, value) => {
//     const quantity = parseInt(value);
//     if (!isNaN(quantity) && quantity > 0) {
//       dispatch(updateQty({ id, quantity }));
//       enqueueSnackbar("Quantity updated", { variant: "info" });
//     }
//   };

//   // Total price
//   const totalPrice = cartItems.reduce(
//     (total, item) => total + item.price * item.quantity,
//     0
//   );

//   // Search + Sort products
//   const filteredProducts = products
//     .filter((p) => p.title.toLowerCase().includes(search.toLowerCase().trim()))
//     .sort((a, b) =>
//       sortOrder === "asc"
//         ? a.title.localeCompare(b.title)
//         : b.title.localeCompare(a.title)
//     );

//   return (
//     <div className="p-4 md:p-8 container mx-auto">
//       {/* Header */}
//       <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
//         <h1 className="text-3xl font-bold">Products</h1>

//         <div className="flex flex-col sm:flex-row gap-3 items-center">
//           <div className="relative w-64">
//             <input
//               type="text"
//               placeholder="Search"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               className="px-4 py-2 border rounded-lg w-full outline-none focus:ring focus:ring-blue-200 pr-10"
//             />
//             <RiSearchLine className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg" />
//           </div>
//           <select
//             value={sortOrder}
//             onChange={(e) => setSortOrder(e.target.value)}
//             className="px-4 py-2 border rounded-lg cursor-pointer outline-none "
//           >
//             <option value="asc">Asc</option>
//             <option value="desc">Desc</option>
//           </select>
//           <button
//             onClick={() => setCartOpen(!cartOpen)}
//             className="relative flex items-center text-xl bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
//           >
//             <RiShoppingCart2Line className="mr-2" />
//             Cart ({cartItems.length})
//           </button>
//         </div>
//       </div>

//       {/* Product Grid */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//         {filteredProducts.length > 0 ? (
//           filteredProducts.map((product) => (
//             <motion.div
//               key={product.id}
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               className="border p-4 rounded-xl shadow-sm hover:shadow-lg transition flex flex-col"
//             >
//               <div className="h-40 flex justify-center items-center">
//                 <img
//                   src={product.image}
//                   alt={product.title}
//                   className="h-full object-contain"
//                 />
//               </div>
//               <h2 className="text-md font-semibold mt-3 line-clamp-2">
//                 {product.title}
//               </h2>
//               <p className="text-gray-600 font-medium mt-1">${product.price}</p>
//               <button
//                 onClick={() => handleAdd(product)}
//                 className="mt-auto py-2 px-4 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition"
//               >
//                 Add to Cart
//               </button>
//             </motion.div>
//           ))
//         ) : (
//           <p className="text-center text-gray-500 col-span-full">
//             No products found
//           </p>
//         )}
//       </div>

//       {/* Cart Drawer */}
//       <AnimatePresence>
//         {cartOpen && (
//           <motion.div
//             initial={{ x: "100%" }}
//             animate={{ x: 0 }}
//             exit={{ x: "100%" }}
//             transition={{ type: "spring", stiffness: 300, damping: 30 }}
//             className="fixed top-0 right-0 h-full w-full sm:w-96 bg-white shadow-xl z-50"
//           >
//             {/* Header */}
//             <div className="flex justify-between items-center p-4 border-b">
//               <h2 className="text-2xl font-bold">Cart</h2>
//               <button
//                 onClick={() => setCartOpen(false)}
//                 className="text-red-500 text-2xl font-bold"
//               >
//                 &times;
//               </button>
//             </div>

//             {/* Cart Content */}
//             <div className="p-4 overflow-y-auto h-[calc(100%-120px)]">
//               {cartItems.length === 0 && (
//                 <p className="text-gray-500 text-center py-10">
//                   🛒 Your cart is empty
//                 </p>
//               )}

//               {cartItems.map((item) => (
//                 <motion.div
//                   key={item.id}
//                   initial={{ opacity: 0, y: 20 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ duration: 0.3 }}
//                   className="flex items-center justify-between border-b border-gray-300 py-4 gap-4"
//                 >
//                   <img
//                     src={item.image}
//                     alt={item.title}
//                     className="w-16 h-16 object-contain rounded-full bg-white"
//                   />
//                   <div className="flex-1 min-w-0">
//                     <h3 className="font-semibold text-sm truncate">
//                       {item.title}
//                     </h3>
//                     <p className="text-gray-600 text-sm">${item.price}</p>
//                     <div className="flex items-center gap-2 mt-2">
//                       <button
//                         className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
//                         onClick={() => dispatch(decrementQty(item.id))}
//                       >
//                         -
//                       </button>
//                       <input
//                         type="number"
//                         min="1"
//                         value={item.quantity}
//                         onChange={(e) => handleUpdate(item.id, e.target.value)}
//                         className="w-12 text-center border rounded"
//                       />
//                       <button
//                         className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
//                         onClick={() => dispatch(incrementQty(item.id))}
//                       >
//                         +
//                       </button>
//                     </div>
//                   </div>
//                   <RiDeleteBin5Fill
//                     className="text-red-600 text-2xl cursor-pointer hover:scale-110 transition ml-2"
//                     onClick={() => {
//                       dispatch(removeFromCart(item.id));
//                       enqueueSnackbar(`${item.title} removed from cart`, {
//                         variant: "error",
//                       });
//                     }}
//                   />
//                 </motion.div>
//               ))}

//               {/* Total Section */}
//               {cartItems.length > 0 && (
//                 <motion.div
//                   initial={{ opacity: 0 }}
//                   animate={{ opacity: 1 }}
//                   transition={{ delay: 0.2 }}
//                   className="mt-6"
//                 >
//                   <div className="flex justify-between items-center p-4 border rounded bg-gray-100 mb-3">
//                     <span className="font-bold text-lg">Total:</span>
//                     <span className="font-semibold text-lg">
//                       ${totalPrice.toFixed(2)}
//                     </span>
//                   </div>
//                   <button
//                     className="w-full py-2 px-4 bg-red-500 text-white rounded hover:bg-red-600 transition"
//                     onClick={() => {
//                       dispatch(clearCart());
//                       enqueueSnackbar("Cart cleared", { variant: "warning" });
//                     }}
//                   >
//                     Clear Cart
//                   </button>
//                 </motion.div>
//               )}
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// };

// // Wrap with SnackbarProvider
// const ProductPageWithSnackbar = () => (
//   <SnackbarProvider maxSnack={3}>
//     <ProductPage />
//   </SnackbarProvider>
// );

// export default ProductPageWithSnackbar;

//  simply
import React, { useEffect, useState, useTransition } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addToCart,
  removeFromCart,
  incrementQty,
  decrementQty,
  updateQty,
  clearCart,
} from "../redux/cartSlice";
import {
  RiDeleteBin5Fill,
  RiShoppingCart2Line,
  RiSearchLine,
} from "react-icons/ri";
import { SnackbarProvider, useSnackbar } from "notistack";
import { motion, AnimatePresence } from "framer-motion";
import Loader from "../ui/Loader";

const ProductPage = () => {
  const [products, setProducts] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [search, setSearch] = useState("");
  // changed default to explicit sort key
  const [sortOrder, setSortOrder] = useState("title-asc");
  const [isPending, startTransition] = useTransition();

  // Price filter
  const [priceRange, setPriceRange] = useState({ min: 0, max: 1000 });

  const cartItems = useSelector((state) => state.cart.cartItems);
  const dispatch = useDispatch();
  const { enqueueSnackbar } = useSnackbar();
  console.log(motion);

  // Fetch products — fetch async, then mark setProducts as a transition
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("https://fakestoreapi.com/products");
        const data = await res.json();
        // mark the state update as a transition
        startTransition(() => {
          setProducts(data);
        });
      } catch (err) {
        console.error(err);
      }
    };

    fetchProducts();
  }, [startTransition]);

  // Add to cart
  const handleAdd = (product) => {
    dispatch(addToCart(product));
    enqueueSnackbar(`${product.title} added to cart`, { variant: "success" });
  };

  // Update qty
  const handleUpdate = (id, value) => {
    const quantity = parseInt(value);
    if (!isNaN(quantity) && quantity > 0) {
      dispatch(updateQty({ id, quantity }));
      enqueueSnackbar("Quantity updated", { variant: "info" });
    }
  };

  // Total price
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Filter + Sort (copy array before sort)
  const filteredProducts = products
    .filter((p) => p.title.toLowerCase().includes(search.toLowerCase().trim()))
    .filter((p) => p.price >= priceRange.min && p.price <= priceRange.max)
    .slice()
    .sort((a, b) => {
      switch (sortOrder) {
        case "title-asc":
          return a.title.localeCompare(b.title);
        case "title-desc":
          return b.title.localeCompare(a.title);
        case "price-asc":
          return Number(a.price) - Number(b.price); // low -> high
        case "price-desc":
          return Number(b.price) - Number(a.price); // high -> low
        default:
          return 0;
      }
    });

  if (isPending) {
    return (
      <div className="flex justify-center items-center h-full w-full">
        <Loader />
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8  container mx-auto">
      {/* Header */}
      <div className="p-4 sm:p-6 md:p-8 lg:p-10 container mx-auto">
        <div className="flex flex-col flex-wrap md:flex-row justify-between items-center gap-4">
          <h1 className="text-2xl sm:text-3xl font-bold w-full md:w-auto">
            Products
          </h1>

          <div className="flex flex-col sm:flex-row flex-wrap gap-3 items-center justify-between w-full md:w-auto">
            {/* Search */}
            <div className="relative w-full sm:w-64 flex-shrink-0">
              <input
                type="text"
                placeholder="Search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="px-4 py-2 rounded-lg w-full border-1 border-blue-500 outline-none focus:ring focus:ring-blue-200 pr-10"
              />
              <RiSearchLine className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg" />
            </div>

            {/* Sort: now includes title & price options */}
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="px-4 py-2 rounded-lg border-1 border-blue-500 cursor-pointer outline-none w-full sm:w-auto flex-shrink-0"
            >
              <option value="title-asc">Name: A → Z</option>
              <option value="title-desc">Name: Z → A</option>
              <option value="price-asc">Price: Low → High</option>
              <option value="price-desc">Price: High → Low</option>
            </select>
          </div>

          {/* Price Range */}
          <div className="flex flex-wrap justify-start-safe px-2 w-full">
            <div className="flex flex-col items-start w-full sm:w-auto flex-shrink-0">
              <label className="text-sm font-medium text-gray-700 mb-1">
                Price Range: ${priceRange.min} - ${priceRange.max}
              </label>
              <div className="flex items-center gap-2 w-full sm:w-56">
                <input
                  type="range"
                  min="0"
                  max="1000"
                  value={priceRange.min}
                  onChange={(e) =>
                    setPriceRange((prev) => ({
                      ...prev,
                      min: Math.min(Number(e.target.value), prev.max - 1),
                    }))
                  }
                  className="w-full accent-blue-500 cursor-pointer"
                />
                <input
                  type="range"
                  min="0"
                  max="1000"
                  value={priceRange.max}
                  onChange={(e) =>
                    setPriceRange((prev) => ({
                      ...prev,
                      max: Math.max(Number(e.target.value), prev.min + 1),
                    }))
                  }
                  className="w-full accent-blue-500 cursor-pointer"
                />
              </div>
            </div>

            {/* Cart Button */}
            <button
              onClick={() => setCartOpen((prev) => !prev)}
              className="flex items-center ml-2 my-2 justify-center bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 w-full sm:w-auto flex-shrink-0"
            >
              <RiShoppingCart2Line className="mr-2" />
              Cart ({cartItems.length})
            </button>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 py-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="border p-4 rounded-xl shadow-sm hover:shadow-lg transition  flex flex-col"
            >
              <div className="h-40 flex justify-center items-center">
                <img
                  src={product.image}
                  alt={product.title}
                  className="h-full object-contain"
                />
              </div>
              <h2 className="text-md font-semibold mt-3 line-clamp-2">
                {product.title}
              </h2>
              <p className="text-gray-600 font-medium mt-1">${product.price}</p>
              <button
                onClick={() => handleAdd(product)}
                className="mt-auto py-2 px-4 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition"
              >
                Add to Cart
              </button>
            </motion.div>
          ))
        ) : (
          <p className="text-center text-gray-500 col-span-full">
            No products found
          </p>
        )}
      </div>

      {/* Cart Drawer */}
      <AnimatePresence>
        {cartOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed top-0 right-0 h-full w-full sm:w-96 bg-white shadow-xl z-50"
          >
            {/* Header */}
            <div className="flex justify-between items-center p-4 border-b">
              <h2 className="text-2xl font-bold">Cart</h2>
              <button
                onClick={() => setCartOpen(false)}
                className="text-red-500 text-2xl font-bold"
              >
                &times;
              </button>
            </div>

            {/* Cart Content */}
            <div className="p-4 overflow-y-auto h-[calc(100%-120px)]">
              {cartItems.length === 0 && (
                <p className="text-gray-500 text-center py-10">
                  {" "}
                  🛒 Your cart is empty
                </p>
              )}

              {cartItems.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex items-center justify-between border-b border-gray-300 py-4 gap-4"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-16 h-16 object-contain rounded-full bg-white"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-sm truncate">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 text-sm">${item.price}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                        onClick={() => dispatch(decrementQty(item.id))}
                      >
                        -
                      </button>
                      <input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) => handleUpdate(item.id, e.target.value)}
                        className="w-12 text-center border rounded"
                      />
                      <button
                        className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                        onClick={() => dispatch(incrementQty(item.id))}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <RiDeleteBin5Fill
                    className="text-red-600 text-2xl cursor-pointer hover:scale-110 transition ml-2"
                    onClick={() => {
                      dispatch(removeFromCart(item.id));
                      enqueueSnackbar(`${item.title} removed from cart`, {
                        variant: "error",
                      });
                    }}
                  />
                </motion.div>
              ))}

              {/* Total Section */}
              {cartItems.length > 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="mt-6"
                >
                  <div className="flex justify-between items-center p-4 border rounded bg-gray-100 mb-3">
                    <span className="font-bold text-lg">Total:</span>
                    <span className="font-semibold text-lg">
                      ${totalPrice.toFixed(2)}
                    </span>
                  </div>
                  <button
                    className="w-full py-2 px-4 bg-red-500 text-white rounded hover:bg-red-600 transition"
                    onClick={() => {
                      dispatch(clearCart());
                      enqueueSnackbar("Cart cleared", { variant: "warning" });
                    }}
                  >
                    Clear Cart
                  </button>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Wrap with SnackbarProvider
const ProductPageWithSnackbar = () => (
  <SnackbarProvider maxSnack={3}>
    <ProductPage />
  </SnackbarProvider>
);

export default ProductPageWithSnackbar;
