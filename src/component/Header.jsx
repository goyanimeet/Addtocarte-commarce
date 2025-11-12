import React, { useState } from "react";
import { NavLink } from "react-router";
import { useAuth0 } from "@auth0/auth0-react";

import { Rotate as Hamburger } from "hamburger-react";

import { TfiUser } from "react-icons/tfi";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen((prev) => !prev);
  const { loginWithRedirect, user, isAuthenticated, logout } = useAuth0();
  gsap.registerPlugin(useGSAP);
  useGSAP(() => {
  
    gsap.from(".navlink", {
      x: 100,
      opacity: 0,
      duration: 1,
      direction:'right'
    });
    gsap.from(".logo", {
      x: -50,
      opacity: 0,
      duration: 1,
    });
  });
  return (
    <header className="bg-white shadow-md w-full  overflow-hidden">
      <div className="logo px-2 py-4 container mx-auto flex items-center justify-between">
        {/* Logo */}
        <NavLink to="/" className="text-2xl px-4 font-bold text-gray-800">
          E-Store
        </NavLink>

        {/* Desktop Navigation */}
        <nav className="navlink hidden lg:flex px-10 justify-between items-center">
          <div>
            <NavLink
              to="/"
              className="text-gray-600  font-medium px-3 py-2"
              style={({ isActive }) => ({
                color: isActive ? "white" : "black",
                fontWeight: isActive ? "bold" : "normal",
                backgroundColor: isActive ? "#3b82f6" : "",
                padding: "5px 10px",
                borderRadius: "20px",
              })}
            >
              Home
            </NavLink>
          </div>
          <NavLink
            to="/about"
            className="text-gray-600  font-medium px-3 py-2"
            style={({ isActive }) => ({
              color: isActive ? "white" : "black",
              fontWeight: isActive ? "bold" : "normal",
              backgroundColor: isActive ? "#3b82f6" : "",
              padding: "5px 10px",
              borderRadius: "20px",
            })}
          >
            About
          </NavLink>
          <NavLink
            to="/products"
            className="text-gray-600  font-medium px-3 py-2"
            style={({ isActive }) => ({
              color: isActive ? "white" : "black",
              fontWeight: isActive ? "bold" : "normal",
              backgroundColor: isActive ? "#3b82f6" : "",
              padding: "5px 10px",
              borderRadius: "20px",
            })}
          >
            Products
          </NavLink>
          <NavLink
            to="/contact"
            className="text-gray-600  font-medium px-3 py-2"
            style={({ isActive }) => ({
              color: isActive ? "white" : "black",
              fontWeight: isActive ? "bold" : "normal",
              backgroundColor: isActive ? "#3b82f6" : "",
              padding: "5px 10px",
              borderRadius: "20px",
            })}
          >
            Contact Us
          </NavLink>

          {isAuthenticated && (
            <p className=" text-sm px-3 py-2 hover:text-blue-500">
              {user.name}
            </p>
          )}

          {isAuthenticated ? (
            <button
              onClick={() =>
                logout({ logoutParams: { returnTo: window.location.origin } })
              }
              className="flex  items-center  shadow-2xl font-medium text-black px-3 py-2 rounded-3xl hover:bg-blue-500 hover:text-white"
            >
              <TfiUser className="mx-2" />
              Log Out
            </button>
          ) : (
            <button
              onClick={() => loginWithRedirect()}
              className="flex  items-center shadow-2xl font-medium text-black px-3 py-2 rounded-3xl hover:bg-blue-500 hover:text-white"
            >
              <TfiUser className="mx-2" />
              Log In
            </button>
          )}
        </nav>

        <div className="hidden max-lg:flex">
          <Hamburger toggled={isOpen} toggle={setIsOpen} className="p-4" />
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isOpen && (
        <nav className="lg:hidden bg-white absolute  container mx-auto w-[100%] text-center shadow-md border-t z-10 ">
          <div className="px-4 pt-2 pb-4 space-y-1">
            <NavLink
              to="/"
              onClick={toggleMenu}
              className={({ isActive }) =>
                `block px-4 py-2 text-gray-600 hover:text-gray-800 font-medium ${
                  isActive ? "text-blue-600" : ""
                }`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/about"
              onClick={toggleMenu}
              className={({ isActive }) =>
                `block px-4 py-2 text-gray-600 hover:text-gray-800 font-medium ${
                  isActive ? "text-blue-600" : ""
                }`
              }
            >
              About
            </NavLink>
            <NavLink
              to="/products"
              onClick={toggleMenu}
              className={({ isActive }) =>
                `block px-4 py-2 text-gray-600 hover:text-gray-800 font-medium ${
                  isActive ? "text-blue-600" : ""
                }`
              }
            >
              Products
            </NavLink>
            <NavLink
              to="/contact"
              onClick={toggleMenu}
              className={({ isActive }) =>
                `block px-4 py-2 text-gray-600 hover:text-gray-800 font-medium ${
                  isActive ? "text-blue-600" : ""
                }`
              }
            >
              Contact Us
            </NavLink>
            {isAuthenticated ? (
              <p className="text-sm hover:text-blue-500">{user.name}</p>
            ) : (
              <></>
            )}
            {isAuthenticated ? (
              <div className="flex justify-center items-center pt-2">
                <button
                  onClick={() =>
                    logout({
                      logoutParams: { returnTo: window.location.origin },
                    })
                  }
                  className="flex items-center shadow-2xl font-medium text-black p-2 rounded-3xl hover:bg-blue-500 hover:text-white"
                >
                  <TfiUser className="mx-2" />
                  Log Out
                </button>
              </div>
            ) : (
              <div className="flex justify-center items-center pb-2">
                <button
                  onClick={() => loginWithRedirect()}
                  className=" flex items-center shadow-2xl font-medium text-black p-2 rounded-3xl hover:bg-blue-500 hover:text-white"
                >
                  <TfiUser className="mx-2" />
                  Log In
                </button>
              </div>
            )}
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
