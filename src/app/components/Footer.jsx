"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export default function Footer() {
  const router = useRouter();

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
    <footer className="bg-gray-100 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Three-column layout */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 md:gap-0 mb-6">
          {/* Left: Logo */}
          <div className="flex-shrink-0">
            <button
              onClick={() => router.push("/")}
              className="text-2xl hover:shadow px-3 py-2 hover:text-green-800 font-bold text-green-600"
            >
              E-Donation
            </button>
          </div>

          {/* Center: Menu */}
          <div className="flex flex-col md:flex-row md:gap-6 items-start md:items-center text-center">
            {menuItems.map((item) => (
              <button
                key={item.name}
                onClick={() => router.push(item.path)}
                className="text-gray-700 hover:text-green-600 font-medium mb-2 md:mb-0 transition"
              >
                {item.name}
              </button>
            ))}
          </div>

          {/* Right: Social Media */}
          <div className="flex gap-4 mt-4 md:mt-0">
            <button className="text-gray-700 hover:text-green-600">
              <Facebook size={24} />
            </button>
            <button className="text-gray-700 hover:text-green-600">
              <Twitter size={24} />
            </button>
            <button className="text-gray-700 hover:text-green-600">
              <Instagram size={24} />
            </button>
            <button className="text-gray-700 hover:text-green-600">
              <Linkedin size={24} />
            </button>
          </div>
        </div>

        {/* Bottom: Copyright */}
        <p className="text-center text-gray-500 text-sm">
          © 2025 E-Donation. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
