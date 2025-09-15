"use client";

import React from "react";
import Image from "next/image";

const donations = [
  {
    id: 1,
    src: "/images/donation.webp",
    title: "Education Fund",
    description: "lorem Help provide education to underprivileged children",
  },
  {
    id: 2,
    src: "/images/donation.webp",
    title: "Health Fund",
    description: "lorem Help provide education to underprivileged children",
  },
  {
    id: 3,
    src: "/images/donation.webp",
    title: "Food Fund",
    description: "lorem Help provide education to underprivileged children",
  },
  {
    id: 4,
    src: "/images/donation.webp",
    title: "Shelter Fund",
    description: "lorem Help provide education to underprivileged children",
  },
];

export default function LatestDonation() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-12">
      <h2 className="text-3xl font-bold text-center mb-8">Latest Donations</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {donations.map((donation) => (
          <div
            key={donation.id}
            className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition cursor-pointer"
          >
            <Image
              src={donation.src}
              alt={donation.title}
              width={400}
              height={250}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="text-xl font-bold mb-2">{donation.title}</h3>
              <p className="text-gray-600 mb-4">{donation.description}</p>
              <button
                onClick={() => alert(`You clicked on ${donation.title}`)}
                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
              >
                Donate Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
