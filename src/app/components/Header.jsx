"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Menu, X } from "lucide-react";

export default function Header() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { name: "Home", path: "/" },
    { name: "Add Money", path: "/AddMoney" },
    { name: "Donate", path: "/Donate" },
    { name: "Gallery", path: "/Gallery" },
    { name: "Blog", path: "/Blog" },
    { name: "About", path: "/About" },
    { name: "Contact", path: "/Contact" },
  ];

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className=" px-2 sm:px-4 lg:px-6 flex items-center justify-between gap-3 h-18">
        {/* Logo */}
        <div>
          <button
            onClick={() => router.push("/")}
            className="text-2xl  font-bold text-green-600 hover:text-green-800 hover:shadow"
          >
            E-Donation
          </button>
        </div>

        {/* Desktop Balance */}
        <div className="flex justify-between gap-2 mt-2">
          <span className="text-gray-700 font-bold text-xl ">Balance:</span>
          <div className="bg-green-100 text-green-800 font-bold px-3 py-1 rounded-full shadow-sm ">
            ৳0
          </div>
        </div>

        {/* Desktop Navigation (right aligned) */}
        <div>
          <nav className="hidden md:flex flex-wrap justify-center gap-x-4 gap-y-2 text-lg ">
            {menuItems.map((item) => (
              <HeaderButton
                key={item.name}
                label={item.name}
                path={item.path}
                router={router}
              />
            ))}
          </nav>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-gray-700 hover:text-green-600 focus:outline-none"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-md">
          <nav className="flex flex-col space-y-2 p-4">
            {menuItems.map((item) => (
              <HeaderButton
                key={item.name}
                label={item.name}
                path={item.path}
                router={router}
                closeMenu={() => setIsOpen(false)}
              />
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

const HeaderButton = React.memo(({ label, path, router, closeMenu }) => (
  <button
    onClick={() => {
      router.push(path);
      if (closeMenu) closeMenu();
    }}
    className="text-gray-700 hover:text-green-600 font-bold hover:shadow-md transition px-3 py-2 rounded-md text-lg xl:text-xl focus:outline-none whitespace-nowrap"
  >
    {label}
  </button>
));
