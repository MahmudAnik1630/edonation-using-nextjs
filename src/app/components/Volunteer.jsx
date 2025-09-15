"use client";

import React from "react";
import Image from "next/image";

export default function VolunteerSection() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-12">
      <div className="flex flex-col md:flex-row items-center gap-8">
        <div className="w-full md:w-1/2">
          <Image
            src="/images/volunteer.webp"
            alt="Be A Volunteer"
            width={600}
            height={400}
            className="rounded-lg shadow-lg object-cover w-full h-full"
          />
        </div>

        <div className="w-full md:w-1/2 bg-white p-6 rounded-lg shadow-lg">
          <h2 className="text-3xl font-bold mb-6 text-green-600">
            Be A Volunteer Today
          </h2>
          <form className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Enter your name"
              className="border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-600"
              required
            />
            <input
              type="phone"
              placeholder="Enter your phone number"
              className="border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-600"
              required
            />
            <input
              type="email"
              placeholder="Enter your email"
              className="border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-600"
              required
            />
            <textarea
              placeholder="Write your message"
              className="border border-gray-300 rounded px-4 py-2 h-32 resize-none focus:outline-none focus:ring-2 focus:ring-green-600"
              required
            />
            <button
              type="submit"
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition font-bold"
            >
              Send
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
