import { clearCart } from '../utils/cartSlice';
import ItemList from './ItemList.js';
import { useDispatch, useSelector } from 'react-redux';

const Cart = () => {
  //* method1 of subscribing
  const cartItems = useSelector((store) => store.cart.items);
  //* method2 of subscribing
  /*
  const store = useSelector((store)=> store);
  const cartItems = store.cart.items;
  */



  const dispatch = useDispatch();
  const handleClearCart = () => {
    dispatch(clearCart());
  };

  return (
    <div className="border border-red-600 text-center m-4 p-4 text-2xl font-extrabold">
      <h1>Cart</h1>
      <div className="border border-black w-6/12 p-4 m-auto">
        <button
          className="p-2 m-2 bg-black text-white rounded-xl text-sm"
          onClick={handleClearCart}
        >
          Clear Cart
        </button>
        {cartItems.length === 0 ? (
          <h1>Cart is Empty</h1>
        ) : (
          <ItemList items={cartItems} />
        )}
      </div>
    </div>
  );
};

export default Cart;
