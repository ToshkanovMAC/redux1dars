import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addItem } from '../store/store';

const AddProduct = () => {
  const [productName, setProductName] = useState('');
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (productName.trim()) {
      dispatch(addItem(productName.trim()));
      setProductName('');
    }
  };

  return (
    <div className="mb-6">
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={productName}
          onChange={(e) => setProductName(e.target.value)}
          placeholder="Nima xarid qilasiz?"
          className="flex-1 px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" />
        <button
          type="submit"
          disabled={!productName.trim()}
          className="bg-blue-600 text-white px-4 py-2 rounded-md disabled:bg-gray-400 hover:bg-blue-700">
          Qo'shish
        </button>
      </form>
    </div>
  );
};

export default AddProduct;
