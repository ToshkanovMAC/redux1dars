import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toggleItem, removeItem } from '../store/store';

const ShoppingList = () => {
  const items = useSelector(state => state.shopping.items);
  const dispatch = useDispatch();

  if (items.length === 0) {
    return <p className="text-center text-gray-500 mt-4">Ro'yhat bo'sh. Mahsulot qo'shing!</p>;
  }

  return (
    <ul className="space-y-3">
      {items.map(item => (
        <li 
          key={item.id} 
          className="flex justify-between items-center p-3 border rounded-md bg-gray-50"
        >
          <span 
            className={`flex-1 ${item.isBought ? 'line-through text-gray-400' : 'text-gray-800'}`}
          >
            {item.name}
          </span>
          <div className="flex gap-2">
            <button 
              onClick={() => dispatch(toggleItem(item.id))}
              className={`px-3 py-1 rounded-md text-sm text-white ${item.isBought ? 'bg-gray-400 hover:bg-gray-500' : 'bg-green-500 hover:bg-green-600'}`}
            >
              {item.isBought ? 'Qaytarish' : 'Olindi'}
            </button>
            <button 
              onClick={() => dispatch(removeItem(item.id))}
              className="px-3 py-1 bg-red-500 text-white rounded-md text-sm hover:bg-red-600"
            >
              O'chirish
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default ShoppingList;
