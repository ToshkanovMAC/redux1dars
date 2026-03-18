import { configureStore, createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [
    { id: 1, name: 'Non', isBought: false },
    { id: 2, name: 'Sut', isBought: true },
    { id: 3, name: 'Tuxum (10 ta)', isBought: false }
  ]
};

const shoppingSlice = createSlice({
  name: 'shopping',
  initialState,
  reducers: {
    addItem: (state, action) => {
      state.items.push({
        id: Date.now(),
        name: action.payload,
        isBought: false
      });
    },
    toggleItem: (state, action) => {
      const item = state.items.find(i => i.id === action.payload);
      if (item) {
        item.isBought = !item.isBought;
      }
    },
    removeItem: (state, action) => {
      state.items = state.items.filter(i => i.id !== action.payload);
    }
  }
});

export const { addItem, toggleItem, removeItem } = shoppingSlice.actions;

export const store = configureStore({
  reducer: {
    shopping: shoppingSlice.reducer
  }
});
