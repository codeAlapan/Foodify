import { useState, useContext } from 'react';
import { LOGO_URL } from '../utils/constants'; //named import
import { Link } from 'react-router-dom';
import useOnlineStatus from '../utils/useOnlineStatus';
import userContext from '../utils/userContext';
import { useSelector } from 'react-redux';

const Header = () => {
  // let loginbtn = 'Login';doesnt work
  const [btnNameReact, setBtnNameReact] = useState('Login');
  const onlineStatus = useOnlineStatus();
  const { loggedInUser } = useContext(userContext);
  //* Subscribing to the slice using selector
  const cartItems = useSelector((store) => store.cart.items);

  // console.log(loggedInUser);

  return (
    <div className="flex justify-between bg-slate-400  shadow-lg rounded-md sm:bg-yellow-50 lg:bg-green-50">
      <div className="flex bg-white">
        <img className="w-56" src={LOGO_URL} />
      </div>

      <div className="flex items-center">
        <ul className="flex p-9 m-9  ">
          <li className="px-4 py-4">
            Online Status:{onlineStatus ? '✅' : '⛔'}
          </li>
          <li className="px-4 hover:bg-slate-50 py-4 rounded-xl">
            <Link to="/">Home</Link>
          </li>
          <li className="px-4 hover:bg-slate-50 py-4 rounded-xl">
            <Link to="/about">About</Link>
          </li>
          <li className="px-4 hover:bg-slate-50 py-4 rounded-xl">
            <Link to="/contact">Contact Us</Link>
          </li>
          <li className="px-4 hover:bg-slate-50 py-4 rounded-xl">
            <Link to="/grocery">Grocery</Link>
          </li>
          <li className="px-4 hover:bg-slate-50 py-4 rounded-xl">
            <Link to="/cart">🛒-{cartItems.length}</Link>
          </li>
          <button
            className=" px-4 bg-slate-50 hover:bg-slate-600  py-4 rounded-xl"
            // writing the logic that if button is login then by clicking set to log out and vice-versa
            onClick={() => {
              btnNameReact === 'Login'
                ? setBtnNameReact('Logout')
                : setBtnNameReact('Login');
            }}
          >
            {btnNameReact}
          </button>
          <li className="px-4 py-4 font-bold text-black ">{loggedInUser}</li>
        </ul>
      </div>
    </div>
  );
};
export default Header;
