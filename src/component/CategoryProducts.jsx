// import React, { useEffect, useState, useTransition } from "react";
// import { useParams } from "react-router-dom";
// import { motion } from "framer-motion";
// import Loader from "../ui/Loader";


// const CategoryProducts = () => {
//   const { category } = useParams(); // undefined for index /products
  
//   const [products, setProducts] = useState([]);
//   const [search, setSearch] = useState("");
//   const [sortOrder, setSortOrder] = useState("title-asc");
//   const [priceRange, setPriceRange] = useState({ min: 0, max: 1000 });
//   const [isPending, startTransition] = useTransition();

//   useEffect(() => {
//     const fetchProducts = async () => {
//       try {
//         // choose endpoint based on category param
//         const isAll = !category;
//         // decode if necessary
//         const decoded = category ? decodeURIComponent(category) : null;
//         const endpoint = isAll
//           ? "https://fakestoreapi.com/products"
//           : `https://fakestoreapi.com/products/category/${encodeURIComponent(decoded)}`;

//         const res = await fetch(endpoint);
//         const data = await res.json();

//         // set as transition so UI remains responsive
//         startTransition(() => {
//           setProducts(Array.isArray(data) ? data : []);
//         });
//       } catch (err) {
//         console.error("Failed to load products", err);
//       }
//     };

//     fetchProducts();
//   }, [category, startTransition]);

//   // reuse your filtering/sorting logic (defensive slice before sort)
//   const filteredProducts = products
//     .filter((p) =>
//       p.title.toLowerCase().includes(search.toLowerCase().trim())
//     )
//     .filter((p) => p.price >= priceRange.min && p.price <= priceRange.max)
//     .slice()
//     .sort((a, b) => {
//       switch (sortOrder) {
//         case "title-asc":
//           return a.title.localeCompare(b.title);
//         case "title-desc":
//           return b.title.localeCompare(a.title);
//         case "price-asc":
//           return Number(a.price) - Number(b.price);
//         case "price-desc":
//           return Number(b.price) - Number(a.price);
//         default:
//           return 0;
//       }
//     });

//   if (isPending) {
//     return (
//       <div className="flex justify-center items-center h-60">
//         <Loader />
//       </div>
//     );
//   }

//   return (
//     <div>
//       {/* controls row */}
//       <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-4">
//         <div className="flex items-center gap-3 w-full md:w-auto">
//           <input
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             placeholder="Search by title..."
//             className="px-4 py-2 border rounded w-full md:w-64"
//           />
//           <select
//             value={sortOrder}
//             onChange={(e) => setSortOrder(e.target.value)}
//             className="px-3 py-2 border rounded"
//           >
//             <option value="title-asc">Name: A → Z</option>
//             <option value="title-desc">Name: Z → A</option>
//             <option value="price-asc">Price: Low → High</option>
//             <option value="price-desc">Price: High → Low</option>
//           </select>
//         </div>

//         <div className="text-sm text-gray-600">
//           {category
//             ? `Category: ${decodeURIComponent(category)}`
//             : "All products"}
//         </div>
//       </div>

//       {/* grid */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//         {filteredProducts.length === 0 ? (
//           <div className="col-span-full text-center text-gray-500">
//             No products found
//           </div>
//         ) : (
//           filteredProducts.map((prod) => (
//             <motion.div
//               key={prod.id}
//               initial={{ opacity: 0, y: 12 }}
//               animate={{ opacity: 1, y: 0 }}
//               className="border p-4 rounded shadow-sm flex flex-col"
//             >
//               <div className="h-40 flex items-center justify-center">
//                 <img
//                   src={prod.image}
//                   alt={prod.title}
//                   className="h-full object-contain"
//                 />
//               </div>
//               <h3 className="mt-3 font-semibold text-sm line-clamp-2">
//                 {prod.title}
//               </h3>
//               <div className="mt-2 text-gray-700 font-medium">
//                 ${prod.price}
//               </div>
//               <div className="mt-auto">
//                 <button className="mt-4 w-full py-2 rounded bg-blue-500 text-white">
//                   View
//                 </button>
//               </div>
//             </motion.div>
//           ))
//         )}
//       </div>
//     </div>
//   );
// };

