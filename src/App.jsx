import React from 'react';
import AddProduct from './components/AddProduct';
import ShoppingList from './components/ShoppingList';
import './index.css';

function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-4 font-sans text-gray-800">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-6">
        <header className="mb-6 border-b pb-4">
          <h1 className="text-2xl font-bold text-center text-blue-600">Bozorlik Ro'yhati</h1>
        </header>
        <main>
          <AddProduct />
          <ShoppingList />
        </main>
      </div>
    </div>
  );
}

export default App;
