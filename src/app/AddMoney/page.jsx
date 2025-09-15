
"use client";

import React, { useState } from "react";

export default function AddMoneyPage() {
  const [balance, setBalance] = useState(0);
  const [selectedBank, setSelectedBank] = useState(null);
  const [formData, setFormData] = useState({
    accountNumber: "",
    amount: "",
    transactionId: "",
  });

  const banks = [
    { id: 1, name: "Bkash", image: "/images/bkash.webp" },
    { id: 2, name: "Nagad", image: "/images/nagad.jpg" },
    { id: 3, name: "Rocket", image: "/images/rocket.webp" },
    { id: 4, name: "DBBL", image: "/images/dbbl.jpeg" },
  ];

  const handleBankClick = (bank) => {
    setSelectedBank(bank);
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const amountNumber = parseFloat(formData.amount);
    if (!isNaN(amountNumber)) {
      setBalance(balance + amountNumber);
      alert(`৳${amountNumber} added to your balance!`);
      setFormData({ accountNumber: "", amount: "", transactionId: "" });
      setSelectedBank(null);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-4xl font-bold text-center mb-8">
        Choose One Banking Way
      </h1>

      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
        {banks.map((bank) => (
          <div
            key={bank.id}
            onClick={() => handleBankClick(bank)}
            className="cursor-pointer border p-4 rounded-lg hover:shadow-lg text-center transition"
          >
            <img
              src={bank.image}
              alt={bank.name}
              className="mx-auto h-20 mb-2"
            />
            <p className="font-semibold">{bank.name}</p>
          </div>
        ))}
      </div>

     
      {selectedBank && (
        <div className="border p-6 rounded-lg shadow-md max-w-md mx-auto">
          <h2 className="text-2xl font-bold mb-4 text-center">
            {selectedBank.name} Payment
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block mb-1 font-medium">Account Number</label>
              <input
                type="text"
                name="accountNumber"
                value={formData.accountNumber}
                onChange={handleInputChange}
                className="w-full border px-3 py-2 rounded-md"
                required
              />
            </div>
            <div>
              <label className="block mb-1 font-medium">Amount</label>
              <input
                type="number"
                name="amount"
                value={formData.amount}
                onChange={handleInputChange}
                className="w-full border px-3 py-2 rounded-md"
                required
              />
            </div>
            <div>
              <label className="block mb-1 font-medium">Transaction ID</label>
              <input
                type="text"
                name="transactionId"
                value={formData.transactionId}
                onChange={handleInputChange}
                className="w-full border px-3 py-2 rounded-md"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700 transition"
            >
              Submit
            </button>
          </form>
        </div>
      )}

      
      <div className="mt-8 text-center text-xl font-semibold">
        Current Balance: ৳{balance}
      </div>
    </div>
  );
}