// export default CategoryProducts;


import React, { useEffect, useState, useTransition } from "react";
import { useParams } from "react-router-dom";
import {  motion } from "framer-motion";
import Loader from "../ui/Loader";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import { useSnackbar } from "notistack";



const CategoryProducts = () => {
  const { category } = useParams();
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("title-asc");
  const [priceRange] = useState({ min: 0, max: 1000 });
  const [isPending, startTransition] = useTransition();

  const dispatch = useDispatch();
  const { enqueueSnackbar } = useSnackbar();
  console.log(motion)
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const isAll = !category;
        const decoded = category ? decodeURIComponent(category) : null;
        const endpoint = isAll
          ? "https://fakestoreapi.com/products"
          : `https://fakestoreapi.com/products/category/${encodeURIComponent(decoded)}`;
        const res = await fetch(endpoint);
        const data = await res.json();
        startTransition(() => {
          setProducts(Array.isArray(data) ? data : []);
        });
      } catch (err) {
        console.error("Failed to load products", err);
      }
    };
    fetchProducts();
  }, [category, startTransition]);

  const filteredProducts = products
    .filter((p) =>
      p.title.toLowerCase().includes(search.toLowerCase().trim())
    )
    .filter((p) => p.price >= priceRange.min && p.price <= priceRange.max)
    .slice()
    .sort((a, b) => {
      switch (sortOrder) {
        case "title-asc":
          return a.title.localeCompare(b.title);
        case "title-desc":
          return b.title.localeCompare(a.title);
        case "price-asc":
          return Number(a.price) - Number(b.price);
        case "price-desc":
          return Number(b.price) - Number(a.price);
        default:
          return 0;
      }
    });

  if (isPending) {
    return (
      <div className="flex justify-center items-center h-60">
        <Loader />
      </div>
    );
  }

  return (
    <div>
      {/* controls row */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-4">
        <div className="flex items-center gap-3 w-full md:w-auto">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title..."
            className="px-4 outline-none py-2 border rounded w-full md:w-64"
          />
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="px-3 py-2 border rounded"
          >
            <option value="title-asc">Name: A → Z</option>
            <option value="title-desc">Name: Z → A</option>
            <option value="price-asc">Price: Low → High</option>
            <option value="price-desc">Price: High → Low</option>
          </select>
        </div>
        <div className="text-sm text-gray-600">
          {category
            ? `Category: ${decodeURIComponent(category)}`
            : "All products"}
        </div>
      </div>

      {/* grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredProducts.length === 0 ? (
          <div className="col-span-full text-center text-gray-500">
            No products found
          </div>
        ) : (
          filteredProducts.map((prod) => (
            <motion.div
              key={prod.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{
              
                scale:1.01,
                
              }}
            
              className="border p-4 rounded-xl shadow-sm flex flex-col"
            >
              <div className="h-40 flex items-center justify-center">
                <img
                  src={prod.image}
                  alt={prod.title}
                  className="h-full object-contain"
                />
              </div>
              <h3 className="mt-3 font-semibold text-sm line-clamp-2">
                {prod.title}
              </h3>
              <div className="mt-2 text-gray-700 font-medium">${prod.price}</div>
              <div className="mt-auto">
                <button
                  className="mt-4 w-full py-2 rounded bg-blue-500 text-white hover:bg-blue-600"
                  onClick={() => {
                    dispatch(addToCart(prod));
                    enqueueSnackbar(`${prod.title} added to cart`, {
                      variant: "success",
                    });
                  }}
                >
                  Add to Cart
                </button>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
};

export default CategoryProducts;
