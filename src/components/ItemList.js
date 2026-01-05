import { useDispatch } from 'react-redux';
import { CDN_URL } from '../utils/constants';
import { addItem } from '../utils/cartSlice';

const ItemList = ({ items }) => {
  // console.log(items);

  const dispatch = useDispatch();

  const handleClick = (item) => {
    // console.log("hii");
    dispatch(addItem(item));
  };

  return (
    <div className="">
      {/* accordion data => menu items */}

      {items.map((item) => (
        <div
          key={item?.card?.info?.id}
          className="p-2 m-2 border-gray-500 border-b-2 text-left flex justify-between "
        >
          {/* left side => item description */}
          <div className="w-9/12">
            <div className="py-3">
              <span>{item.card.info.name}</span>
              <span>
                {' '}
                - ₹
                {item.card.info.price / 100 ||
                  item.card.info.defaultPrice / 100}
              </span>
            </div>
            <p className="text-[15px]">{item.card.info.description}</p>
          </div>
          {/* right side => dish picture */}
          <div className="border border-b-black w-4/12 p-2">
            <div className=" absolute">
              <button
                className="p-2 shadow-lg bg-black text-white mx-16 rounded-lg cursor-pointer"
                onClick={() => handleClick(item)}
              >
                Add +
              </button>
            </div>
            <img
              className="rounded-md"
              src={CDN_URL + item.card.info.imageId}
            ></img>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ItemList;
