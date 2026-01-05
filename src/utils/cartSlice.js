import { createSlice, current } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],
  },
  reducers: {
    addItem: (state, action) => {
      //* Vanilla(older) Redux => don't mutate state,returning was mandatory
      // return {
      //   ...state,
      //   items: [...state.items, action.payload], // ✅ immutably added
      // };

      //* RTK(we have to mutate the state)
      state.items.push(action.payload || 'Nothing');
      console.log('After push:', current(state));
    },
    removeItem: (state) => {
      state.items.pop();
    },
    clearCart: (state) => {
      state.items.length = 0;
    },
  },
});

export const { addItem, removeItem, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
