// import heorimg from "../assets/images/ecom3.gif";
// import { NavLink } from "react-router";

// const HomePage = () => {
//   return (
//     <>
//       <section className="flex flex-col-reverse md:flex-row items-center justify-between  px-4 py-12 md:py-24 container mx-auto">
//         {/* Left Side: Text Content */}
//         <div className="w-full md:w-1/2 text-center md:text-left space-y-6">
//           <h1 className="text-4xl sm:text-5xl text-blue-400 lg:text-6xl font-bold leading-tight m-0 py-2">
//             Welcome to <br />
//             E-Commerce
//           </h1>
//           <p className="text-lg sm:text-xl  text-black  m-0 py-4">
//             Discover amazing products tailored just for you. Lorem ipsum dolor
//             sit amet consectetur, adipisicing elit.
//           </p>
//           <NavLink
//             to={"/products"}
//             className="py-4 inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold  px-8 rounded-lg transition"
//           >
//             Shop Now
//           </NavLink>
//         </div>

//         {/* Right Side: Image */}
//         <div className="w-full md:w-1/2 mb-8 md:mb-0 flex justify-center">
//           <img
//             src={heorimg}
//             alt="E-commerce showcase"
//             className="w-auto h-auto max-w-md object-cover object-center"
//             loading="eager"
//           />
//         </div>
//       </section>
//     </>
//   );
// };

// export default HomePage;

import React from "react";
import heorimg from "../assets/images/ecom3.gif";
import { NavLink } from "react-router";
import LocomotiveScroll from 'locomotive-scroll';
import gsap from "gsap";
import { useGSAP } from "@gsap/react";


const HomePage = () => {
  
const scroll = new LocomotiveScroll();
console.log(scroll)

useGSAP(()=>{
   
  gsap.from('.heroimg',{
    x:100,
    opacity:0,
    duration:1,
  })


  gsap.from('.herosec1',{
    x:-100,
    opacity:0,
    duration:1,
  })

})
  return (
    <section  data-scroll data-scroll-speed="1" className="container mx-auto px-4 py-12 md:py-24 flex flex-col-reverse md:flex-row items-center justify-between overflow-hidden">
      {/* Left Side: Text Content */}

      <div  className="w-full herosec1 md:w-1/2 text-center md:text-left space-y-6">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-blue-400 py-2">
          Welcome to <br />
          E-store
        </h1>
        <p className="text-lg sm:text-xl lg:text-2xl text-black py-4 max-sm:text-sm">
          Discover amazing products tailored just for you. Lorem ipsum dolor sit
          amet consectetur, adipisicing elit.
        </p>
        <NavLink
          to="/products"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition px-8 py-4  max-sm:text-sm max-sm:p-4"
        >
          Shop Now
        </NavLink>
      </div>

      {/* Right Side: Image */}
      <div  className="w-full  md:w-1/2 flex justify-center mb-8 md:mb-0">
        <img
          src={heorimg}
          alt="E-commerce showcase"
          className="w-full heroimg max-w-md md:max-w-lg lg:max-w-xl object-contain"
          loading="eager"
        />
      </div>
    </section>
  );
};

export default HomePage;
