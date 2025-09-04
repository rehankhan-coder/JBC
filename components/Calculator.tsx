
import React, { useState } from 'react';
import { BREAK_PRICE } from '../constants';

const Calculator: React.FC = () => {
  const [quantity, setQuantity] = useState<number | string>(1000);

  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuantity(value === '' ? '' : parseInt(value, 10));
  };

  const calculatePrice = () => {
    const numQuantity = Number(quantity);
    if (isNaN(numQuantity) || numQuantity < 0) {
      return 0;
    }
    return numQuantity * BREAK_PRICE;
  };

  const totalPrice = calculatePrice();

  return (
    <section id="calculator" className="py-20 bg-white">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Break Price Calculator</h2>
        <div className="max-w-md mx-auto bg-gray-100 p-8 rounded-xl shadow-lg">
          <div className="mb-4">
            <label htmlFor="calculator-quantity" className="block text-lg font-medium text-gray-700 mb-2">
              Enter Quantity of Breaks
            </label>
            <input
              type="number"
              id="calculator-quantity"
              value={quantity}
              onChange={handleQuantityChange}
              min="0"
              className="w-full px-4 py-3 text-center text-xl font-semibold border-2 border-gray-300 rounded-lg focus:ring-primary focus:border-primary transition duration-300"
              placeholder="e.g., 1000"
            />
          </div>
          <div className="mt-6 bg-primary text-white p-4 rounded-lg">
            <p className="text-xl font-bold">Total Price: PKR {totalPrice.toLocaleString()}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Calculator;
