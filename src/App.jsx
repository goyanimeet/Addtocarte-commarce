import React, { useTransition, useEffect } from "react";
import { Provider } from "react-redux";
import { store } from "./redux/store";
import ProductPageWithSnackbar from "./component/ProductPage";
import { Route, Routes } from "react-router";
import HomePage from "./component/HomePage";
import AboutPage from "./component/AboutPage";
import ContactPage from "./component/ContactPage";
import Header from "./component/Header";
import Footer from "./component/Footer";
import Loader from "./ui/Loader";
import SmoothFollower from "./component/SmoothFollower";
import ScrollToTop from "react-scroll-to-top";
import ProductLayout from "./component/ProductLayout";
import CategoryProducts from "./component/CategoryProducts";


// import Header from "./component/Header";
function App() {
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    startTransition(() => {});
  }, []);

  if (isPending) {
    return (
      <div className="flex justify-center items-center h-full w-full">
        <Loader />
      </div>
    );
  }
  return (
   
    <Provider store={store}>
      <SmoothFollower></SmoothFollower>
     
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Header />
              <HomePage />
              <AboutPage />
              <Footer />
            </>
          }
        />
        <Route
          path="/about"
          element={
            <>
              <Header />
              <AboutPage />
            </>
          }
        />
        {/* <Route
          path="/products"
          element={
            <>
              <Header />
              <ProductPageWithSnackbar />
              <Footer />
            </>
          }
        /> */}
   
   <Route path="products" element={<><Header/><ProductLayout /></>}>
          {/* index route: /products -> all products */}
          <Route index element={<CategoryProducts />} />
          {/* category route: /products/:category */}
          <Route path=":category" element={<CategoryProducts />} />
        </Route>
        <Route
          path="/contact"
          element={
            <>
              <Header />
              <ContactPage />
              <Footer />
            </>
          }
        />
      </Routes>
      <ScrollToTop
        smooth
        color="white"
        className="!rounded-full flex items-center justify-center !font-bold !bg-blue-500  outline-1 outline-offset-2 outline-blue-500 animate-bounce z-20"
      ></ScrollToTop>
    </Provider>
  );
}

export default App;
