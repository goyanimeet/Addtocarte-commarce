import React from "react";
import aboutimg from "../assets/images/brands/ecom2.gif";
import DotGrid from "./dotgrid";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const AboutPage = () => {
  gsap.registerPlugin(ScrollTrigger);
  // useGSAP(() => {
  //   let tl = new gsap.timeline();
  //   tl.from(".aboutimg", {
  //     y: -300,
  //     duration: 2,
  //     opacity: 0,
  //   });
  //   tl.to(".aboutimg", {
  //     opacity: 1,
  //     y: 0,
  //     duration: 4,
  //     scrollTrigger: {
  //       trigger: ".aboutimg",
  //       start: "top 0%",
  //       end: "top 100%",
  //     },
  //     stagger: true,
  //     yoyo: true,
  //   });
  // });

  useGSAP(() => {
    let tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".aboutimg",
        start: "top 50%",
        end: "top 100%",
      },
    });

    tl.from(".aboutimg", {
      y: -300,
      opacity: 0,
      duration: 2,
    }).to(".aboutimg", {
      y: 0,
      opacity: 1,
      duration: 4,
      repeat: 1, // repeat once (forward + backward)
      yoyo: -1,
      stagger: 0.2, // e.g. delay between multiple .aboutimg elements
    });
  });

  return (
    <>
      <section className="py-16 bg-gray-50 relative">
        <div className=" absolute top-0 w-full h-full">
          <DotGrid
            dotSize={1}
            gap={10}
            baseColor="#5227FF"
            activeColor="#5227FF"
            proximity={120}
            shockRadius={150}
            shockStrength={5}
            resistance={150}
            returnDuration={1.5}
            className="max-md:hidden"
          />
        </div>
        <div className="container mx-auto px-4 lg:px-8 flex flex-col-reverse lg:flex-row items-center gap-12 ">
          {/* Left Side: Text Content */}

          <div className=" w-full overflow-hidden lg:w-1/2 flex justify-center max-md:order-1 z-1">
            <img
              src={aboutimg}
              alt="About us"
              className="w-3/4 aboutimg max-w-md rounded-b-full object-cover rounded-lg shadow-lg"
            />
          </div>
          {/* Right Side: Image */}
          <div className="w-full lg:w-1/2 text-center lg:text-left space-y-6">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-800 m-0 py-3">
              Who We Are
            </h1>

            <p className="text-xl m-0 py-3 max-sm:text-sm">
              Welcome to MyE-Store! We’re committed to bringing you high-quality
              products that fit your lifestyle. Our passion is delivering
              exceptional value, sourced from trusted brands, right to your
              doorstep.
            </p>

            <button className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition">
              Learn More
            </button>
          </div>
        </div>

        {/* Optional Feature Highlights */}
        <div className="py-8 container mx-auto px-4 lg:px-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {[
            {
              title: "Quality Products",
              desc: "Handpicked items you can trust.",
            },
            { title: "Fast Shipping", desc: "Get it delivered swiftly." },
            {
              title: "Reliable Support",
              desc: "We’re here whenever you need us.",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="cards bg-white p-6 group rounded-lg shadow-sm  text-center hover:bg-blue-500 hover:text-white z-1"
            >
              <h3 className="text-xl font-semibold py-1">{item.title}</h3>
              <p className="text-gray-600 group-hover:text-white">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default AboutPage;
